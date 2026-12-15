import React, { useState } from 'react';
import { ArrowRight, Code2 } from 'lucide-react';

interface HeroSectionProps {
  onWorkWithMe: () => void;
  onExploreExpertise: () => void;
}

const WORKSPACE_IMAGE_PATH =
  '/src/assets/images/coding_workspace_1797289724818.jpg';

export const HeroSection: React.FC<HeroSectionProps> = ({
  onWorkWithMe,
  onExploreExpertise,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="max-w-6xl mx-auto px-page-margin pt-section pb-section">
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-lg max-w-4xl">
          {/* Unboxed editorial metadata line */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] leading-[16px] tracking-[0.04em] text-light-on-surface-variant">
            <span className="tabular-nums font-semibold text-light-on-surface">
              10+ Years Experience
            </span>
            <span aria-hidden="true" className="text-light-outline-variant">
              ·
            </span>
            <span className="text-light-secondary font-medium">
              Serving Businesses Across the USA
            </span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.015em] md:text-[56px] md:leading-[62px] md:tracking-[-0.02em] font-medium text-light-on-surface text-balance">
            Brand Promotion/ Web Development
          </h1>

          <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant max-w-prose text-pretty">
            I am Kimberly Anne, I drive traffic to businesses with over a decade
            of marketing strategy. I also am a certified web developer. My
            techniques and proven approach help build memorable brands, drive
            qualified traffic to companies and turn consumers into clients.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={onWorkWithMe}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Work With Me</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreExpertise}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold hover:border-light-primary hover:text-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Expertise</span>
            </button>
          </div>
        </div>

        {/* Wide Framed Coding Workspace Visual */}
        <figure className="flex flex-col gap-gutter-sm">
          <div className="rounded border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
            {!imageError ? (
              <img
                src={WORKSPACE_IMAGE_PATH}
                alt="Modern minimalist workspace with a laptop displaying clean website code and layout wireframes"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full aspect-[16/9] max-h-[520px] object-cover block"
              />
            ) : (
              <div className="w-full aspect-[16/9] max-h-[520px] bg-gradient-to-br from-light-surface-container-low via-light-surface to-light-surface-container flex flex-col items-center justify-center gap-3 p-8 text-center">
                <Code2
                  className="w-10 h-10 text-light-primary"
                  aria-hidden="true"
                />
                <p className="font-headline text-[20px] leading-[28px] text-light-on-surface">
                  Strategy + Custom Code Studio
                </p>
                <p className="font-mono text-[12px] text-light-on-surface-variant">
                  Built for Measurable Growth
                </p>
              </div>
            )}
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.04em] text-light-on-surface-variant">
              Marketing Strategy Proven to Increase Customer Base.
            </span>
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.04em] text-light-on-surface-variant">
              Code &amp; Web Development
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
