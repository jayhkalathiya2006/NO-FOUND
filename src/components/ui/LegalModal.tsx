'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useExperience } from '@/context/ExperienceContext';
import { siteConfig } from '@/lib/config';

export function LegalModal() {
  const { legalDoc, setLegalDoc } = useExperience();

  return (
    <AnimatePresence>
      {legalDoc && (
        <motion.div
          key="legal-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          className="fixed inset-0 z-90 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLegalDoc(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[82vh] overflow-y-auto rounded-3xl border border-(--border-strong) bg-(--bg-elevated) text-(--text-primary) p-7 sm:p-10 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-5 border-b border-(--border-subtle) mb-6">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-(--accent-primary)">
                  {siteConfig.brandName} LEGAL
                </span>
                <h3 className="font-serif-display italic text-3xl mt-1">
                  {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close legal dialog"
                className="w-10 h-10 rounded-full bg-(--pill-bg) text-(--pill-text) hover:bg-(--accent-primary) hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {legalDoc === 'privacy' ? (
              <div className="space-y-4 text-sm text-(--text-secondary) leading-relaxed">
                <p>
                  NO FOUND® respects your privacy. Information submitted through our project
                  inquiry form (name, email, company, service selection, budget range, and
                  project summary) is used solely to evaluate and respond to your request.
                </p>
                <p>
                  The NO FOUND® digital experience operates in a calibrated studio aesthetic.
                  Ambient audio remains disabled by default unless explicitly toggled.
                </p>
                <p>
                  We never sell or lease inquiry details to third parties. For data deletion or
                  privacy inquiries, contact{' '}
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="text-(--accent-primary) underline"
                  >
                    {siteConfig.contactEmail}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-sm text-(--text-secondary) leading-relaxed">
                <p>
                  All custom visual direction, code architectures, shaders, typography pairings,
                  and showcase presentations on this site are the intellectual property of NO
                  FOUND® unless otherwise noted.
                </p>
                <p>
                  Submitting an inquiry via the contact form initiates a non-binding discovery
                  discussion and does not create an automatic contractual engagement until a
                  mutually executed statement of work is agreed.
                </p>
                <p>
                  Questions regarding engagement terms may be directed to{' '}
                  <a
                    href={`mailto:${siteConfig.projectsEmail}`}
                    className="text-(--accent-primary) underline"
                  >
                    {siteConfig.projectsEmail}
                  </a>
                  .
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
