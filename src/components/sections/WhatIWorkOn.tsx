'use client';

import React from 'react';
import { AnimatedHeading, AnimatedUnderlinePath } from '@/components/shared/Motion';
import Link from 'next/link';
import { BrainCircuit, Workflow, CodeXml, Cpu } from 'lucide-react';

interface CapabilityCard {
  id: string;
  specId: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  technologies: string[];
  rotate: string;
}

const capabilities: CapabilityCard[] = [
  {
    id: 'agentic-systems',
    specId: '01',
    title: 'Agentic Systems & Automation',
    icon: <Workflow className="w-[18px] h-[18px]" strokeWidth={2} />,
    description:
      'Multi-agent workflows, LLM integration, RAG pipelines and automated task execution with human-in-the-loop verification.',
    technologies: ['langgraph', 'fastapi', 'python', 'chromadb', 'claude api'],
    rotate: 'rotate(-2deg)',
  },
  {
    id: 'software-engineering',
    specId: '02',
    title: 'Software Engineering',
    icon: <CodeXml className="w-[18px] h-[18px]" strokeWidth={2} />,
    description:
      'Building end-to-end applications, backend services and REST APIs, with a focus on system integration and maintainable software.',
    technologies: ['react', 'python', 'java', 'sql', 'docker', 'rest apis'],
    rotate: 'rotate(1deg)',
  },
  {
    id: 'ai-ml',
    specId: '03',
    title: 'AI & Machine Learning',
    icon: <BrainCircuit className="w-[18px] h-[18px]" strokeWidth={2} />,
    description:
      'Applied machine learning and deep learning across computer vision, predictive modelling and data-driven applications.',
    technologies: ['python', 'pytorch', 'tensorflow', 'scikit-learn', 'xgboost'],
    rotate: 'rotate(-1.5deg)',
  },
  {
    id: 'iot-edge',
    specId: '04',
    title: 'IoT & Edge Computing',
    icon: <Cpu className="w-[18px] h-[18px]" strokeWidth={2} />,
    description:
      'Embedded systems, sensor integration, wireless data acquisition and real-time processing across connected devices.',
    technologies: ['esp32', 'usrp b210', 'freertos', 'mqtt', 'edge ai'],
    rotate: 'rotate(1.5deg)',
  },
];

export const WhatIWorkOn: React.FC = () => {
  return (
    <section id="capabilities" className="pt-14 pb-20 px-4 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-10 text-left">
        <p className="font-mono text-sm text-[#4A463D] lowercase tracking-tight mb-2">
          spec-sheet
        </p>
        <div className="w-fit">
          <AnimatedHeading>
            <h2 className="font-grotesk text-[2rem] md:text-[2.75rem] font-bold leading-[1.05] tracking-[-0.02em] text-[#191713]">
              What I work on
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

      {/* 4 Cards Grid with Exact Reference Proportions & Binder Holes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {capabilities.map((item) => (
          <article
            key={item.id}
            className="relative h-full bg-white transition-transform duration-200 hover:-translate-y-[3px] flex flex-col justify-between"
            style={{
              transform: item.rotate,
              borderWidth: '1.5px',
              borderStyle: 'solid',
              borderColor: 'rgba(25,23,19,0.18)',
              borderRadius: '8px',
              boxShadow: '0 3px 0 rgba(25,23,19,0.06)',
              padding: '1.25rem 1.25rem 1.25rem 2.5rem',
            }}
          >
            {/* 3 Left-Margin Binder Punch Holes with Inner Inset Shadow */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 top-6 bottom-6 flex flex-col justify-between pointer-events-none select-none"
            >
              <span className="block w-3 h-3 rounded-full bg-[#F5F2E8] shadow-[inset_0_1px_2px_rgba(25,23,19,0.25)]" />
              <span className="block w-3 h-3 rounded-full bg-[#F5F2E8] shadow-[inset_0_1px_2px_rgba(25,23,19,0.25)]" />
              <span className="block w-3 h-3 rounded-full bg-[#F5F2E8] shadow-[inset_0_1px_2px_rgba(25,23,19,0.25)]" />
            </div>

            {/* Top Spec ID */}
            <div>
              <p className="font-mono text-xs text-[#2563EB] lowercase mb-2">
                {item.specId}
              </p>

              {/* Title with Inverted Dark Icon Container */}
              <div className="flex items-start gap-2.5 mb-2.5">
                <span className="inline-flex w-8 h-8 items-center justify-center rounded-md bg-[#191713] text-[#F5F2E8] flex-shrink-0 mt-0.5">
                  {item.icon}
                </span>
                <h3 className="font-grotesk text-lg font-bold text-[#191713] leading-snug">
                  {item.title}
                </h3>
              </div>

              {/* Compact Description */}
              <p className="font-grotesk text-xs sm:text-[13px] text-[#4A463D] leading-relaxed mb-4">
                {item.description}
              </p>
            </div>

            {/* Tech Pills */}
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-dashed border-[#191713]/15">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] bg-[#F5F2E8]/80 text-[#4A463D] px-2.5 py-0.5 rounded-full border border-[#191713]/15 font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Subtle Location & Services Link */}
      <p className="mt-12 text-center font-mono text-xs text-[#4A463D] tracking-wide">
        Belgaum, Karnataka, India &middot; Open to remote opportunities worldwide &middot;{' '}
        <Link
          href="/services"
          className="text-[#2563EB] hover:underline font-medium"
        >
          Services
        </Link>
      </p>
    </section>
  );
};
