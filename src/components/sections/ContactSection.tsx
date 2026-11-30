'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Loader2, Mail } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useExperience } from '@/context/ExperienceContext';
import { siteConfig } from '@/lib/config';
import { serviceCategories } from '@/data/services';
import { soundEngine } from '@/lib/audio';

const allServiceOptions = Array.from(
  new Set([
    ...serviceCategories.flatMap((c) => [c.name, ...c.services.map((s) => s.title)]),
    'AI Solutions',
    'Software',
    'Web Development',
    'Mobile Applications',
    'Creative Experiments',
    'Generative AI',
    'Computer Vision',
    'AI Agents',
    'Image Intelligence',
    'Intelligent Automation',
    'Experimental Interfaces',
    '3D Web Technology',
  ])
);

const budgetOptions = [
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000 – $75,000',
  '$75,000+',
  'Advisory / Custom Scope',
];

interface FormState {
  fullName: string;
  email: string;
  company: string;
  projectBudget: string;
  projectDescription: string;
  website: string;
}

export function ContactSection() {
  const { contactService, setContactService } = useExperience();
  const formStartedAt = useRef<number>(0);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    company: '',
    projectBudget: '$15,000 – $35,000',
    projectDescription: '',
    website: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    formStartedAt.current = Date.now();
  }, []);

  const validateClient = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!contactService.trim()) {
      errs.serviceRequired = 'Please select a service.';
    }
    if (!form.projectBudget.trim()) {
      errs.projectBudget = 'Please choose an estimated budget range.';
    }
    if (form.projectDescription.trim().length < 15) {
      errs.projectDescription = 'Tell us a bit more about your project (at least 15 characters).';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError('');
    const errs = validateClient();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    soundEngine.playClick();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          serviceRequired: contactService,
          formStartedAt: formStartedAt.current,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setGlobalError(data.error || 'Could not submit inquiry. Please verify your details.');
      } else {
        setSubmittedRef(data.id || 'confirmed');
        soundEngine.playPulse(640);
      }
    } catch {
      setGlobalError('Network error while submitting your inquiry. Please email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full rounded-xl border border-(--border-subtle) bg-(--bg-primary) px-4 py-3 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none focus:border-(--accent-neon) transition-colors';

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-(--border-subtle) bg-(--bg-primary) overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-(--accent-primary) block mb-4">
              [ 07 / CONTACT ]
            </span>
            <h2 className="leading-[0.94] tracking-[-0.03em]">
              <span className="block font-sans-display font-medium text-[clamp(2.35rem,5vw,4.35rem)] text-(--text-primary)">
                LET&apos;S MAKE
              </span>
              <span className="block font-serif-display italic font-light text-[clamp(2.6rem,5.4vw,4.8rem)] text-(--accent-primary)">
                SOMETHING UNEXPECTED.
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-(--text-secondary) leading-relaxed max-w-md">
              Have an ambitious idea? Let&apos;s turn it into something extraordinary.
            </p>
          </div>

          <div className="space-y-6 pt-6 border-t border-(--border-subtle)">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-(--text-muted) mb-1.5">
                New Business &amp; Projects
              </div>
              <a
                href={`mailto:${siteConfig.projectsEmail}`}
                className="inline-flex items-center gap-2 text-base font-medium text-(--text-primary) hover:text-(--accent-primary) transition-colors"
              >
                <Mail className="w-4 h-4 text-(--accent-primary)" />
                <span>{siteConfig.projectsEmail}</span>
              </a>
            </div>

            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-(--text-muted) mb-1.5">
                General &amp; AI Lab Inquiries
              </div>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex items-center gap-2 text-base text-(--text-secondary) hover:text-(--accent-primary) transition-colors"
              >
                <span>↳ {siteConfig.contactEmail}</span>
              </a>
            </div>

            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-(--text-muted) mb-2.5">
                Connect
              </div>
              <div className="flex flex-wrap gap-2">
                {siteConfig.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full border border-(--border-subtle) bg-(--bg-surface) text-xs font-mono-tech uppercase tracking-wider text-(--text-secondary) hover:border-(--accent-primary) hover:text-(--text-primary) transition-colors"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-6 sm:p-10 shadow-(--card-shadow)">
          {submittedRef ? (
            <div
              role="status"
              aria-live="polite"
              className="py-12 flex flex-col items-center text-center space-y-5"
            >
              <div className="w-16 h-16 rounded-full bg-(--accent-primary)/20 border border-(--accent-neon) flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-(--accent-neon)" />
              </div>
              <h3 className="font-serif-display italic text-3xl sm:text-4xl text-(--text-primary)">
                Transmission Received.
              </h3>
              <p className="text-sm sm:text-base text-(--text-secondary) max-w-md">
                Thank you, {form.fullName}. Your inquiry regarding{' '}
                <span className="text-(--text-primary) font-medium">
                  {contactService}
                </span>{' '}
                has been logged (Reference:{' '}
                <span className="font-mono-tech text-(--accent-primary)">
                  {submittedRef}
                </span>
                ). We will respond directly via email.
              </p>
              <MagneticButton
                variant="outline"
                onClick={() => {
                  setSubmittedRef(null);
                  formStartedAt.current = Date.now();
                  setForm((prev) => ({ ...prev, projectDescription: '' }));
                }}
              >
                Send Another Message
              </MagneticButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="nf-website">Website</label>
                <input
                  id="nf-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="nf-full-name"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-(--text-secondary) mb-2"
                  >
                    Full Name <span className="text-[#860107]">*</span>
                  </label>
                  <input
                    id="nf-full-name"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className={inputBase}
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="nf-email"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-(--text-secondary) mb-2"
                  >
                    Email Address <span className="text-[#860107]">*</span>
                  </label>
                  <input
                    id="nf-email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputBase}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="nf-company"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-(--text-secondary) mb-2"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="nf-company"
                    name="company"
                    type="text"
                    placeholder="Optional"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className={inputBase}
                  />
                </div>

                <div>
                  <label
                    htmlFor="nf-budget"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-(--text-secondary) mb-2"
                  >
                    Project Budget <span className="text-[#860107]">*</span>
                  </label>
                  <select
                    id="nf-budget"
                    name="projectBudget"
                    value={form.projectBudget}
                    onChange={(e) => setForm({ ...form, projectBudget: e.target.value })}
                    className={inputBase}
                  >
                    {budgetOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.projectBudget && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.projectBudget}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="nf-service"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-(--text-secondary) mb-2"
                >
                  Service Required <span className="text-[#860107]">*</span>
                </label>
                <select
                  id="nf-service"
                  name="serviceRequired"
                  value={contactService}
                  onChange={(e) => setContactService(e.target.value)}
                  className={inputBase}
                >
                  {allServiceOptions.map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
                {fieldErrors.serviceRequired && (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {fieldErrors.serviceRequired}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="nf-description"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-(--text-secondary) mb-2"
                >
                  Project Description <span className="text-[#860107]">*</span>
                </label>
                <textarea
                  id="nf-description"
                  name="projectDescription"
                  rows={4}
                  required
                  placeholder="Share your vision, core technical goals, target timeline, and what success looks like..."
                  value={form.projectDescription}
                  onChange={(e) =>
                    setForm({ ...form, projectDescription: e.target.value })
                  }
                  className={`${inputBase} resize-y min-h-30`}
                />
                {fieldErrors.projectDescription && (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {fieldErrors.projectDescription}
                  </p>
                )}
              </div>

              {globalError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300"
                >
                  {globalError}
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-mono-tech text-[10px] text-(--text-muted) uppercase tracking-wider">
                  Protected by server-side validation
                </p>

                <MagneticButton
                  type="submit"
                  variant="pill"
                  arrow={!submitting}
                  disabled={submitting}
                  className="min-w-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Initiate Project</span>
                  )}
                </MagneticButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
