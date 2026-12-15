import React from 'react';
import { ArrowRight, Check, Code2, Megaphone } from 'lucide-react';

export type ProjectFocusOption =
  | 'Both Marketing & Web Development'
  | 'Marketing & Brand Awareness'
  | 'Web Development & Traffic';

interface ServicesSectionProps {
  onSelectFocus: (focus: ProjectFocusOption) => void;
}

interface ServicePillar {
  indexLabel: string;
  title: string;
  description: string;
  icon: 'campaign' | 'code';
  items: {
    title: string;
    description: string;
  }[];
  ctaLabel: string;
  focusValue: ProjectFocusOption;
}

const SERVICE_PILLARS: ServicePillar[] = [
  {
    indexLabel: '01. Marketing & Brand',
    title: 'Marketing & Brand Awareness',
    description:
      'Grounded in 10 years of marketing experience, I sharpen how your company is perceived so the right audience recognizes and trusts your name first.',
    icon: 'campaign',
    items: [
      {
        title: 'Brand Positioning & Messaging',
        description:
          'Clear value propositions that set you apart in crowded markets.',
      },
      {
        title: 'Audience & Campaign Strategy',
        description:
          'Targeted outreach and content roadmaps designed to expand brand reach.',
      },
      {
        title: 'Client Acquisition Funnels',
        description:
          'Cohesive touchpoints that guide prospects from first impression to inquiry.',
      },
    ],
    ctaLabel: 'Inquire about brand strategy',
    focusValue: 'Marketing & Brand Awareness',
  },
  {
    indexLabel: '02. Web Development',
    title: 'Websites Built for Traffic & Clientele',
    description:
      'Clean, modern websites engineered from the ground up to rank in search, load instantaneously, and convert business traffic into new clients.',
    icon: 'code',
    items: [
      {
        title: 'Custom Business Websites',
        description:
          'Responsive, tailored web builds designed to rank at the top of Google search engines.',
      },
      {
        title: 'Technical SEO & Traffic Architecture',
        description:
          'Semantic markup, fast page speeds, and search-ready landing structures.',
      },
      {
        title: 'Conversion & Lead Capture',
        description:
          'Frictionless inquiry flows and clear calls to action that grow your pipeline.',
      },
    ],
    ctaLabel: 'Discuss your website build',
    focusValue: 'Web Development & Traffic',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectFocus,
}) => {
  return (
    <section
      id="expertise"
      className="max-w-6xl mx-auto px-page-margin py-section scroll-mt-20"
    >
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pb-gutter-lg border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.04em] text-light-secondary">
              Services &amp; Capabilities
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.01em] md:text-[36px] md:leading-[44px] md:tracking-[-0.015em] font-medium text-light-on-surface text-balance">
              Two disciplines, one goal: attracting and winning your ideal
              clients.
            </h2>
          </div>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-sm text-pretty">
            Most businesses split brand strategy and web development across
            separate vendors. Working with me unites both under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
          {SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.indexLabel}
              className="h-full flex flex-col justify-between gap-gutter-xl p-gutter-xl rounded bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <div className="flex flex-col gap-gutter-lg">
                <header className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-[12px] leading-[16px] tracking-[0.04em] text-light-secondary">
                      {pillar.indexLabel}
                    </span>
                    {pillar.icon === 'campaign' ? (
                      <Megaphone
                        className="w-5 h-5 text-light-primary shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Code2
                        className="w-5 h-5 text-light-primary shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="font-headline text-[28px] leading-[36px] tracking-[-0.01em] font-medium text-light-on-surface">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                    {pillar.description}
                  </p>
                </header>

                <ul className="flex flex-col divide-y divide-light-outline-variant border-t border-light-outline-variant">
                  {pillar.items.map((item) => (
                    <li
                      key={item.title}
                      className="py-gutter-md flex items-start gap-gutter-md"
                    >
                      <Check
                        className="w-4 h-4 text-light-secondary mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                          {item.title}
                        </span>
                        <span className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                          {item.description}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectFocus(pillar.focusValue)}
                  className="inline-flex items-center gap-2 font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold text-light-primary hover:text-light-secondary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{pillar.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
