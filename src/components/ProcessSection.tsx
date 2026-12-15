import React from 'react';

interface ProcessStep {
  stepLabel: string;
  title: string;
  description: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    stepLabel: 'Step 01',
    title: 'Discovery & Brand Audit',
    description:
      'We review your current market presence, target clientele, and website performance to pinpoint the highest-leverage opportunities.',
  },
  {
    stepLabel: 'Step 02',
    title: 'Strategy & Custom Build',
    description:
      'I craft your messaging framework and develop a clean, fast, search-ready website tailored to your business goals.',
  },
  {
    stepLabel: 'Step 03',
    title: 'Launch & Client Growth',
    description:
      'Your site goes live with analytics, SEO foundations, and brand campaigns aligned to drive steady traffic and new inquiries.',
  },
];

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      className="border-t border-light-outline-variant bg-light-surface-container-low scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-page-margin py-section">
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.04em] text-light-secondary">
              How We Work Together
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.01em] md:text-[36px] md:leading-[44px] md:tracking-[-0.015em] font-medium text-light-on-surface text-balance">
              A clear, direct process from strategy to launch.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.stepLabel}
                className="h-full flex flex-col gap-gutter-md p-gutter-xl rounded bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <header className="flex flex-col gap-1">
                  <span className="font-mono text-[12px] leading-[16px] tracking-[0.04em] text-light-secondary tabular-nums">
                    {step.stepLabel}
                  </span>
                  <h3 className="font-title text-[20px] leading-[28px] tracking-[-0.01em] font-semibold text-light-on-surface">
                    {step.title}
                  </h3>
                </header>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
