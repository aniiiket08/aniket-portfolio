'use client';

import React from 'react';
import { AnimatedHeading, AnimatedUnderlinePath } from '@/components/shared/Motion';

interface Stage {
  number: string;
  title: string;
  description: string;
}

const stages: Stage[] = [
  {
    number: '01',
    title: 'Understand the Problem',
    description: 'Define the problem, identify requirements and understand constraints before choosing an approach.',
  },
  {
    number: '02',
    title: 'Research & Design',
    description: 'Explore possible approaches, evaluate technologies and plan the system architecture.',
  },
  {
    number: '03',
    title: 'Build & Test',
    description: 'Develop the solution, test its functionality and evaluate results against requirements.',
  },
  {
    number: '04',
    title: 'Deploy & Refine',
    description: 'Deploy the system, monitor its performance and make improvements based on results.',
  },
];

export const HowIWork: React.FC = () => {
  return (
    <section id="workflow" className="py-14 px-4 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-10 text-left">
        <p className="font-mono text-sm text-[#4A463D] lowercase tracking-tight mb-2">
          workflow
        </p>
        <div className="w-fit">
          <AnimatedHeading>
            <h2 className="font-grotesk text-[2rem] md:text-[2.75rem] font-bold leading-[1.05] tracking-[-0.02em] text-[#191713]">
              How I work
            </h2>
          </AnimatedHeading>
          {/* Authentic Underline SVG */}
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
              strokeWidth={2}
            />
          </svg>
        </div>
      </div>

      {/* Yellow Legal Desk Notepad Element with Exact Polygon Edge & Ruled Lines */}
      <div className="relative mx-auto max-w-6xl" style={{ transform: 'rotate(-0.4deg)' }}>
        {/* Irregular polygon torn paper background */}
        <span
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none"
          style={{ filter: 'drop-shadow(5px 7px 3px rgba(25,23,19,0.22))' }}
        >
          <span
            className="absolute inset-0 bg-[#FFD43B]"
            style={{
              clipPath:
                'polygon(1.2% 2.5%, 18% 0.4%, 35% 1.8%, 52% 0.2%, 68% 1.6%, 85% 0.3%, 99% 2.2%, 99.8% 22%, 99% 40%, 100% 58%, 99.2% 76%, 99.9% 96%, 82% 99.6%, 64% 98.4%, 47% 99.9%, 30% 98.2%, 13% 99.7%, 0.5% 97%, 0% 78%, 1.1% 60%, 0.2% 42%, 1% 24%)',
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent 0 calc(2.2rem - 1px), rgba(37,99,235,0.10) calc(2.2rem - 1px) 2.2rem), radial-gradient(70% 50% at 75% 12%, rgba(0,0,0,0.05), transparent 60%), radial-gradient(50% 40% at 20% 90%, rgba(0,0,0,0.06), transparent 65%)',
            }}
          />
        </span>

        {/* Black Pushpin Thumbtack at Top Center */}
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-1/2 z-10 w-5 h-5 rounded-full pointer-events-none"
          style={{
            transform: 'translateX(-50%)',
            background:
              'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.4), transparent 45%), #191713',
            boxShadow: '0 2px 3px rgba(0,0,0,0.45)',
          }}
        />

        {/* Content Container */}
        <div className="relative z-[1] px-6 sm:px-12 md:px-14 py-8 md:py-10">
          {/* Vertical Red Legal Margin Line */}
          <span
            aria-hidden="true"
            className="absolute top-4 bottom-4 pointer-events-none"
            style={{ left: '2.25rem', width: '2px', background: 'rgba(229, 72, 77, 0.55)' }}
          />

          {/* 4 Stages Grid */}
          <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 pl-8 sm:pl-10">
            {stages.map((stage, index) => {
              const isLast = index === stages.length - 1;

              return (
                <div key={stage.number} className="relative">
                  {/* Step Number with Red Drawn Oval Loop SVG */}
                  <div className="relative inline-flex w-12 h-10 items-center justify-center mb-2">
                    <span
                      className="text-[#191713] leading-none select-none"
                      style={{
                        fontFamily: 'var(--font-silkscreen), monospace',
                        fontWeight: 700,
                        fontSize: '1.35rem',
                      }}
                    >
                      {stage.number}
                    </span>

                    {/* Red Drawn Oval Loop around Number */}
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      className="pointer-events-none select-none absolute inset-0 w-full h-full text-[#E5484D]/80"
                      viewBox="0 0 340 150"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <path
                        className="workbench-circle-path"
                        d="M22 78 C18 40, 76 20, 158 18 C258 15, 320 34, 318 74 C315 114, 250 132, 158 131 C76 130, 25 110, 24 66 C23 47, 33 36, 74 30"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Stage Title */}
                  <h3
                    className="text-lg font-bold text-[#191713] mb-1 leading-snug"
                    style={{ transform: 'rotate(-0.3deg)' }}
                  >
                    {stage.title}
                  </h3>

                  {/* Stage Description aligned to ruled line height */}
                  <p className="relative text-xs sm:text-[13px] leading-[1.8] text-[#191713]/85">
                    {stage.description}
                  </p>

                  {/* Dashed Connecting Arrow to Next Stage on Desktop */}
                  {!isLast && (
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      className="pointer-events-none select-none hidden lg:block absolute top-8 -right-6 w-8 h-8 text-[#191713]/50"
                      viewBox="0 0 32 24"
                      fill="none"
                    >
                      <path
                        d="M2 12 C10 12, 18 12, 26 12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="1 4"
                      />
                      <path
                        d="M22 6 L29 12 L22 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
