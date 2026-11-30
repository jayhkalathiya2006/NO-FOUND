import { NextResponse } from 'next/server';
import { z } from 'zod';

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

    // Optional Webhook relay if configured via environment variables
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionRecord),
      });
      if (!hookRes.ok) {
        return NextResponse.json(
          { ok: false, error: 'Unable to relay inquiry right now. Please email us directly.' },
          { status: 502 }
        );
      }
    }

    // Optional Resend email relay if configured via environment variables
    const resendKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_RECIPIENT_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL;
    if (resendKey && recipient) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'NO FOUND Studio <onboarding@resend.dev>',
          to: [recipient],
          reply_to: data.email,
          subject: `[NO FOUND® Inquiry] ${data.serviceRequired} — ${data.fullName}`,
          text: `Name: ${data.fullName}\nEmail: ${data.email}\nCompany: ${submissionRecord.company}\nService: ${data.serviceRequired}\nBudget: ${data.projectBudget}\n\n${data.projectDescription}`,
        }),
      });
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
