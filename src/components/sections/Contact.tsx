'use client';

import React, { useState } from 'react';
import { AnimatedHeading, AnimatedUnderlinePath } from '@/components/shared/Motion';
import { Copy, Check, Mail, MapPin, ArrowUpRight } from 'lucide-react';

const CONTACT_EMAIL = 'iamaniketpatil08@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aniiiket08/',
    icon: (
      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/aniiiket08',
    icon: (
      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/aniiiket08/',
    icon: (
      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
];

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [emailOpened, setEmailOpened] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Please write a brief message.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    const subject = `Hey Aniket — Inquiry from ${name}`;
    const body = `${message}\n\n---\nFrom: ${name} (${email})`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      CONTACT_EMAIL
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    setEmailOpened(true);

    setTimeout(() => {
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <section id="contact" className="py-20 px-4 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="mb-12 text-left">
        <p className="font-mono text-xs sm:text-sm text-[#4A463D] tracking-wider mb-1">
          say-hi
        </p>
        <div className="w-fit mb-4">
          <AnimatedHeading>
            <h2 className="font-grotesk text-3xl sm:text-4xl md:text-5xl font-bold text-[#191713] tracking-tight">
              Let&apos;s talk.
            </h2>
          </AnimatedHeading>
          <svg
            aria-hidden="true"
            focusable="false"
            className="pointer-events-none select-none w-full h-3 mt-1 text-[#E5484D]/85"
            style={{ transform: 'rotate(-0.35deg)' }}
            viewBox="0 0 220 12"
            fill="none"
            preserveAspectRatio="none"
          >
            <AnimatedUnderlinePath
              d="M3 4 C40 2, 90 2, 217 4 C160 6, 100 7, 30 8 C90 9, 160 10, 214 10"
              strokeWidth={2.2}
            />
          </svg>
        </div>
        <p className="font-grotesk text-sm sm:text-base text-[#4A463D] leading-relaxed">
          Have an idea, a project, or something interesting to discuss? Feel free to reach out.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Right Column: Paper Memo Form (7 cols) */}
        <div className="lg:col-span-7 lg:order-2">
          <div className="relative bg-white border-[1.5px] border-[#191713]/85 p-6 sm:p-8 print-shadow-sm rounded-md">
            {/* Top Yellow Masking Tape */}
            <div className="tape-top" />

            <div className="border-b border-dashed border-[#191713]/25 pb-3.5 mb-6 flex justify-between items-center gap-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A463D] block">
                  Interoffice Memo
                </span>
                <span className="font-mono text-xs text-[#191713] font-bold">
                  To: Aniket Patil &lt;{CONTACT_EMAIL}&gt;
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-[#30A46C]/40 bg-[#30A46C]/10 text-[#30A46C] font-bold shrink-0">
                Direct Mail
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-[#191713] font-bold mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  className="w-full bg-[#FAF8F2] border border-[#191713]/35 focus:border-[#191713] rounded px-3.5 py-2.5 font-grotesk text-sm text-[#191713] placeholder:text-[#4A463D]/60 focus:outline-none focus:ring-2 focus:ring-[#FFD43B] transition-colors"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 font-mono text-[11px] text-[#E5484D]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs text-[#191713] font-bold mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  className="w-full bg-[#FAF8F2] border border-[#191713]/35 focus:border-[#191713] rounded px-3.5 py-2.5 font-grotesk text-sm text-[#191713] placeholder:text-[#4A463D]/60 focus:outline-none focus:ring-2 focus:ring-[#FFD43B] transition-colors"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 font-mono text-[11px] text-[#E5484D]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-[#191713] font-bold mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me a little about what you have in mind..."
                  aria-invalid={!!errors.message}
                  className="w-full bg-[#FAF8F2] border border-[#191713]/35 focus:border-[#191713] rounded px-3.5 py-2.5 font-grotesk text-sm text-[#191713] placeholder:text-[#4A463D]/60 focus:outline-none focus:ring-2 focus:ring-[#FFD43B] transition-colors resize-y"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 font-mono text-[11px] text-[#E5484D]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#191713] text-[#F5F2E8] hover:bg-[#333029] disabled:opacity-60 border-2 border-[#191713] font-mono text-xs sm:text-sm px-6 py-2.5 rounded-md font-bold print-shadow-grey hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Send message</span>
                  <span>&rarr;</span>
                </button>
              </div>

            </form>
          </div>
        </div>

        {/* Left Column: Direct Coordinates Card (5 cols) */}
        <div className="lg:col-span-5 lg:order-1 flex flex-col gap-6">
          <div className="relative bg-white border-[1.5px] border-[#191713]/85 p-6 sm:p-7 print-shadow-sm rounded-md">
            <h3 className="font-grotesk text-xl font-bold text-[#191713] mb-5">
              Direct coordinates
            </h3>

            <div className="space-y-5 font-mono text-xs">
              <div>
                <span className="text-[#4A463D] block text-[11px] uppercase tracking-wider mb-1">
                  EMAIL
                </span>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 min-w-0">
                    <Mail className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-bold text-[#2563EB] hover:underline text-sm break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#4A463D] hover:text-[#191713] px-2 py-0.5 rounded border border-[#191713]/20 hover:border-[#191713]/50 bg-[#FAF8F2] transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-[#30A46C]" />
                        <span className="text-[#30A46C]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <span className="text-[#4A463D] block text-[11px] uppercase tracking-wider mb-1">
                  BASE LOCATION
                </span>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#E5484D] shrink-0" />
                  <span className="font-bold text-[#191713] text-sm">
                    Belagavi, Karnataka, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links in Exact Order: LinkedIn, GitHub, Instagram */}
            <div className="mt-7 pt-5 border-t border-dashed border-[#191713]/25">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#4A463D] mb-3">
                FIND ME ONLINE
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-2 py-2 bg-[#F5F2E8] hover:bg-[#FFD43B] text-[#191713] border border-[#191713]/40 hover:border-[#191713] font-mono text-[11px] rounded-md font-bold print-shadow-sm hover:-translate-y-0.5 transition-all whitespace-nowrap"
                  >
                    {social.icon}
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Handwritten Sticky Note to Balance the Two-Column Scrapbook Layout */}
          <div
            className="relative filter drop-shadow-[2px_3px_2px_rgba(25,23,19,0.14)]"
            style={{ transform: 'rotate(0.7deg)' }}
          >
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 w-4 h-4 rounded-full"
              style={{
                background: 'radial-gradient(circle at 35% 30%, #F87171, #E5484D 45%, #991B1B)',
                boxShadow: '0 2px 3px rgba(25,23,19,0.4), inset 0 1px 1px rgba(255,255,255,0.45)',
              }}
            />
            <div
              className="relative bg-[#FFD43B] text-[#191713] p-5 sm:p-6 pt-6"
              style={{
                clipPath:
                  'polygon(0.6% 1.2%, 50% 0.3%, 99.2% 1%, 100% 50%, 99.4% 98.8%, 49.5% 99.7%, 0.5% 98.5%, 0% 50%)',
                backgroundImage:
                  'radial-gradient(60% 40% at 75% 15%, rgba(255,255,255,0.25), transparent 70%), radial-gradient(50% 35% at 25% 85%, rgba(0,0,0,0.06), transparent 70%)',
                border: '1.5px solid rgba(25, 23, 19, 0.35)',
              }}
            >
              <p
                className="text-xl leading-snug text-[#191713]"
                style={{ fontFamily: 'var(--font-caveat), cursive', fontWeight: 500 }}
              >
                Always happy to chat about AI systems, research collaborations, or interesting builds. Usually reply within a day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
