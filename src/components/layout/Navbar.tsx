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
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);

      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section === 'home' ? 'hero' : section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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
      <div className="md:hidden fixed bottom-3 left-3 right-3 z-50 flex justify-center">
        <div className="flex items-center justify-between w-full max-w-md bg-[#F5F2E8] border-2 border-[#191713] rounded-full px-2 py-1.5 print-shadow text-xs font-mono overflow-x-auto shadow-xl">
          {navItems.slice(0, 5).map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`px-2.5 py-1 rounded-full whitespace-nowrap ${
                activeTab === item.id ? 'bg-[#FFD43B] font-bold' : 'text-[#191713]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={onOpenCvModal}
            className="px-2 py-1 bg-[#191713] text-[#F5F2E8] rounded-full font-bold ml-1 flex-shrink-0"
          >
            cv
          </button>
        </div>
      </div>
    </>
  );
};
