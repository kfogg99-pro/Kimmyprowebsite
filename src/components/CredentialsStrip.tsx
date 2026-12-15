import React from 'react';

interface CredentialItem {
  heading: string;
  description: string;
  tabular?: boolean;
}

const CREDENTIALS: CredentialItem[] = [
  {
    heading: '10+ Years',
    description:
      'Hands-on marketing leadership building brand recognition and market trust.',
    tabular: true,
  },
  {
    heading: 'Traffic-First Web',
    description:
      'Custom websites structured for search visibility, speed, and client conversion.',
  },
  {
    heading: 'Nationwide USA',
    description:
      'Dedicated 1-on-1 partnership for growing businesses across every US time zone.',
  },
];

export const CredentialsStrip: React.FC = () => {
  return (
    <section
      aria-label="Credentials and Focus"
      className="border-y border-light-outline-variant bg-light-surface-container-lowest"
    >
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg md:gap-0 md:divide-x md:divide-light-outline-variant">
        {CREDENTIALS.map((item, idx) => (
          <div
            key={item.heading}
            className={`flex flex-col gap-1 ${
              idx === 0
                ? 'md:pr-gutter-xl'
                : idx === 1
                  ? 'md:px-gutter-xl'
                  : 'md:pl-gutter-xl'
            }`}
          >
            <span
              className={`font-headline text-[28px] leading-[36px] tracking-[-0.01em] font-medium text-light-primary ${
                item.tabular ? 'tabular-nums' : ''
              }`}
            >
              {item.heading}
            </span>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
