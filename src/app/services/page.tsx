'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown, Mail, MessageSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MotionProvider,
  FadeIn,
  AnimatedHeading,
  AnimatedUnderlinePath,
} from '@/components/shared/Motion';

interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  bullets: string[];
  technologies: string[];
}

const services: ServiceItem[] = [
  {
    number: 'SERVICE 01',
    title: 'AI Agents & Intelligent Automation',
    summary:
      'Building AI-powered systems that handle multi-step tasks, retrieve information and connect with external tools.',
    bullets: [
      'AI agents and multi-agent workflows',
      'Retrieval-Augmented Generation (RAG)',
      'MCP integrations and tool calling',
      'Workflow automation',
      'AI-powered assistants',
    ],
    technologies: ['Python', 'LangChain', 'LangGraph', 'RAG', 'MCP', 'ChromaDB'],
  },
  {
    number: 'SERVICE 02',
    title: 'AI & Machine Learning Development',
    summary:
      'Developing and evaluating machine learning solutions for classification, prediction and image-based analysis.',
    bullets: [
      'Machine learning model development',
      'Computer vision and image processing',
      'Predictive modelling and classification',
      'Data preprocessing and feature engineering',
      'Model evaluation and optimization',
    ],
    technologies: ['Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'XGBoost'],
  },
  {
    number: 'SERVICE 03',
    title: 'Web Application Development',
    summary:
      'Developing responsive web applications that bring together frontend interfaces, backend logic and databases.',
    bullets: [
      'Full-stack web applications',
      'Interactive dashboards and admin panels',
      'MVPs and working prototypes',
      'Database-driven applications',
      'Frontend and backend integration',
    ],
    technologies: ['React', 'Next.js', 'JavaScript', 'Python', 'FastAPI', 'SQL'],
  },
  {
    number: 'SERVICE 04',
    title: 'Cloud Deployment & DevOps',
    summary:
      'Setting up deployment environments and helping applications move from local development to hosted platforms.',
    bullets: [
      'Application deployment and configuration',
      'Docker containerization',
      'Cloud hosting and setup',
      'Linux environment configuration',
      'Deployment troubleshooting',
    ],
    technologies: ['AWS', 'Google Cloud Platform', 'Docker', 'Linux', 'Git', 'Vercel'],
  },
];

const engagementTypes = [
  { num: '01', label: 'Project-based development' },
  { num: '02', label: 'MVPs and prototypes' },
  { num: '03', label: 'Part-time technical collaboration' },
  { num: '04', label: 'AI and machine learning implementation' },
  { num: '05', label: 'Ongoing development and improvements' },
];

const faqs = [
  {
    num: '01',
    q: 'What kind of projects can you work on?',
    a: 'I work on AI and machine learning applications, intelligent automation, web applications and software involving embedded hardware.',
  },
  {
    num: '02',
    q: 'Do you work with startups and individuals?',
    a: "Yes. I'm open to collaborating with individuals, early-stage startups and teams looking for technical support on a project.",
  },
  {
    num: '03',
    q: 'Can you build an AI-powered application from scratch?',
    a: 'Yes. I can help develop an application from the initial idea and technical planning through implementation and deployment.',
  },
  {
    num: '04',
    q: 'Can you integrate AI into an existing application?',
    a: 'Yes. This can include integrating machine learning models, AI APIs, RAG pipelines or automated workflows into an existing product.',
  },
  {
    num: '05',
    q: 'Do you work on hardware and IoT projects?',
    a: 'Yes. I have experience with ESP32, sensor integration, ECG-based systems, GPS and USRP B210 SDR projects.',
  },
  {
    num: '06',
    q: 'What technologies do you work with?',
    a: 'My primary tools include Python, Java, React, FastAPI, PyTorch, TensorFlow, LangGraph, MongoDB, Firebase, Docker and cloud platforms.',
  },
  {
    num: '07',
    q: 'How do you decide project pricing?',
    a: 'Pricing depends on the scope, complexity, technologies involved and expected timeline. I prefer discussing the requirements before suggesting a reasonable estimate.',
  },
  {
    num: '08',
    q: 'Do you offer ongoing development or maintenance?',
    a: "I'm open to continued collaboration, feature development, improvements and technical support depending on the project.",
  },
  {
    num: '09',
    q: 'Can I approach you with just an idea?',
    a: "Absolutely. You don't need a complete technical specification. We can discuss the problem, explore possible approaches and work out what needs to be built.",
  },
  {
    num: '10',
    q: 'How do I get started?',
    a: 'Send me an email describing your idea or project. We can discuss the requirements, scope and possible next steps.',
  },
];

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <MotionProvider>
      <div className="relative min-h-screen selection:bg-[#FFD43B] selection:text-[#191713] pb-24">
        {/* Top Navigation Back Pill */}
        <header className="pt-8 pb-4 px-4 max-w-5xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-medium bg-white hover:bg-[#FFD43B] text-[#191713] border-[1.5px] border-[#191713]/85 px-4 py-2 rounded-full print-shadow-sm transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to portfolio</span>
          </Link>

          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs font-bold bg-[#191713] hover:bg-[#333029] text-[#F5F2E8] border-[1.5px] border-[#191713] px-4 py-2 rounded-full transition-colors"
          >
            <span>Start a conversation &rarr;</span>
          </Link>
        </header>

        <main className="flex flex-col">
          {/* 1. Page Introduction */}
          <section className="pt-10 pb-14 px-4 max-w-5xl mx-auto w-full">
            <p className="font-mono text-sm text-[#4A463D] lowercase tracking-tight mb-2">
              ~/services
            </p>
            <div className="w-fit max-w-3xl mb-6">
              <AnimatedHeading>
                <h1 className="font-grotesk text-[2.1rem] sm:text-[2.75rem] md:text-[3.1rem] font-bold leading-[1.08] tracking-[-0.02em] text-[#191713]">
                  Engineering solutions from intelligent software to connected systems.
                </h1>
              </AnimatedHeading>
              <svg
                aria-hidden="true"
                focusable="false"
                className="pointer-events-none select-none w-56 sm:w-72 h-3.5 mt-2 text-[#E5484D]/85"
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
            <p className="font-grotesk text-base sm:text-lg text-[#4A463D] max-w-2xl leading-relaxed">
              I build software across AI, machine learning, intelligent automation, web development
              and embedded systems. My work ranges from developing machine learning models and
              AI-powered workflows to building web applications and connecting hardware with
              software.
            </p>
          </section>

          {/* 2. Services Offered (01 - 04) */}
          <FadeIn>
            <section className="py-10 px-4 max-w-5xl mx-auto w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service) => (
                  <article
                    key={service.number}
                    className="relative bg-white border-[1.5px] border-[#191713]/85 rounded-md p-6 sm:p-7 print-shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider bg-[#FFD43B] text-[#191713] border border-[#191713]/40 px-2.5 py-0.5 rounded">
                          {service.number}
                        </span>
                      </div>

                      <h2 className="font-grotesk text-xl sm:text-2xl font-bold text-[#191713] tracking-tight mb-2.5">
                        {service.title}
                      </h2>

                      <p className="font-grotesk text-sm text-[#4A463D] leading-relaxed mb-5">
                        {service.summary}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {service.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 font-grotesk text-sm text-[#191713]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E5484D] shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-dashed border-[#191713]/20">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A463D] block mb-2">
                        Technologies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] bg-[#F5F2E8] text-[#191713] border border-[#191713]/25 px-2 py-0.5 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </FadeIn>

          {/* 3. Types of Engagement (Compact, Visually Restrained) */}
          <FadeIn>
            <section className="py-14 px-4 max-w-5xl mx-auto w-full">
              <div className="bg-white border-[1.5px] border-[#191713]/85 rounded-md p-6 sm:p-8 print-shadow-sm">
                <div className="mb-6">
                  <h2 className="font-grotesk text-2xl sm:text-3xl font-bold text-[#191713] tracking-tight mb-2">
                    Types of Engagement
                  </h2>
                  <p className="font-grotesk text-sm sm:text-base text-[#4A463D]">
                    I&apos;m open to different ways of working together, depending on the project
                    and its requirements.
                  </p>
                </div>

                <ol className="divide-y divide-dashed divide-[#191713]/20">
                  {engagementTypes.map((item) => (
                    <li
                      key={item.num}
                      className="py-3 first:pt-1 last:pb-1 flex items-center gap-4 font-grotesk text-sm sm:text-base text-[#191713]"
                    >
                      <span className="font-mono text-xs font-bold text-[#E5484D] shrink-0">
                        {item.num} —
                      </span>
                      <span className="font-medium">{item.label}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </FadeIn>

          {/* 4. FAQ Section */}
          <FadeIn>
            <section className="py-14 px-4 max-w-5xl mx-auto w-full">
              <div className="mb-10 text-left">
                <p className="font-mono text-sm text-[#4A463D] lowercase tracking-tight mb-2">
                  ~/faq
                </p>
                <div className="w-fit">
                  <AnimatedHeading>
                    <h2 className="font-grotesk text-[2rem] md:text-[2.75rem] font-bold leading-[1.05] tracking-[-0.02em] text-[#191713]">
                      Questions People Ask
                    </h2>
                  </AnimatedHeading>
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

              <div className="bg-white border-[1.5px] border-[#191713]/85 rounded-md print-shadow-sm divide-y divide-dashed divide-[#191713]/20 overflow-hidden">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.num}>
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        aria-expanded={isOpen}
                        className={`w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                          isOpen ? 'bg-[#FFD43B]/15' : 'hover:bg-[#F5F2E8]/60'
                        }`}
                      >
                        <span className="font-grotesk font-medium text-sm sm:text-base text-[#191713]">
                          <span className="font-mono text-xs font-bold text-[#E5484D] mr-2.5">
                            {faq.num}.
                          </span>
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#4A463D] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-4 pt-1 pl-12 font-grotesk text-sm text-[#4A463D] leading-relaxed">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          </FadeIn>

          {/* 5. Closing Contact Section */}
          <FadeIn>
            <section className="py-12 px-4 max-w-5xl mx-auto w-full">
              <div className="relative bg-white border-[1.5px] border-[#191713]/85 rounded-md p-7 sm:p-10 print-shadow-sm text-center">
                <div className="tape-top" />

                <h2 className="font-grotesk text-2xl sm:text-3xl md:text-4xl font-bold text-[#191713] tracking-tight mb-3">
                  Have something in mind?
                </h2>
                <p className="font-grotesk text-sm sm:text-base text-[#4A463D] max-w-xl mx-auto leading-relaxed mb-7">
                  Whether it&apos;s an AI-powered application, a web project or an interesting
                  technical challenge, I&apos;d be happy to hear about it.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 bg-[#191713] hover:bg-[#333029] text-[#F5F2E8] border-2 border-[#191713] font-mono text-xs sm:text-sm px-6 py-2.5 rounded-md font-bold transition-all active:scale-95"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Start a conversation &rarr;</span>
                  </Link>

                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=iamaniketpatil08@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FFD43B] hover:bg-[#FCC419] text-[#191713] border-2 border-[#191713] font-mono text-xs sm:text-sm px-6 py-2.5 rounded-md font-bold transition-all active:scale-95"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Drop an email</span>
                  </a>
                </div>
              </div>
            </section>
          </FadeIn>
        </main>
      </div>
    </MotionProvider>
  );
}
