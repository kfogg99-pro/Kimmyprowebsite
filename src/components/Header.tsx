import React from 'react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-xs border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={(e) => handleAnchorClick(e, 'top')}
          className="font-headline text-[20px] leading-[28px] tracking-[-0.01em] font-semibold text-light-on-surface hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
        >
          Kimberly Anne
        </a>

        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-6 md:gap-8 shrink-0"
        >
          <a
            href="#expertise"
            onClick={(e) => handleAnchorClick(e, 'expertise')}
            className="hidden md:inline-block font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
          >
            Expertise
          </a>
          <a
            href="#process"
            onClick={(e) => handleAnchorClick(e, 'process')}
            className="hidden md:inline-block font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
          >
            Approach
          </a>
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Work With Me
          </a>
        </nav>
      </div>
    </header>
  );
};
