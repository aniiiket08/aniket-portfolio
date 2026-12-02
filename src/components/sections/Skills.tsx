'use client';

import React from 'react';
import { AnimatedHeading, AnimatedUnderlinePath } from '@/components/shared/Motion';
import { Pin } from 'lucide-react';

interface TechItem {
  name: string;
  slug: string;
  customIcon?: React.ReactNode;
}

export const Skills: React.FC = () => {
  // Pinned Core Stack:
  // Python · LangChain · LangGraph · RAG · MCP · XGBoost · Google Cloud Platform · IoT · ChromaDB · FastAPI
  const pinnedCore: TechItem[] = [
    { name: 'python', slug: 'python' },
    { name: 'langchain', slug: 'langchain' },
    {
      name: 'langgraph',
      slug: 'langgraph',
      customIcon: (
        <svg className="w-4 h-4 shrink-0 text-[#191713]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <circle cx="6" cy="6" r="3" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="12" cy="18" r="3" />
          <path d="M8.5 7.5L15.5 7.5M7.5 8.5L10.5 15.5M16.5 8.5L13.5 15.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: 'rag',
      slug: 'rag',
      customIcon: <span className="font-silkscreen text-[9px] font-bold text-[#0084FF] leading-none">RAG</span>,
    },
    {
      name: 'mcp',
      slug: 'mcp',
      customIcon: (
        <svg className="w-4 h-4 shrink-0 text-[#191713]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="7" rx="1.5" />
          <path d="M6.5 10v4h2M17.5 10v4h-2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: 'chromadb',
      slug: 'chromadb',
      customIcon: (
        <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-pink-500 to-yellow-500 inline-block shrink-0" />
      ),
    },
    { name: 'fastapi', slug: 'fastapi' },
    {
      name: 'xgboost',
      slug: 'xgboost',
      customIcon: <span className="font-silkscreen text-[9px] font-bold text-[#288764] leading-none">XGB</span>,
    },
    { name: 'google cloud platform', slug: 'googlecloud' },
    {
      name: 'iot',
      slug: 'iot',
      customIcon: (
        <svg className="w-4 h-4 shrink-0 text-[#E7352C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  // Complete technical sticker arsenal:
  const stickers: TechItem[] = [
    { name: 'python', slug: 'python' },
    { name: 'java', slug: 'openjdk' },
    {
      name: 'sql',
      slug: 'sql',
      customIcon: (
        <svg className="w-3.5 h-3.5 shrink-0 text-[#00618A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      ),
    },
    { name: 'pytorch', slug: 'pytorch' },
    { name: 'tensorflow', slug: 'tensorflow' },
    { name: 'scikit-learn', slug: 'scikitlearn' },
    {
      name: 'xgboost',
      slug: 'xgboost',
      customIcon: <span className="font-silkscreen text-[8.5px] font-bold text-[#288764] leading-none">XGB</span>,
    },
    { name: 'numpy', slug: 'numpy' },
    { name: 'pandas', slug: 'pandas' },
    { name: 'opencv', slug: 'opencv' },
    { name: 'hugging face', slug: 'huggingface' },
    { name: 'langchain', slug: 'langchain' },
    {
      name: 'langgraph',
      slug: 'langgraph',
      customIcon: (
        <svg className="w-3.5 h-3.5 shrink-0 text-[#191713]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <circle cx="6" cy="6" r="3" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="12" cy="18" r="3" />
          <path d="M8.5 7.5L15.5 7.5M7.5 8.5L10.5 15.5M16.5 8.5L13.5 15.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: 'mcp',
      slug: 'mcp',
      customIcon: (
        <svg className="w-3.5 h-3.5 shrink-0 text-[#191713]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="7" rx="1.5" />
          <path d="M6.5 10v4h2M17.5 10v4h-2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: 'rag',
      slug: 'rag',
      customIcon: <span className="font-silkscreen text-[8.5px] font-bold text-[#0084FF] leading-none">RAG</span>,
    },
    {
      name: 'chromadb',
      slug: 'chromadb',
      customIcon: (
        <span className="w-3 h-3 rounded-full bg-gradient-to-tr from-pink-500 to-yellow-500 inline-block shrink-0" />
      ),
    },
    {
      name: 'vcell simulation',
      slug: 'vcell',
      customIcon: (
        <svg className="w-3.5 h-3.5 shrink-0 text-[#7C3AED]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a9 9 0 0 0 0 18M12 7a5 5 0 0 0 0 10" />
        </svg>
      ),
    },
    {
      name: 'cytoscape.js',
      slug: 'cytoscape',
      customIcon: (
        <svg className="w-3.5 h-3.5 shrink-0 text-[#0074D9]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <circle cx="5" cy="5" r="2.5" />
          <circle cx="19" cy="8" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M7 6l10 1.5M6 7l5 9M18 9.5l-5 7" />
        </svg>
      ),
    },
    { name: 'esp32', slug: 'esp32' },
    {
      name: 'usrp b210 (sdr)',
      slug: 'usrp',
      customIcon: (
        <svg className="w-3.5 h-3.5 shrink-0 text-[#0284C7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M4 10a8 8 0 0 1 16 0M7 13a4 4 0 0 1 8 0M12 16v2" strokeLinecap="round" />
        </svg>
      ),
    },
    { name: 'fastapi', slug: 'fastapi' },
    { name: 'flask', slug: 'flask' },
    { name: 'react', slug: 'react' },
    { name: 'mongodb', slug: 'mongodb' },
    { name: 'firebase', slug: 'firebase' },
    { name: 'postgresql', slug: 'postgresql' },
    { name: 'docker', slug: 'docker' },
    { name: 'aws', slug: 'aws' },
    { name: 'google cloud platform', slug: 'googlecloud' },
    { name: 'git/github', slug: 'github' },
    { name: 'linux', slug: 'linux' },
    {
      name: 'rest apis',
      slug: 'rest',
      customIcon: <span className="font-silkscreen text-[8px] font-bold text-[#2563EB] leading-none">&lt;/&gt;</span>,
    },
    {
      name: 'iot',
      slug: 'iot',
      customIcon: (
        <svg className="w-3.5 h-3.5 shrink-0 text-[#E7352C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: 'edge computing',
      slug: 'edge',
      customIcon: (
        <svg className="w-3.5 h-3.5 shrink-0 text-[#0F766E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
        </svg>
      ),
    },
  ];

  const renderIcon = (item: TechItem) => {
    if (item.customIcon) return item.customIcon;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`/assets/tech-icons/${item.slug}.svg`}
        alt={item.name}
        className="w-4 h-4 object-contain shrink-0"
        onError={(e) => {
          (e.currentTarget as HTMLElement).style.display = 'none';
        }}
      />
    );
  };

  // Subtle organic tilt rotations matching Whilmar's design
  const itemRotations = ['-1.6deg', '0.8deg', '-0.5deg', '1.2deg', '-1deg', '0.6deg', '-1.2deg', '0.9deg'];

  return (
    <section id="skills" className="py-24 px-4 max-w-5xl mx-auto select-none">
      {/* 1. Section Header matching Whilmar Bitoco reference */}
      <div className="mb-14 text-left">
        <p className="font-mono text-xs sm:text-sm text-[#4A463D] lowercase tracking-tight mb-2">
          ~/skills
        </p>
        <div className="w-fit">
          <AnimatedHeading>
            <h2 className="font-grotesk text-[2.2rem] md:text-[2.85rem] font-bold leading-[1.05] tracking-[-0.02em] text-[#191713]">
              Skills and technologies
            </h2>
          </AnimatedHeading>
          {/* Authentic Hand-Drawn Red Double Underline */}
          <div className="relative mt-1">
            <svg
              aria-hidden="true"
              focusable="false"
              className="pointer-events-none select-none w-full h-3.5 text-[#E5484D]/90"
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
      </div>

      {/* 2. Pinned Yellow Notepad Note: Authentic Ripped Paper from Whilmar's exact code */}
      <div className="relative mb-14 max-w-3xl mx-auto" style={{ transform: 'rotate(-0.4deg)' }}>
        {/* Drop shadow wrapper around ripped polygon */}
        <span
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ filter: 'drop-shadow(4px 6px 3px rgba(25,23,19,0.22))' }}
        >
          {/* Authentic Ripped Paper polygon mask with subtle notebook ruled lines & radial shadows */}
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

        {/* Realistic Round Pushpin at Top Center */}
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-1/2 z-10 w-5 h-5 rounded-full pointer-events-none"
          style={{
            transform: 'translateX(-50%)',
            background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.4), transparent 45%), #191713',
            boxShadow: '0 2px 3px rgba(0,0,0,0.45)',
          }}
        />

        {/* Content Inside Ripped Note */}
        <div className="relative z-[1] px-8 py-7 sm:px-10 sm:py-8 text-left">
          {/* Note Label with drawing pin icon */}
          <p
            className="text-xs lowercase text-[#191713] mb-3 font-mono flex items-center gap-1.5"
            style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
          >
            <Pin className="w-3 h-3 inline -mt-0.5" strokeWidth={2.2} />
            <span>pinned core stack</span>
          </p>

          {/* Underlined Core Technologies with authentic Caveat handwriting & dashed rules */}
          <ul className="flex flex-wrap gap-x-6 gap-y-3.5">
            {pinnedCore.map((item, index) => (
              <li
                key={index}
                style={{ transform: `rotate(${itemRotations[index % itemRotations.length]})` }}
              >
                <span
                  title={item.name}
                  className="inline-flex items-center gap-2 py-1 border-b-2 border-dashed border-[#191713]/40 cursor-default"
                  style={{
                    fontFamily: 'var(--font-caveat), cursive',
                    fontSize: '1.25rem',
                    lineHeight: '1.2',
                    color: '#191713',
                  }}
                >
                  {renderIcon(item)}
                  <span>{item.name}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. Technology Sticker Cloud matching Whilmar's portfolio layout */}
      <div className="flex flex-wrap gap-2.5 sm:gap-3.5 justify-center items-center max-w-4xl mx-auto">
        {stickers.map((item, index) => (
          <div
            key={index}
            className="select-none bg-white px-3.5 py-1.5 rounded-full font-mono text-xs sm:text-sm font-medium text-[#191713] flex items-center gap-2 border border-[#E5E0D5] hover:-translate-y-0.5 hover:shadow-md transition-all duration-150"
            style={{
              boxShadow: '0 3px 8px -1px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04)',
            }}
          >
            <div className="shrink-0 flex items-center justify-center">
              {renderIcon(item)}
            </div>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
