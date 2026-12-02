'use client';

import React, { useState } from 'react';
import { AnimatedHeading, AnimatedUnderlinePath } from '@/components/shared/Motion';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { portfolioData, CertificationItem } from '@/data/portfolio';

interface CertificationsProps {
  onSelectCert: (cert: CertificationItem) => void;
}

export const Certifications: React.FC<CertificationsProps> = ({ onSelectCert }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // All 11 verified certificates
  const allCerts = portfolioData.certifications;
  const featuredCert = allCerts[0]; // Oracle Agentic AI
  const secondaryInitialCerts = allCerts.slice(1, 4); // Cisco, HPE Juniper, Google Cloud Data Analytics
  const remainingCerts = allCerts.slice(4); // 7 progressive disclosure certificates

  // Helper function to render authentic issuer badge/logo
  const renderIssuerLogo = (issuer: string) => {
    switch (issuer) {
      case 'Oracle':
        return (
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-2.5 shrink-0" viewBox="0 0 40 24" fill="none">
              <rect x="2" y="2" width="36" height="20" rx="10" stroke="#C74634" strokeWidth="4" />
            </svg>
            <span className="font-silkscreen text-[9px] font-bold text-[#C74634] tracking-tight">ORACLE</span>
          </div>
        );
      case 'Cisco':
        return (
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-3 shrink-0 text-[#049FD9]" viewBox="0 0 32 20" fill="currentColor">
              <rect x="2" y="10" width="2" height="10" rx="1" />
              <rect x="7" y="6" width="2" height="14" rx="1" />
              <rect x="12" y="2" width="2" height="18" rx="1" />
              <rect x="17" y="2" width="2" height="18" rx="1" />
              <rect x="22" y="6" width="2" height="14" rx="1" />
              <rect x="27" y="10" width="2" height="10" rx="1" />
            </svg>
            <span className="font-silkscreen text-[9px] font-bold text-[#049FD9] tracking-tight">CISCO</span>
          </div>
        );
      case 'HPE Juniper':
        return (
          <div className="flex items-center gap-1.5">
            <svg className="w-4.5 h-2.5 shrink-0" viewBox="0 0 64 26" fill="none">
              <rect x="2" y="2" width="60" height="22" stroke="#00B188" strokeWidth="6" rx="1" />
            </svg>
            <span className="font-silkscreen text-[8.5px] font-bold text-[#191713] tracking-tight">HPE JUNIPER</span>
          </div>
        );
      case 'Google Cloud':
      case 'Google':
        return (
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.89c2.28-2.1 3.65-5.2 3.65-9.15z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.89-3.05c-1.08.72-2.45 1.16-4.04 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z" />
              <path fill="#FBBC05" d="M5.28 14.27c-.24-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
            </svg>
            <span className="font-silkscreen text-[8.5px] font-bold text-[#191713] tracking-tight">GOOGLE CLOUD</span>
          </div>
        );
      case 'HackerRank':
        return (
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 shrink-0 text-[#00EA64]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L1.5 6v12L12 24l10.5-6V6L12 0zm3.8 16.5h-1.9v-3.7H10.1v3.7H8.2V7.5h1.9v3.6h3.8V7.5h1.9v9z" />
            </svg>
            <span className="font-silkscreen text-[8.5px] font-bold text-[#191713] tracking-tight">HACKERRANK</span>
          </div>
        );
      case 'NPTEL':
        return (
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#E5484D]" />
            <span className="font-silkscreen text-[8.5px] font-bold text-[#E5484D] tracking-tight">NPTEL &bull; IIT</span>
          </div>
        );
      case 'Infosys':
        return (
          <div className="flex items-center gap-1.5">
            <span className="font-silkscreen text-[8.5px] font-bold text-[#007CC3] tracking-tight">INFOSYS</span>
          </div>
        );
      case 'IEEE':
        return (
          <div className="flex items-center gap-1.5">
            <span className="font-silkscreen text-[9px] font-bold text-[#00629B] tracking-tight">IEEE</span>
          </div>
        );
      case 'SGCNSP 2025 Singapore':
        return (
          <div className="flex items-center gap-1.5">
            <span className="font-silkscreen text-[8.5px] font-bold text-[#2563EB] tracking-tight">SGCNSP 2025</span>
          </div>
        );
      case 'NABH':
        return (
          <div className="flex items-center gap-1.5">
            <span className="font-silkscreen text-[8.5px] font-bold text-[#30A46C] tracking-tight">NABH</span>
          </div>
        );
      default:
        return (
          <span className="font-silkscreen text-[8.5px] font-bold text-[#191713] tracking-tight">{issuer}</span>
        );
    }
  };

  return (
    <section id="certifications" className="py-24 px-4 max-w-5xl mx-auto select-none">
      {/* Section Header */}
      <div className="mb-14 text-left">
        <p className="font-mono text-sm text-[#4A463D] lowercase tracking-tight mb-2">
          ~/certs
        </p>
        <div className="w-fit">
          <AnimatedHeading>
            <h2 className="font-grotesk text-[2.2rem] md:text-[2.85rem] font-bold leading-[1.05] tracking-[-0.02em] text-[#191713]">
              Certifications
            </h2>
          </AnimatedHeading>
          {/* Subtle Hand-Drawn Red Underline */}
          <svg
            aria-hidden="true"
            focusable="false"
            className="pointer-events-none select-none w-full h-3.5 mt-1 text-[#E5484D]/85"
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
      </div>

      {/* 1. Featured Card: Oracle Agentic AI */}
      {featuredCert && (
        <div className="relative mb-12">
          {/* Subtle Top Masking Tape */}
          <div
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#FFD43B]/80 border-t border-b border-[#191713]/25 backdrop-blur-xs z-20 shadow-xs pointer-events-none"
            style={{ transform: 'translateX(-50%) rotate(-0.8deg)' }}
          />

          <div
            onClick={() => onSelectCert(featuredCert)}
            className="group cursor-pointer relative bg-white border border-[#191713]/15 hover:border-[#191713]/45 p-6 sm:p-8 print-shadow-sm rounded-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            {/* Top-left physical paperclip */}
            <div className="absolute -top-3.5 left-6 select-none z-20 pointer-events-none">
              <svg width="22" height="44" viewBox="0 0 24 48" fill="none" className="drop-shadow-xs">
                <path
                  d="M8 12 V34 C8 38, 16 38, 16 34 V8 C16 3, 4 3, 4 8 V38 C4 44, 20 44, 20 38 V14"
                  stroke="#71717A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Inner Content Layout */}
            <div className="border border-dashed border-[#191713]/30 p-5 sm:p-7 bg-[#FAF8F2] flex flex-col md:flex-row items-center gap-6 justify-between">
              {/* Left Column: Metadata & Details */}
              <div className="flex-1 text-left">
                <div className="flex items-center gap-3 mb-2 font-mono text-xs text-[#4A463D]">
                  {renderIssuerLogo(featuredCert.issuer)}
                  <span>&bull;</span>
                  <span className="uppercase text-[11px] font-semibold">{featuredCert.category}</span>
                  <span>&bull;</span>
                  <span className="font-semibold">{featuredCert.date}</span>
                </div>

                <div className="relative inline-block my-2 filter drop-shadow-[2px_3px_2px_rgba(25,23,19,0.18)]">
                  <div
                    className="relative px-4 py-2 bg-[#FFD43B] text-[#191713]"
                    style={{
                      clipPath:
                        'polygon(0.8% 2%, 48% 0.5%, 98.8% 1.8%, 100% 50%, 99.2% 98.2%, 52% 99.5%, 0.8% 97.8%, 0% 50%)',
                      backgroundImage:
                        'radial-gradient(60% 50% at 75% 20%, rgba(255,255,255,0.22), transparent 70%), radial-gradient(50% 40% at 20% 85%, rgba(0,0,0,0.06), transparent 70%)',
                      border: '1.5px solid rgba(25, 23, 19, 0.4)',
                    }}
                  >
                    <h3 className="font-grotesk text-xl sm:text-2xl md:text-3xl font-bold text-[#191713] leading-snug tracking-tight">
                      {featuredCert.title}
                    </h3>
                  </div>
                </div>

                <p className="font-grotesk text-xs sm:text-sm text-[#4A463D] leading-relaxed max-w-xl">
                  Official Oracle Cloud Infrastructure credential verifying proficiency in LLM reasoning, agentic workflow architectures, tool-use integration and autonomous decision systems.
                </p>

                <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#2563EB] group-hover:underline font-semibold">
                  <span>View certificate document</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Right Column: Actual Document Preview Thumbnail */}
              {featuredCert.previewImage && (
                <div className="relative w-44 sm:w-56 h-32 sm:h-40 bg-white border border-[#191713]/25 p-1.5 shadow-sm rounded-xs shrink-0 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featuredCert.previewImage}
                    alt={featuredCert.title}
                    className="w-full h-full object-cover object-top filter contrast-105 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* All Secondary & Expanded Certificates in a Unified Seamless Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Always visible: First 3 secondary certs */}
        {secondaryInitialCerts.map((cert, index) => {
          const rotations = ['rotate(-0.5deg)', 'rotate(0.5deg)', 'rotate(-0.4deg)'];
          const isYellowAccent = index === 1;

          return (
            <div
              key={cert.id}
              onClick={() => onSelectCert(cert)}
              style={{ transform: rotations[index] }}
              className={`group cursor-pointer relative border border-[#191713]/15 hover:border-[#191713]/45 p-4 sm:p-5 print-shadow-sm rounded-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between ${
                isYellowAccent ? 'bg-[#FFD43B]/20 bg-white' : 'bg-white'
              }`}
            >
              {/* Paperclip on first card */}
              {index === 0 && (
                <div className="absolute -top-3 left-4 select-none pointer-events-none z-10">
                  <svg width="18" height="36" viewBox="0 0 24 48" fill="none">
                    <path
                      d="M8 12 V34 C8 38, 16 38, 16 34 V8 C16 3, 4 3, 4 8 V38 C4 44, 20 44, 20 38 V14"
                      stroke="#52525B"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}

              {/* Tape on second card */}
              {index === 1 && (
                <div
                  className="absolute -top-2.5 right-6 w-14 h-4 bg-[#FFD43B]/80 border-t border-b border-[#191713]/20 shadow-xs pointer-events-none z-10"
                  style={{ transform: 'rotate(1deg)' }}
                />
              )}

              <div>
                <div className="flex items-center justify-between mb-3 text-left">
                  {renderIssuerLogo(cert.issuer)}
                  <span className="font-mono text-[10px] text-[#4A463D] border border-[#191713]/30 px-1.5 py-0.5 rounded bg-[#FAF8F2]">
                    {cert.date}
                  </span>
                </div>

                <h4 className="font-grotesk text-sm sm:text-base font-bold text-[#191713] leading-snug group-hover:text-[#2563EB] transition-colors text-left mb-2">
                  {cert.title}
                </h4>

                <div className="text-left">
                  <span className="inline-block font-mono text-[10px] bg-[#FAF8F2] border border-[#191713]/20 px-2 py-0.5 rounded text-[#4A463D]">
                    {cert.category}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-dashed border-[#191713]/20 flex items-center justify-between font-mono text-xs">
                <span className="text-[#4A463D] text-[10.5px]">document</span>
                <span className="text-[#2563EB] group-hover:underline font-semibold flex items-center gap-1 text-[11px]">
                  <span>View</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}

        {/* Expanded 6 certificates: seamlessly flow in the EXACT same grid with identical gap */}
        {isExpanded &&
          remainingCerts.map((cert, index) => {
            const rotations = ['rotate(-0.4deg)', 'rotate(0.5deg)', 'rotate(-0.3deg)', 'rotate(0.4deg)', 'rotate(-0.5deg)', 'rotate(0.3deg)'];
            const currentRotation = rotations[index % rotations.length];

            return (
              <div
                key={cert.id}
                onClick={() => onSelectCert(cert)}
                style={{ transform: currentRotation }}
                className="group cursor-pointer relative bg-white border border-[#191713]/15 hover:border-[#191713]/45 p-4 sm:p-5 print-shadow-sm rounded-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
              >
                {/* Paperclip on alternating cards */}
                {index % 2 === 0 && (
                  <div className="absolute -top-3 left-4 select-none pointer-events-none z-10">
                    <svg width="18" height="36" viewBox="0 0 24 48" fill="none">
                      <path
                        d="M8 12 V34 C8 38, 16 38, 16 34 V8 C16 3, 4 3, 4 8 V38 C4 44, 20 44, 20 38 V14"
                        stroke="#71717A"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3 text-left">
                    {renderIssuerLogo(cert.issuer)}
                    <span className="font-mono text-[10px] text-[#4A463D] border border-[#191713]/30 px-1.5 py-0.5 rounded bg-[#FAF8F2]">
                      {cert.date}
                    </span>
                  </div>

                  <h4 className="font-grotesk text-sm sm:text-base font-bold text-[#191713] leading-snug group-hover:text-[#2563EB] transition-colors text-left mb-2">
                    {cert.title}
                  </h4>

                  <div className="text-left">
                    <span className="inline-block font-mono text-[10px] bg-[#FAF8F2] border border-[#191713]/20 px-2 py-0.5 rounded text-[#4A463D]">
                      {cert.category}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-dashed border-[#191713]/20 flex items-center justify-between font-mono text-xs">
                  <span className="text-[#4A463D] text-[10.5px]">document</span>
                  <span className="text-[#2563EB] group-hover:underline font-semibold flex items-center gap-1 text-[11px]">
                    <span>View</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
      </div>

      {/* 4. Progressive Disclosure Action Button */}
      <div className="flex justify-center mt-10">
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="group inline-flex items-center gap-2 bg-[#F5F2E8] hover:bg-[#E7E2D4] text-[#191713] border-2 border-[#191713] px-6 py-2.5 rounded-md font-mono text-xs sm:text-sm font-bold print-shadow hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer select-none"
        >
          <span>
            {isExpanded ? 'Show less' : `View all certificates (${allCerts.length})`}
          </span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          ) : (
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          )}
        </button>
      </div>

      {/* Editorial Handwritten Footnote */}
      <div className="mt-8 text-center font-caveat text-base sm:text-lg text-[#4A463D]">
        A record of learning, building and research.
      </div>
    </section>
  );
};
