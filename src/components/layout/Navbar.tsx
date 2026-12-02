'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { portfolioData } from '@/data/portfolio';

interface NavbarProps {
  onOpenCvModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCvModal }) => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const updateOnScroll = () => {
      rafId = null;
      const scrollPosition = window.scrollY;
      const nextScrolled = scrollPosition > 50;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section === 'home' ? 'hero' : section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveTab((prev) => (prev === section ? prev : section));
            break;
          }
        }
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const navItems = [
    { id: 'home', label: '~/home', href: '#hero' },
    { id: 'about', label: 'whoami', href: '#about' },
    { id: 'experience', label: '~/experience', href: '#experience' },
    { id: 'skills', label: '~/skills', href: '#skills' },
    { id: 'projects', label: '~/projects', href: '#projects' },
    { id: 'contact', label: 'say-hi', href: '#contact' },
  ];

  return (
    <>
      {/* Desktop Floating Pill Navbar */}
      <header className="hidden md:flex fixed top-5 left-0 right-0 z-50 justify-center px-4 transition-all duration-300">
        <nav className="flex items-center bg-[#F5F2E8] border-2 border-[#191713] rounded-full overflow-hidden print-shadow text-xs sm:text-sm font-mono backdrop-blur-md bg-opacity-95 max-w-full">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 transition-colors duration-150 border-r border-[#191713] last:border-r-0 font-medium ${
                  isActive
                    ? 'bg-[#FFD43B] text-[#191713] font-bold'
                    : 'text-[#191713] hover:bg-[#E7E2D4]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            onClick={onOpenCvModal}
            className="px-3 py-1.5 flex items-center gap-1.5 text-[#191713] hover:bg-[#E7E2D4] transition-colors border-l border-[#191713] font-medium cursor-pointer"
            title="View Resume / CV"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>View cv</span>
          </button>
        </nav>
      </header>

      {/* Mobile Sticky Bottom Dock */}
      <div className="md:hidden fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 right-3 z-50 flex justify-center">
        <div className="flex items-center gap-1 w-full max-w-md bg-[#F5F2E8]/95 backdrop-blur-md border-2 border-[#191713] rounded-full px-2 py-1.5 print-shadow text-xs font-mono overflow-x-auto no-scrollbar shadow-xl">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveTab(item.id)}
              className={`px-2.5 py-1.5 min-h-[34px] flex items-center rounded-full whitespace-nowrap transition-colors ${
                activeTab === item.id ? 'bg-[#FFD43B] font-bold text-[#191713]' : 'text-[#191713]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenCvModal}
            className="px-3 py-1.5 min-h-[34px] flex items-center bg-[#191713] text-[#F5F2E8] rounded-full font-bold ml-auto shrink-0 cursor-pointer"
          >
            cv
          </button>
        </div>
      </div>
    </>
  );
};
