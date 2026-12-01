import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import { siteConfig } from '@/lib/config';

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  company: z.string().trim().max(140).optional().default(''),
  serviceRequired: z.string().trim().min(2, 'Please select a service category or capability.').max(140),
  projectBudget: z.string().trim().min(2, 'Please select an estimated project budget.').max(80),
  projectDescription: z
    .string()
    .trim()
    .min(15, 'Please share at least 15 characters describing your goals or timeline.')
    .max(4000),
  // Anti-spam fields
  website: z.string().max(200).optional().default(''),
  formStartedAt: z.number().optional(),
});

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { ok: false, error: 'Invalid JSON request payload.' },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0] ?? 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      });
      return NextResponse.json(
        {
          ok: false,
          error: 'Please check the highlighted fields and try again.',
          fieldErrors,
        },
        { status: 422 }
      );
    }

    const data = parsed.data;

    // 1. Honeypot spam protection
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: 'accepted' }, { status: 200 });
    }

    // 2. Minimum interaction timing protection (< 900ms indicates automated bot submission)
    if (typeof data.formStartedAt === 'number' && Date.now() - data.formStartedAt < 900) {
      return NextResponse.json(
        { ok: false, error: 'Submission occurred too rapidly. Please review and try again.' },
        { status: 429 }
      );
    }

    const submissionRecord = {
      id: `nf_${Date.now().toString(36)}`,
      receivedAt: new Date().toISOString(),
      fullName: data.fullName,
      email: data.email,
      company: data.company || 'Independent / Not specified',
      serviceRequired: data.serviceRequired,
      projectBudget: data.projectBudget,
      projectDescription: data.projectDescription,
    };

    const recipient =
      process.env.CONTACT_RECIPIENT_EMAIL ||
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
      siteConfig.contactEmail;

    const subject = `[NO FOUND® Inquiry] ${data.serviceRequired} — ${data.fullName}`;
    const plainText = [
      `Reference ID: ${submissionRecord.id}`,
      `Received At: ${submissionRecord.receivedAt}`,
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Company: ${submissionRecord.company}`,
      `Service: ${data.serviceRequired}`,
      `Budget: ${data.projectBudget}`,
      '',
      'Project Description:',
      data.projectDescription,
    ].join('\n');

    // 1. Gmail SMTP delivery (when GMAIL_USER and GMAIL_APP_PASSWORD are set)
    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');
    if (gmailUser && gmailPass) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      await transporter.sendMail({
        from: `"NO FOUND® Studio" <${gmailUser}>`,
        to: recipient,
        replyTo: data.email,
        subject,
        text: plainText,
        html: `
          <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#F8F7FC;color:#120921;border-radius:16px;border:1px solid #E5E0F5;">
            <p style="font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#7C3AED;margin:0 0 8px;">New Studio Inquiry · ${escapeHtml(submissionRecord.id)}</p>
            <h2 style="margin:0 0 18px;font-size:22px;">${escapeHtml(data.serviceRequired)}</h2>
            <table style="width:100%;border-collapse:collapse;font-size:14px;background:#FFFFFF;border-radius:12px;overflow:hidden;">
              <tr><td style="padding:10px 14px;border-bottom:1px solid #EFEAF9;color:#5E5279;width:140px;">Full Name</td><td style="padding:10px 14px;border-bottom:1px solid #EFEAF9;font-weight:600;">${escapeHtml(data.fullName)}</td></tr>
              <tr><td style="padding:10px 14px;border-bottom:1px solid #EFEAF9;color:#5E5279;">Email</td><td style="padding:10px 14px;border-bottom:1px solid #EFEAF9;"><a href="mailto:${escapeHtml(data.email)}" style="color:#7C3AED;">${escapeHtml(data.email)}</a></td></tr>
              <tr><td style="padding:10px 14px;border-bottom:1px solid #EFEAF9;color:#5E5279;">Company</td><td style="padding:10px 14px;border-bottom:1px solid #EFEAF9;">${escapeHtml(submissionRecord.company)}</td></tr>
              <tr><td style="padding:10px 14px;border-bottom:1px solid #EFEAF9;color:#5E5279;">Budget</td><td style="padding:10px 14px;border-bottom:1px solid #EFEAF9;font-weight:600;">${escapeHtml(data.projectBudget)}</td></tr>
            </table>
            <div style="margin-top:16px;padding:14px;background:#FFFFFF;border-radius:12px;border:1px solid #EFEAF9;">
              <p style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#5E5279;margin:0 0 8px;">Project Description</p>
              <p style="margin:0;white-space:pre-wrap;line-height:1.6;font-size:14px;">${escapeHtml(data.projectDescription)}</p>
            </div>
          </div>
        `,
      });
    }

    // 2. Optional Webhook relay if configured via environment variables
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...submissionRecord, recipient }),
      });
      if (!hookRes.ok) {
        return NextResponse.json(
          { ok: false, error: 'Unable to relay inquiry right now. Please email us directly.' },
          { status: 502 }
        );
      }
    }

    // 3. Optional Resend email relay if configured via environment variables
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && recipient) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'NO FOUND Studio <onboarding@resend.dev>',
          to: [recipient],
          reply_to: data.email,
          subject,
          text: plainText,
        }),
      });
      if (!resendRes.ok) {
        return NextResponse.json(
          { ok: false, error: 'Unable to send email right now. Please email us directly.' },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        id: submissionRecord.id,
        receivedAt: submissionRecord.receivedAt,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unexpected server error while processing your request.' },
      { status: 500 }
    );
  }
}
