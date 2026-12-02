'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { WhatIWorkOn } from '@/components/sections/WhatIWorkOn';
import { HowIWork } from '@/components/sections/HowIWork';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Certifications } from '@/components/sections/Certifications';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';
import { PdfModal } from '@/components/shared/PdfModal';
import { MotionProvider, FadeIn } from '@/components/shared/Motion';
import { CertificationItem } from '@/data/portfolio';

export default function HomePage() {
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <MotionProvider>
      <div className="relative min-h-screen selection:bg-[#FFD43B] selection:text-[#191713]">
      {/* Navigation Header */}
      <Navbar onOpenCvModal={() => setIsCvOpen(true)} />

      {/* Main Sections */}
      <main className="flex flex-col">
        <Hero onOpenCvModal={() => setIsCvOpen(true)} />
        <FadeIn><WhatIWorkOn /></FadeIn>
        <FadeIn><HowIWork /></FadeIn>
        <FadeIn><About /></FadeIn>
        <FadeIn><Experience onSelectCert={(cert) => setSelectedCert(cert)} /></FadeIn>
        <FadeIn><Certifications onSelectCert={(cert) => setSelectedCert(cert)} /></FadeIn>
        <FadeIn><Skills /></FadeIn>
        <FadeIn><Projects /></FadeIn>
        <FadeIn><Contact /></FadeIn>
      </main>

      {/* Global Footer */}
      <FadeIn y={10}><Footer /></FadeIn>

      {/* Resume / CV Modal */}
      <PdfModal
        isOpen={isCvOpen}
        onClose={() => setIsCvOpen(false)}
        title="Aniket Patil — Curriculum Vitae (Resume)"
        pdfUrl="/assets/resume/Resume_Aniket.pdf"
        isResume
      />

      {/* Certification Preview Modal */}
      {selectedCert && (
        <PdfModal
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
          title={`${selectedCert.title} — ${selectedCert.issuer}`}
          pdfUrl={selectedCert.pdf}
          previewImage={selectedCert.previewImage}
        />
      )}
      </div>
    </MotionProvider>
  );
}
