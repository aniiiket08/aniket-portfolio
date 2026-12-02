'use client';

import { motion } from 'framer-motion';
import { CodeXml, MessageSquare, Cog } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

interface HeroProps {
  onOpenCvModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCvModal }) => {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-start pt-16 sm:pt-32 md:pt-44 pb-28 px-4 max-w-6xl mx-auto overflow-visible select-none text-center"
    >
      {/* Intro Tag: // hello, world */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="font-mono text-xs sm:text-sm text-[#E5484D] tracking-wider mb-1 font-medium"
      >
        // hello, world
      </motion.p>

      {/* Handwritten script: my name is */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="font-caveat text-3xl sm:text-4xl md:text-5xl text-[#191713] mb-2 font-normal tracking-wide"
      >
        my name is
      </motion.p>

      {/* Central Interactive Name Anchor with SVG Underlap and Precise Arrows */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="relative inline-block px-8 sm:px-12 py-3 lg:my-8"
      >
        {/* Main 2-line Pixelated Headings */}
        <h1
          className="relative z-10 leading-[0.95] text-[#191713] uppercase tracking-tight font-bold select-text"
          style={{
            fontFamily: 'var(--font-silkscreen), monospace',
            fontSize: 'clamp(2.6rem, 8.5vw, 5.4rem)',
          }}
        >
          <span className="block">ANIKET</span>
          <span className="block">PATIL</span>
        </h1>

        {/* Exact Red Hand-Drawn Oval Loop SVG UNDERLAPPING the text (-z-10) */}
        <svg
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none select-none absolute inset-0 w-full h-full -z-10"
          viewBox="0 0 340 150"
          fill="none"
          preserveAspectRatio="none"
        >
          <motion.path
            className="workbench-circle-path"
            d="M22 78 C18 40, 76 20, 158 18 C258 15, 320 34, 318 74 C315 114, 250 132, 158 131 C76 130, 25 110, 24 66 C23 47, 33 36, 74 30"
            stroke="#E5484D"
            strokeWidth="3.6"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.15, delay: 0.18 },
            }}
          />
        </svg>

        {/* Pill 1: Top-Left (Blue applied-ai-engineer) with exact reference SVG arrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:absolute lg:-left-44 lg:top-1 inline-flex mr-2.5 mt-4 lg:mr-0 lg:mt-0 z-20"
        >
          <div className="relative">
            {/* Curved arrow starting outside blue badge right, pointing diagonally down-right at ANIKET */}
            <svg
              aria-hidden="true"
              focusable="false"
              className="pointer-events-none select-none absolute hidden lg:block w-14 h-9 text-[#E5484D]"
              style={{ left: '104%', top: '12%' }}
              viewBox="0 0 56 36"
              fill="none"
            >
              <path
                d="M3 16 C9 3, 16 30, 26 17 C35 5, 42 28, 50 18"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M42 13 L51 18 L44 25"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span
              style={{
                transform: 'rotate(-2deg)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.4rem 0.9rem',
                borderRadius: '9999px',
                borderWidth: '1.5px',
                borderStyle: 'solid',
                fontSize: '0.8rem',
                fontWeight: 600,
                fontFamily: 'var(--font-jetbrains-mono), monospace',
                whiteSpace: 'nowrap',
              }}
              className="print-shadow bg-[#2563EB] text-white border-[#191713]/30"
            >
              <CodeXml className="w-3.5 h-3.5" strokeWidth={2.5} />
              <span>{portfolioData.hero.taglines[0]}</span>
            </span>
          </div>
        </motion.div>

        {/* Pill 2: Right-Center (Green) with exact reference SVG arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.67, ease: [0.22, 1, 0.36, 1] }}
          className="lg:absolute lg:-right-48 lg:top-[44%] inline-flex mr-2.5 mt-4 lg:mr-0 lg:mt-0 z-20"
        >
          <div className="relative lg:-translate-y-1/2">
            {/* Wavy curved arrow starting outside green badge left, pointing left toward ANIKET */}
            <svg
              aria-hidden="true"
              focusable="false"
              className="pointer-events-none select-none absolute hidden lg:block w-16 h-10 text-[#E5484D]"
              style={{ right: '104%', top: '8%' }}
              viewBox="0 0 64 40"
              fill="none"
            >
              <path
                d="M60 17 C49 29, 41 6, 31 19 C22 30, 14 10, 6 22"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M15 24 L5 22 L10 13"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span
              style={{
                transform: 'rotate(1.5deg)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.4rem 0.9rem',
                borderRadius: '9999px',
                borderWidth: '1.5px',
                borderStyle: 'solid',
                fontSize: '0.8rem',
                fontWeight: 600,
                fontFamily: 'var(--font-jetbrains-mono), monospace',
                whiteSpace: 'nowrap',
              }}
              className="print-shadow bg-[#30A46C] text-white border-[#191713]/30"
            >
              <MessageSquare className="w-3.5 h-3.5" strokeWidth={2.5} />
              <span>{portfolioData.hero.taglines[1]}</span>
            </span>
          </div>
        </motion.div>

        {/* Pill 3: Bottom-Left (Yellow embedded-systems-builder) with exact reference SVG arrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.79, ease: [0.22, 1, 0.36, 1] }}
          className="lg:absolute lg:-left-28 lg:-bottom-9 inline-flex mr-2.5 mt-4 lg:mr-0 lg:mt-0 z-20"
        >
          <div className="relative">
            {/* Curved arrow starting above yellow badge right, pointing diagonally up-right toward left side of PATIL */}
            <svg
              aria-hidden="true"
              focusable="false"
              className="pointer-events-none select-none absolute hidden lg:block w-12 h-12 text-[#E5484D]"
              style={{ right: '4%', top: '-3.0rem' }}
              viewBox="0 0 48 48"
              fill="none"
            >
              <path
                d="M12 44 C6 36, 24 32, 16 24 C10 18, 28 14, 35 6"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M27 6 L37 5 L35 15"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span
              style={{
                transform: 'rotate(-1.5deg)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.4rem 0.9rem',
                borderRadius: '9999px',
                borderWidth: '1.5px',
                borderStyle: 'solid',
                fontSize: '0.8rem',
                fontWeight: 600,
                fontFamily: 'var(--font-jetbrains-mono), monospace',
                whiteSpace: 'nowrap',
              }}
              className="print-shadow bg-[#FFD43B] text-[#191713] border-[#191713]/30"
            >
              <Cog className="w-3.5 h-3.5" strokeWidth={2.5} />
              <span>{portfolioData.hero.taglines[2]}</span>
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Hero Headline & Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 sm:mt-16 max-w-xl mx-auto px-4"
      >
        <p className="font-grotesk font-bold text-lg sm:text-2xl text-[#191713] leading-snug">
          {portfolioData.hero.headline}
        </p>
        <p className="font-grotesk text-xs sm:text-sm text-[#4A463D] mt-2.5 leading-relaxed max-w-lg mx-auto">
          {portfolioData.hero.subheadline}
        </p>
      </motion.div>

      {/* Action Buttons: See the work & Say hi */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center gap-4 mt-8"
      >
        <a
          href="#projects"
          className="flex items-center gap-2 bg-[#191713] text-[#F5F2E8] hover:bg-[#333029] border-2 border-[#191713] font-mono text-xs sm:text-sm px-6 py-2.5 rounded-md font-bold transition-all active:scale-95 print-shadow-grey hover:-translate-y-0.5 cursor-pointer"
        >
          <span>See the work</span>
          <span>&rarr;</span>
        </a>
        <a
          href="#contact"
          className="group relative inline-flex items-center justify-center bg-white text-[#191713] border-2 border-[#191713] font-mono text-xs sm:text-sm px-6 py-2.5 rounded-md font-bold transition-all active:scale-95 print-shadow hover:-translate-y-0.5 cursor-pointer"
        >
          <span className="transition-opacity duration-200 group-hover:opacity-0">
            Say hi
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center opacity-0 scale-75 transition-all duration-200 group-hover:opacity-100 group-hover:scale-110 group-hover:rotate-12"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://emojicdn.elk.sh/%F0%9F%91%8B?style=apple"
              alt="👋"
              className="w-5 h-5 object-contain select-none pointer-events-none"
            />
          </span>
        </a>
      </motion.div>

      {/* Scroll Indicator: cd ~/projects ↓ */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 flex flex-col items-center gap-1 font-mono text-xs text-[#4A463D] tracking-wide"
      >
        <span>cd ~/projects</span>
        <span className="animate-bounce">&darr;</span>
      </motion.div>

    </section>
  );
};
