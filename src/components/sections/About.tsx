'use client';

import React from 'react';
import { AnimatedHeading, AnimatedUnderlinePath } from '@/components/shared/Motion';
import Image from 'next/image';
import {
  Quote,
  BrainCircuit,
  Cpu,
  Workflow,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="mb-14 text-left">
        <p className="font-mono text-sm text-[#4A463D] lowercase tracking-tight mb-2">
          whoami
        </p>
        <div className="w-fit">
          <AnimatedHeading>
            <h2 className="font-grotesk text-[2.2rem] md:text-[2.85rem] font-bold leading-[1.05] tracking-[-0.02em] text-[#191713]">
              About me
            </h2>
          </AnimatedHeading>
          {/* Authentic Underline SVG */}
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

      {/* Balanced Two-Column Grid */}
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (5 Cols): Centered Framed Portrait with 4 Genuine Credential Plaques */}
        <div className="lg:col-span-5 flex flex-col items-center gap-8 w-full">
          <div className="relative w-full max-w-[370px] mx-auto pt-2">
            <figure
              className="relative block bg-white p-3 pb-4 transition-all duration-300 ease-out w-full"
              style={{
                transform: 'rotate(-2deg)',
                borderWidth: '1.5px',
                borderStyle: 'solid',
                borderColor: 'rgba(25,23,19,0.18)',
                borderRadius: '6px',
                boxShadow: '0 6px 0 rgba(25,23,19,0.10)',
              }}
            >
              {/* Masking Tape at Top Center of Photo Frame */}
              <div
                className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#FFD43B]/80 border-t border-b border-[#191713]/20 backdrop-blur-xs z-20 shadow-xs pointer-events-none"
                style={{ transform: 'translateX(-50%) rotate(1deg)' }}
              />

              {/* Portrait Image */}
              <div className="relative w-full h-[340px] bg-[#E7E2D4] overflow-hidden rounded-sm border border-[#191713]/15">
                <Image
                  src={portfolioData.personal.profilePicture}
                  alt="Aniket Patil, Computer Science AI Researcher"
                  fill
                  className="object-cover object-top"
                  sizes="370px"
                  priority
                />
              </div>

              {/* Caption */}
              <figcaption
                className="mt-2 text-center text-[#191713]"
                style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: '1.35rem' }}
              >
                ~/me.jpg
              </figcaption>

              {/* Badge 1 (Oracle): Pinned on top-left photo border */}
              <div
                className="absolute top-1 -left-5 z-20 pointer-events-auto"
                style={{ transform: 'rotate(-2deg)' }}
                title="Oracle — Agentic AI Certified Foundations Associate"
              >
                <div
                  className="animate-swing origin-top relative bg-white border-[1.5px] border-[#191713]/85 rounded-md px-2 py-1 shadow-sm flex items-center gap-1.5"
                  style={{ animationDelay: '0s' }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full z-10"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #E5484D, #B91C1C)',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
                    }}
                  />
                  {/* Authentic Oracle Red Rounded Rect / Pill Logo */}
                  <svg className="w-4 h-2.5 shrink-0" viewBox="0 0 40 24" fill="none">
                    <rect x="2" y="2" width="36" height="20" rx="10" stroke="#C74634" strokeWidth="4.5" />
                  </svg>
                  <div className="flex flex-col text-left leading-none pr-0.5">
                    <span className="font-silkscreen text-[8px] font-bold text-[#C74634]">ORACLE</span>
                    <span className="font-mono text-[7px] font-semibold text-[#191713] uppercase tracking-tight mt-0.5">
                      Agentic AI
                    </span>
                  </div>
                </div>
              </div>

              {/* Badge (AWS): Pinned right on the top-right photo border */}
              <div
                className="absolute top-1 -right-6 z-20 pointer-events-auto"
                style={{ transform: 'rotate(2.5deg)' }}
                title="Amazon Web Services"
              >
                <div
                  className="animate-swing origin-top relative bg-[#191713] text-[#F5F2E8] border-[1.5px] border-[#191713] rounded-md px-2 py-1 shadow-sm flex items-center gap-1.5"
                  style={{ animationDelay: '1.6s' }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full z-10"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #FF9900, #D97706)',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
                    }}
                  />
                  {/* Official Amazon Web Services (AWS) SVG Logo */}
                  <svg className="w-6 h-4 shrink-0 text-[#FF9900]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z" />
                  </svg>
                  <div className="flex flex-col text-left leading-none pr-0.5">
                    <span className="font-silkscreen text-[8px] font-bold text-[#FF9900]">AWS</span>
                    <span className="font-mono text-[7px] text-[#D7E2DC] uppercase tracking-tight mt-0.5">
                      Cloud
                    </span>
                  </div>
                </div>
              </div>

              {/* Badge 2 (HPE Juniper): Directly below Oracle on the left edge */}
              <div
                className="absolute top-[4.1rem] -left-6 z-20 pointer-events-auto"
                style={{ transform: 'rotate(1.5deg)' }}
                title="HPE Juniper Networks — JNCAA (Junos Associate)"
              >
                <div
                  className="animate-swing origin-top relative bg-[#191713] text-[#F5F2E8] border-[1.5px] border-[#191713] rounded-md px-2 py-1 shadow-sm flex items-center gap-1.5"
                  style={{ animationDelay: '0.9s' }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full z-10"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #52525B, #18181B)',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
                    }}
                  />
                  <svg className="w-5 h-3 shrink-0" viewBox="0 0 64 26" fill="none">
                    <rect x="2" y="2" width="60" height="22" stroke="#00B188" strokeWidth="6" rx="1" />
                  </svg>
                  <div className="flex flex-col text-left leading-none pr-0.5">
                    <span className="font-silkscreen text-[7.5px] font-bold text-[#00B188]">HPE</span>
                    <span className="font-mono text-[6.5px] text-[#D7E2DC] uppercase tracking-tight mt-0.5">
                      JNCAA Associate
                    </span>
                  </div>
                </div>
              </div>

              {/* Badge 3 (Google Cloud Computing Fundamentals): Below HPE on the left edge */}
              <div
                className="absolute top-[8.2rem] -left-6 z-20 pointer-events-auto"
                style={{ transform: 'rotate(-2.5deg)' }}
                title="Google Cloud Skills Boost — Cloud Computing Fundamentals"
              >
                <div
                  className="animate-swing origin-top relative bg-white border border-[#DADCE0] rounded-md px-2 py-1.5 shadow-md flex flex-col items-center gap-0.5 w-[5rem]"
                  style={{ animationDelay: '1.8s' }}
                >
                  {/* Pin */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full z-10"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #34A853, #188038)',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
                    }}
                  />
                  {/* Google Cloud logo text */}
                  <div className="flex items-center gap-0.5">
                    <svg className="w-2 h-2 shrink-0" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.89c2.28-2.1 3.65-5.2 3.65-9.15z" />
                      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.89-3.05c-1.08.72-2.45 1.16-4.04 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z" />
                      <path fill="#FBBC05" d="M5.28 14.27c-.24-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
                      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
                    </svg>
                    <span className="text-[6px] text-[#5F6368] font-medium tracking-tight" style={{ fontFamily: 'system-ui, sans-serif' }}>Cloud</span>
                  </div>
                  {/* Badge title */}
                  <span className="text-[6px] font-semibold text-[#202124] text-center leading-[1.2]" style={{ fontFamily: 'system-ui, sans-serif' }}>
                    Cloud Computing Fundamentals
                  </span>
                  {/* Blue checkmark with flanking lines */}
                  <div className="flex items-center gap-0.5">
                    <span className="w-2 h-px bg-[#DADCE0]" />
                    <svg className="w-2.5 h-2.5 shrink-0" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" fill="#4285F4" />
                      <path d="M8 12.5l2.5 2.5 5.5-5.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="w-2 h-px bg-[#DADCE0]" />
                  </div>
                  <span className="text-[4.5px] text-[#5F6368] uppercase tracking-[0.06em] font-medium">Completion Badge</span>
                </div>
              </div>

              {/* Badge 4 (Cisco): Mid-right edge */}
              <div
                className="absolute top-[6.8rem] -right-6 z-20 pointer-events-auto"
                style={{ transform: 'rotate(-1deg)' }}
                title="Cisco — Introduction to Cybersecurity"
              >
                <div
                  className="animate-swing origin-top relative bg-white border-[1.5px] border-[#191713]/85 rounded-md px-2 py-1 shadow-sm flex items-center gap-1.5"
                  style={{ animationDelay: '1.2s' }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full z-10"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #2563EB, #1E40AF)',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
                    }}
                  />
                  <svg className="w-4 h-3.5 shrink-0 text-[#049FD9]" viewBox="0 0 32 20" fill="currentColor">
                    <rect x="2" y="10" width="2" height="10" rx="1" />
                    <rect x="7" y="6" width="2" height="14" rx="1" />
                    <rect x="12" y="2" width="2" height="18" rx="1" />
                    <rect x="17" y="2" width="2" height="18" rx="1" />
                    <rect x="22" y="6" width="2" height="14" rx="1" />
                    <rect x="27" y="10" width="2" height="10" rx="1" />
                  </svg>
                  <div className="flex flex-col text-left leading-none pr-0.5">
                    <span className="font-silkscreen text-[8px] font-bold text-[#049FD9]">CISCO</span>
                    <span className="font-mono text-[7px] font-semibold text-[#191713] uppercase tracking-tight mt-0.5">
                      Cybersecurity
                    </span>
                  </div>
                </div>
              </div>
            </figure>
          </div>

          {/* 4 Compact Statistics (Physical Scrapbook Treatment) */}
          <div className="grid grid-cols-2 gap-3.5 w-full max-w-[370px]">
            {/* Stat 1: 8.42 B.E. CGPA */}
            <div
              className="bg-white px-3.5 py-2.5 text-center transition-transform hover:-translate-y-0.5"
              style={{
                transform: 'rotate(-0.8deg)',
                borderWidth: '1.5px',
                borderStyle: 'solid',
                borderColor: 'rgba(25,23,19,0.18)',
                borderRadius: '6px',
                boxShadow: '0 3px 0 rgba(25,23,19,0.08)',
              }}
            >
              <div
                className="text-[#191713] leading-none font-bold"
                style={{
                  fontFamily: 'var(--font-silkscreen), monospace',
                  fontSize: '1.5rem',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                8.42
              </div>
              <div
                className="mt-1 text-[11px] lowercase text-[#4A463D] font-bold"
                style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
              >
                b.e. cgpa
              </div>
            </div>

            {/* Stat 2: 20+ Projects Completed */}
            <div
              className="bg-white px-3.5 py-2.5 text-center transition-transform hover:-translate-y-0.5"
              style={{
                transform: 'rotate(0.8deg)',
                borderWidth: '1.5px',
                borderStyle: 'solid',
                borderColor: 'rgba(25,23,19,0.18)',
                borderRadius: '6px',
                boxShadow: '0 3px 0 rgba(25,23,19,0.08)',
              }}
            >
              <div
                className="text-[#191713] leading-none font-bold"
                style={{
                  fontFamily: 'var(--font-silkscreen), monospace',
                  fontSize: '1.5rem',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                20+
              </div>
              <div
                className="mt-1 text-[11px] lowercase text-[#4A463D] font-bold"
                style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
              >
                projects completed
              </div>
            </div>

            {/* Stat 3: 3+ Research Papers Published */}
            <div
              className="bg-white px-3.5 py-2.5 text-center transition-transform hover:-translate-y-0.5"
              style={{
                transform: 'rotate(-0.8deg)',
                borderWidth: '1.5px',
                borderStyle: 'solid',
                borderColor: 'rgba(25,23,19,0.18)',
                borderRadius: '6px',
                boxShadow: '0 3px 0 rgba(25,23,19,0.08)',
              }}
            >
              <div
                className="text-[#191713] leading-none font-bold"
                style={{
                  fontFamily: 'var(--font-silkscreen), monospace',
                  fontSize: '1.5rem',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                3+
              </div>
              <div
                className="mt-1 text-[11px] lowercase text-[#4A463D] font-bold"
                style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
              >
                papers published
              </div>
            </div>

            {/* Stat 4: 5000hrs+ Into Gaming T_T */}
            <div
              className="bg-white px-2.5 py-2.5 text-center transition-transform hover:-translate-y-0.5"
              style={{
                transform: 'rotate(0.8deg)',
                borderWidth: '1.5px',
                borderStyle: 'solid',
                borderColor: 'rgba(25,23,19,0.18)',
                borderRadius: '6px',
                boxShadow: '0 3px 0 rgba(25,23,19,0.08)',
              }}
            >
              <div
                className="text-[#2563EB] leading-none font-bold tracking-tight"
                style={{
                  fontFamily: 'var(--font-silkscreen), monospace',
                  fontSize: '1.15rem',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                5000hrs+
              </div>
              <div
                className="mt-1 text-[10.5px] lowercase text-[#4A463D] font-bold truncate"
                style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
              >
                into gaming t_t
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): Simplified Narrative & Clean Horizontal Meta Row */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <p
            className="text-xs lowercase mb-2 text-[#2563EB] font-bold"
            style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
          >
            ~/principles
          </p>

          <h3 className="text-[2rem] md:text-[2.4rem] font-bold leading-[1.08] text-[#191713] mb-5 tracking-tight">
            Engineering with empirical precision
          </h3>

          {/* Yellow Quote Sticky Card with authentic paper edges & shadows */}
          <div
            className="relative w-full mb-6 filter drop-shadow-[3px_4px_3px_rgba(25,23,19,0.16)]"
            style={{ transform: 'rotate(0.3deg)' }}
          >
            <Quote
              className="absolute -top-3 left-4 z-10 text-[#2563EB] w-6 h-6 bg-[#F5F2E8] p-1 rounded-full border border-[#191713]/20 shadow-xs"
              strokeWidth={2.5}
            />
            <div
              className="relative w-full px-5 py-3.5 sm:px-6 sm:py-4 bg-[#FFD43B] text-[#191713]"
              style={{
                clipPath:
                  'polygon(0.6% 1.2%, 50% 0.3%, 99.2% 1%, 100% 50%, 99.4% 98.8%, 49.5% 99.7%, 0.5% 98.5%, 0% 50%)',
                backgroundImage:
                  'radial-gradient(60% 40% at 75% 15%, rgba(255,255,255,0.25), transparent 70%), radial-gradient(50% 35% at 25% 85%, rgba(0,0,0,0.06), transparent 70%)',
                border: '1.5px solid rgba(25, 23, 19, 0.35)',
              }}
            >
              <p
                className="text-[1.2rem] md:text-[1.3rem] leading-relaxed tracking-[0.01em] text-[#191713]"
                style={{ fontFamily: 'var(--font-caveat), cursive', fontWeight: 500 }}
              >
                Building, testing and improving intelligent systems, turning ideas into practical
                solutions through thoughtful engineering and attention to detail.
              </p>
            </div>
          </div>

          {/* Factual, Clear Introduction */}
          <div className="space-y-3.5 text-[#4A463D] text-sm md:text-base leading-relaxed mb-7 max-w-prose">
            <p className="font-semibold text-[#191713]">
              Computer Science and Engineering (Artificial Intelligence) undergraduate at{' '}
              <strong>KLE Technological University, Belagavi</strong>.
            </p>
            <p>
              I work across applied AI, machine learning, computer vision, software engineering and
              embedded systems, combining empirical research with practical system implementation.
            </p>
            <p>
              Author of papers presented at <strong>IEEE ICONAT 2026</strong> and <strong>SGCNSP 2025</strong>, alongside a Top 10 Global ranking in the <strong>WiDS Datathon 2025</strong>.
            </p>
          </div>

          {/* Compact Row of 3 Technical Focus Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mb-8">
            {/* Highlight 1 */}
            <div className="bg-white border border-[#191713]/20 rounded p-3 print-shadow-sm flex items-center gap-2.5">
              <span className="w-8 h-8 rounded bg-[#191713] text-[#F5F2E8] flex items-center justify-center flex-shrink-0">
                <BrainCircuit className="w-4 h-4" strokeWidth={2} />
              </span>
              <span className="font-grotesk font-bold text-xs text-[#191713] leading-snug">
                Applied AI &amp; Research
              </span>
            </div>

            {/* Highlight 2 */}
            <div className="bg-white border border-[#191713]/20 rounded p-3 print-shadow-sm flex items-center gap-2.5">
              <span className="w-8 h-8 rounded bg-[#191713] text-[#F5F2E8] flex items-center justify-center flex-shrink-0">
                <Cpu className="w-4 h-4" strokeWidth={2} />
              </span>
              <span className="font-grotesk font-bold text-xs text-[#191713] leading-snug">
                Embedded Systems &amp; IoT
              </span>
            </div>

            {/* Highlight 3 */}
            <div className="bg-white border border-[#191713]/20 rounded p-3 print-shadow-sm flex items-center gap-2.5">
              <span className="w-8 h-8 rounded bg-[#191713] text-[#F5F2E8] flex items-center justify-center flex-shrink-0">
                <Workflow className="w-4 h-4" strokeWidth={2} />
              </span>
              <span className="font-grotesk font-bold text-xs text-[#191713] leading-snug">
                Software &amp; Agentic Systems
              </span>
            </div>
          </div>

          {/* Location and Availability: Strictly Aligned in ONE Horizontal Row on Desktop */}
          <div className="w-full flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Location Pill */}
            <div className="inline-flex items-center gap-2 bg-white text-[#191713] border-1.5 border-[#191713]/25 px-3.5 py-1.5 rounded-full print-shadow text-xs font-mono font-medium whitespace-nowrap shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-[#E5484D] shrink-0" strokeWidth={2.2} />
              <span>Belagavi, Karnataka, India &middot; GMT+5:30</span>
            </div>

            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 bg-[#30A46C] text-white border-1.5 border-[#191713]/25 px-3.5 py-1.5 rounded-full print-shadow text-xs font-mono font-medium whitespace-nowrap shadow-xs">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse shrink-0" />
              <span>Open to software roles &amp; research</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
