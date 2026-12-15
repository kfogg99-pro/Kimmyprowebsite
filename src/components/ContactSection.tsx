import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import type { ProjectFocusOption } from './ServicesSection';

interface ContactSectionProps {
  selectedFocus: ProjectFocusOption;
  onFocusChange: (focus: ProjectFocusOption) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

interface FormErrors {
  name?: string;
  email?: string;
}

interface SubmittedInquiry {
  name: string;
  email: string;
  focus: ProjectFocusOption;
  details: string;
  mailtoHref: string;
}

const FOCUS_OPTIONS: ProjectFocusOption[] = [
  'Both Marketing & Web Development',
  'Marketing & Brand Awareness',
  'Web Development & Traffic',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedFocus,
  onFocusChange,
  nameInputRef,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Please enter your work email.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDetails = details.trim();

    const subject = encodeURIComponent(`Project Inquiry: ${selectedFocus}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nFocus: ${selectedFocus}\n\n${trimmedDetails}`,
    );
    const mailtoHref = `mailto:kfogg99@gmail.com?subject=${subject}&body=${body}`;

    setErrors({});
    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      focus: selectedFocus,
      details: trimmedDetails,
      mailtoHref,
    });

    setName('');
    setEmail('');
    setDetails('');
  };

  const handleResetConfirmation = () => {
    setSubmitted(null);
    nameInputRef.current?.focus();
  };

  return (
    <section
      id="contact"
      className="border-t border-light-outline-variant bg-light-surface scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.04em] text-light-secondary">
                Work With Me
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.01em] md:text-[36px] md:leading-[44px] md:tracking-[-0.015em] font-medium text-light-on-surface text-balance">
                Let&apos;s build your brand presence and website.
              </h2>
            </div>

            <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant text-pretty">
              Tell me a bit about your business and what you are looking to
              achieve. I partner with companies across the USA and respond
              within one business day.
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <CheckCircle2
                  className="w-4 h-4 text-light-secondary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold text-light-on-surface">
                  Currently accepting new client projects
                </span>
              </div>
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.04em] text-light-on-surface-variant">
                Direct Consulting · Serving the USA
              </span>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-gutter-lg sm:p-gutter-xl rounded bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-lg"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold text-light-on-surface">
                    Your name
                  </span>
                  <input
                    ref={nameInputRef}
                    type="text"
                    name="name"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Jordan Taylor"
                    className={`w-full px-gutter-md py-3 rounded bg-light-surface border font-body text-[15px] leading-[24px] text-light-on-surface placeholder:text-light-outline outline-none transition-colors duration-150 ${
                      errors.name
                        ? 'border-light-error focus:border-light-error focus:ring-1 focus:ring-light-error'
                        : 'border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary'
                    }`}
                  />
                  {errors.name && (
                    <span
                      role="alert"
                      className="inline-flex items-center gap-1.5 text-[12px] leading-[16px] font-medium text-light-error pt-0.5"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.name}</span>
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold text-light-on-surface">
                    Work email
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      inputMode="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="jordan@company.com"
                      className={`w-full pl-10 pr-gutter-md py-3 rounded bg-light-surface border font-body text-[15px] leading-[24px] text-light-on-surface placeholder:text-light-outline outline-none transition-colors duration-150 ${
                        errors.email
                          ? 'border-light-error focus:border-light-error focus:ring-1 focus:ring-light-error'
                          : 'border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <span
                      role="alert"
                      className="inline-flex items-center gap-1.5 text-[12px] leading-[16px] font-medium text-light-error pt-0.5"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.email}</span>
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold text-light-on-surface">
                  Primary focus
                </span>
                <select
                  id="focus-select"
                  name="focus"
                  value={selectedFocus}
                  onChange={(e) =>
                    onFocusChange(e.target.value as ProjectFocusOption)
                  }
                  className="w-full px-gutter-md py-3 rounded bg-light-surface border border-light-outline-variant font-body text-[15px] leading-[24px] text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none transition-colors duration-150"
                >
                  {FOCUS_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold text-light-on-surface">
                  Project details
                </span>
                <textarea
                  name="details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share a brief overview of your company, goals, and timeline..."
                  className="w-full px-gutter-md py-3 rounded bg-light-surface border border-light-outline-variant font-body text-[15px] leading-[24px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none transition-colors duration-150 resize-y"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                <span className="font-body text-[12px] leading-[16px] tracking-[0.04em] font-semibold text-light-on-surface-variant">
                  No obligation—just a focused conversation about your goals.
                </span>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] tracking-[0.01em] font-semibold hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Send Project Inquiry</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3"
                >
                  <div className="flex items-start gap-gutter-sm">
                    <CheckCircle2
                      className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <p className="font-body text-[15px] leading-[24px] text-light-on-surface">
                        Thank you for reaching out, {submitted.name}. Kimberly
                        Anne will review your inquiry regarding{' '}
                        <span className="font-semibold">{submitted.focus}</span>{' '}
                        and reply to{' '}
                        <span className="font-semibold">{submitted.email}</span>{' '}
                        within one business day.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 pl-7">
                    <a
                      href={submitted.mailtoHref}
                      className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-light-primary hover:text-light-secondary underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Open in Email App</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                    <button
                      type="button"
                      onClick={handleResetConfirmation}
                      className="font-label text-[13px] font-semibold text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
