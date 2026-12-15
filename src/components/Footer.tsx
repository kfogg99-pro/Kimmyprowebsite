import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onBackToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBackToTop }) => {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-[20px] leading-[28px] tracking-[-0.01em] font-semibold text-light-on-surface">
            Kimberly Anne
          </span>
          <span className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            Marketing Strategy, Brand Awareness &amp; Web Development · Serving
            the USA
          </span>
        </div>

        <button
          type="button"
          onClick={onBackToTop}
          className="inline-flex items-center gap-1.5 font-mono text-[12px] leading-[16px] tracking-[0.04em] text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
};
