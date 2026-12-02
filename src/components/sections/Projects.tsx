'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GitBranch, ArrowUpRight, Folder, ChevronDown, ChevronUp } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export const Projects: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll
    ? portfolioData.projects
    : portfolioData.projects.slice(0, 3);

  return (
    <section id="projects" className="py-20 px-4 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="mb-14">
        <div className="font-mono text-xs sm:text-sm text-[#4A463D] tracking-wider mb-1">
          ~/projects
        </div>
        <div className="relative inline-block">
          <h2 className="font-grotesk text-3xl sm:text-4xl md:text-5xl font-bold text-[#191713]">
            Featured projects
          </h2>
          <div className="absolute -bottom-2 left-0 right-0 h-1 bg-[#E5484D] rounded-full" />
          <div className="absolute -bottom-3.5 left-2 right-1 h-0.5 bg-[#E5484D] rounded-full opacity-80" />
        </div>
      </div>

      {/* Stacked Project Folder Sheets */}
      <div className="space-y-10">
        {visibleProjects.map((project, index) => {
          const variant = index % 3; // 0: Near-black, 1: Electric blue, 2: Warm yellow
          const isDark = variant === 0;
          const isBlue = variant === 1;

          const bgClass = isDark
            ? 'bg-[#191713] text-[#F5F2E8]'
            : isBlue
            ? 'bg-[#2563EB] text-white'
            : 'bg-[#FFD43B] text-[#191713]';

          const tabClass = isDark
            ? 'bg-[#333029] text-[#F5F2E8] border-[#191713]'
            : isBlue
            ? 'bg-[#1D4ED8] text-white border-[#191713]'
            : 'bg-[#F5C518] text-[#191713] border-[#191713]';

          const descClass = isDark
            ? 'text-[#D7E2DC]'
            : isBlue
            ? 'text-blue-50'
            : 'text-[#191713]/85';

          const pillClass = isDark
            ? 'bg-[#2B2823] border-[#4A463D] text-[#F5F2E8]'
            : isBlue
            ? 'bg-[#1D4ED8] border-blue-300/50 text-white'
            : 'bg-[#F5F2E8] border-[#191713]/30 text-[#191713]';

          const highlightDotClass = isDark
            ? 'text-[#FFD43B]'
            : isBlue
            ? 'text-[#FFD43B]'
            : 'text-[#E5484D]';

          const buttonClass = isDark
            ? 'border-[#F5F2E8] text-[#F5F2E8] hover:bg-[#F5F2E8] hover:text-[#191713]'
            : isBlue
            ? 'border-white text-white hover:bg-white hover:text-[#2563EB]'
            : 'border-[#191713] bg-[#F5F2E8] text-[#191713] hover:bg-[#191713] hover:text-[#F5F2E8]';

          return (
            <div
              key={project.id}
              className="relative group transition-transform duration-300 ease-out hover:-translate-y-1.5"
            >
              {/* Folder Tab on Top Left, seamlessly attached to the folder sheet */}
              <div className="flex relative z-10 -mb-[2px]">
                <div
                  className={`border-t-2 border-l-2 border-r-2 rounded-t-md px-4 py-1.5 font-mono text-xs font-bold tracking-wider uppercase flex items-center gap-2 transition-colors duration-200 ${tabClass}`}
                >
                  <Folder className="w-3.5 h-3.5" strokeWidth={2.2} />
                  <span>PROJECT {project.number}</span>
                </div>
              </div>

              {/* Main Folder Body Sheet */}
              <article
                className={`relative border-2 border-[#191713] p-6 sm:p-9 rounded-md transition-shadow duration-300 ease-out ${
                  isDark ? 'print-shadow-grey' : 'print-shadow'
                } ${bgClass}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Column: Title, Description, Tech, Highlights, GitHub */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <h3 className="font-grotesk text-xl sm:text-2xl md:text-[1.7rem] font-bold leading-snug tracking-tight">
                        {project.title}
                      </h3>

                      <p
                        className={`font-grotesk text-sm sm:text-[15px] mt-3.5 leading-relaxed ${descClass}`}
                      >
                        {project.description}
                      </p>

                      {/* Technology Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-5">
                        {project.tech.map((t, i) => (
                          <span
                            key={i}
                            className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${pillClass}`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Key Project Highlights */}
                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-semibold">
                        {project.highlights.map((h, i) => (
                          <React.Fragment key={i}>
                            {i > 0 && (
                              <span className={highlightDotClass} aria-hidden="true">
                                &middot;
                              </span>
                            )}
                            <span>{h}</span>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    {/* GitHub Source Button */}
                    {project.github && (
                      <div className="mt-6">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-2 font-mono text-xs sm:text-sm px-5 py-2.5 rounded-md border-2 font-bold transition-all active:scale-95 ${buttonClass}`}
                        >
                          <GitBranch className="w-4 h-4" />
                          <span>View on GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Tilted Paper/Photo Frame with Yellow Tape */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="relative w-full max-w-sm bg-white p-2.5 pb-5 border-2 border-[#191713] print-shadow transform rotate-1 group-hover:rotate-0 group-hover:scale-[1.01] transition-transform duration-300 ease-out">
                      {/* Top Yellow Tape */}
                      <div className="tape-top" />
                      <div className="relative w-full h-52 sm:h-56 bg-[#E7E2D4] border border-[#191713] overflow-hidden">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          priority={index === 0}
                          quality={85}
                          className="object-cover object-top"
                          sizes="(max-width: 768px) 100vw, 380px"
                        />
                      </div>
                      <div className="mt-2 text-center font-caveat text-sm text-[#191713]">
                        {project.title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.png
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      {/* Progressive Disclosure: View all projects */}
      {portfolioData.projects.length > 3 && (
        <div className="flex justify-center mt-10">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="group inline-flex items-center gap-2 bg-[#F5F2E8] hover:bg-[#E7E2D4] text-[#191713] border-2 border-[#191713] px-6 py-2.5 rounded-md font-mono text-xs sm:text-sm font-bold print-shadow hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer select-none"
          >
            <span>
              {showAll ? 'Show less' : 'View all projects'}
            </span>
            {showAll ? (
              <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            ) : (
              <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            )}
          </button>
        </div>
      )}
    </section>
  );
};
