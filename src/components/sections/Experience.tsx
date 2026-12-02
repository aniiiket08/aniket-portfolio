'use client';

import React, { useState } from 'react';
import { AnimatedHeading, AnimatedUnderlinePath } from '@/components/shared/Motion';
import { Calendar, Terminal, Award, ChevronDown, ChevronUp, FileText, ArrowUpRight } from 'lucide-react';
import { CertificationItem } from '@/data/portfolio';

interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  description: string;
  highlights?: string[];
  publication?: string;
  certificate?: CertificationItem;
  rotate: string;
  isHead?: boolean;
}

interface ExperienceGroup {
  groupNumber: string;
  title: string;
  items: ExperienceEntry[];
}

const experienceGroups: ExperienceGroup[] = [
  {
    groupNumber: '01',
    title: 'Professional Experience',
    items: [
      {
        id: 'cmu-ml',
        period: 'oct 2026 – present',
        role: 'Machine Learning Researcher',
        organization: 'Carnegie Mellon University (CMU ML Research Collective)',
        description:
          'Part of the CMU ML Research Collective, working on LLM reasoning, multi-agent systems and efficient ML through literature reviews, experimentation and model evaluation, with the aim of contributing to research for leading ML conferences.',
        highlights: [
          'LLM reasoning, chain-of-thought verification and multi-agent systems',
          'Literature benchmarking and empirical evaluation of model behavior',
          'Efficient ML experimentation aimed at conference-level research',
        ],
        rotate: 'rotate(-0.8deg)',
        isHead: true,
      },
      {
        id: 'iiit-dharwad',
        period: 'mar – dec 2026',
        role: 'AI/ML Intern',
        organization: 'Indian Institute of Information Technology (IIIT Dharwad)',
        description:
          'Developed a non-contact rPPG pipeline that estimates pulse rate from face and palm video during chanting. Trained a PyTorch CNN-LSTM on UBFC and benchmarked it against a POS baseline, reaching 0.35-0.53 BPM MAE on held-out participants.',
        highlights: [
          'CNN-LSTM waveform model trained on UBFC with contact PPG',
          'MediaPipe ROI tracking with a window quality gate to screen unreliable segments',
          'Condition-wise pulse-rate comparison across chanting and silence',
        ],
        rotate: 'rotate(0.6deg)',
      },
    ],
  },
  {
    groupNumber: '02',
    title: 'Research Experience',
    items: [
      {
        id: 'wifi-floor-localization',
        period: 'jan – may 2026',
        role: '3D Wi-Fi Based Floor Localization System',
        organization: 'IEEE International Conference on Advancement in Technology',
        description:
          'Developed a 3D indoor floor localization system using Wi-Fi RSSI fingerprinting, USRP B210 SDR-based data acquisition and a 1D CNN model. Achieved 93.34% validation accuracy in a multi-floor indoor environment.',
        highlights: [
          'Achieved 93.34% validation accuracy.',
          'Performed Wi-Fi RSSI data acquisition using USRP B210 SDR.',
          'Combined SDR-based data acquisition with CNN-based floor classification.',
          'Published at IEEE ICONAT 2026.',
        ],
        publication: 'Published at IEEE ICONAT 2026',
        certificate: {
          id: 'cert-iconat-2026',
          title: 'IEEE ICONAT 2026 — Presentation Certificate',
          issuer: 'IEEE',
          date: '2026',
          category: 'Research Presentation',
          pdf: '/assets/certificates/ICONAT 2026 Presentation Certificate.pdf',
          previewImage: '/assets/certificates/previews/ICONAT 2026 Presentation Certificate.webp',
        },
        rotate: 'rotate(-0.7deg)',
      },
      {
        id: 'prostate-cancer-histopathology',
        period: 'sep 2025 – jan 2026',
        role: 'Prostate Cancer Detection from Histopathology Images',
        organization: 'Singapore Global Conference on Networking, Signal Processing and Communications',
        description:
          'Developed a prostate cancer detection pipeline using the SICAPv2 histopathology dataset, MobileNetV3 for feature extraction and XGBoost for classification. Achieved 84.37% multi-class accuracy and a 0.9243 ROC-AUC score.',
        highlights: [
          'Achieved 84.37% multi-class accuracy and 0.9243 ROC-AUC on SICAPv2.',
          'Used MobileNetV3 feature extraction with XGBoost classification.',
          'Applied Grad-CAM to generate saliency heatmaps for model interpretability.',
          'Presented the research at SGCNSP 2025 in Singapore.',
        ],
        publication: 'Presented at SGCNSP 2025 (Singapore)',
        certificate: {
          id: 'cert-sgcnsp-2025',
          title: 'SGCNSP 2025 — Presentation Certificate',
          issuer: 'SGCNSP 2025 Singapore',
          date: '2025',
          category: 'Research Presentation',
          pdf: '/assets/certificates/SGCNSP 2025 Presentation Certificate.pdf',
          previewImage: '/assets/certificates/previews/SGCNSP 2025 Presentation Certificate.webp',
        },
        rotate: 'rotate(0.8deg)',
      },
    ],
  },
  {
    groupNumber: '03',
    title: 'Leadership & Activities',
    items: [
      {
        id: 'arc-stack-treasurer',
        period: '2024 – present',
        role: 'Treasurer & HR and Literary Club Core',
        organization: 'ARC Stack Tech Club · KLE Technological University',
        description:
          'Managed club budgets of ₹4,00,000 across department clusters, handling fund allocation and resource planning for technical events and student engagement initiatives. Served as Organizing Head for HR and Esports events involving 400+ students.',
        highlights: [
          'Managed ₹4,00,000 in club budgets, overseeing fund allocation and resource planning',
          'Led the organization of HR and Esports events with 400+ student participants',
          'Contributed to technical events and student engagement initiatives across department clusters',
        ],
        rotate: 'rotate(-0.9deg)',
      },
      {
        id: 'ncc-sergeant',
        period: '2018 – 2020',
        role: 'NCC Sergeant & Contingent Leader – Belagavi Division',
        organization: 'National Cadet Corps · Karnataka & Goa Directorate',
        description:
          'Represented the Karnataka & Goa Directorate at the All India Thal Sainik Camp (TSC), New Delhi. Secured a Top 10 All India rank in .22 Cal Rifle Shooting, participated in IDSSC and qualified for the national-level AIGVMSC selection stages.',
        highlights: [
          'Served as Sergeant and Contingent Leader for Belagavi Division',
          'Represented Karnataka & Goa Directorate at the All India Thal Sainik Camp, New Delhi',
          'Secured a Top 10 All India rank in .22 Cal Rifle Shooting',
          'Participated in IDSSC and qualified for national-level AIGVMSC selection stages',
        ],
        rotate: 'rotate(0.7deg)',
      },
    ],
  },
];

interface ExperienceProps {
  onSelectCert?: (cert: CertificationItem) => void;
}

export const Experience: React.FC<ExperienceProps> = ({ onSelectCert }) => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-24 px-4 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="mb-14 text-left">
        <p className="font-mono text-sm text-[#4A463D] lowercase tracking-tight mb-2">
          git log --career
        </p>
        <div className="w-fit">
          <AnimatedHeading>
            <h2 className="font-grotesk text-[2.2rem] md:text-[3rem] font-bold leading-[1.05] tracking-[-0.02em] text-[#191713]">
              Experience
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

      {/* 3 Distinct Groups with Continuous Connecting Timeline Line */}
      <div className="space-y-20">
        {experienceGroups.map((group) => (
          <div key={group.groupNumber} className="relative">
            {/* Clean Section Heading & Subtle Divider */}
            <div className="flex items-center gap-3 mb-10 border-b border-[#191713]/15 pb-3">
              <span className="font-silkscreen font-bold text-base text-[#E5484D]">
                {group.groupNumber}
              </span>
              <h3 className="font-grotesk font-bold text-xl md:text-2xl text-[#191713] tracking-tight">
                {group.title}
              </h3>
            </div>

            {/* Timeline Container for this group */}
            <div className="relative pl-10 sm:pl-12 max-w-3xl mx-auto">
              {/* Continuous subtle grey dashed vertical line extending exactly from first pin to last pin */}
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-4 bottom-4 border-l-[1.5px] border-dashed border-[#191713]/25 pointer-events-none"
              />

              <ol className="space-y-12 md:space-y-14">
                {group.items.map((item) => {
                  const isExpanded = !!expandedItems[item.id];
                  const hasExtra = (item.highlights && item.highlights.length > 0) || item.publication;

                  return (
                    <li key={item.id} className="relative group">
                      {/* Small Elegant Metallic Pushpin Marker (15px) perfectly centered on the line (x: 8px) */}
                      <div
                        aria-hidden="true"
                        className="absolute -left-[39px] sm:-left-[47px] top-6 flex items-center justify-center z-10"
                      >
                        <div
                          className="w-[15px] h-[15px] rounded-full border border-[#191713]/60 transition-transform duration-200 group-hover:scale-110 shadow-sm"
                          style={{
                            background: item.isHead
                              ? 'radial-gradient(circle at 35% 30%, #52D094, #2A9D68)'
                              : 'radial-gradient(circle at 35% 30%, #E8E5DD, #A39E93)',
                            boxShadow: item.isHead
                              ? '0 1px 3px rgba(48,164,108,0.4), inset 0 1px 1px rgba(255,255,255,0.6)'
                              : '0 1px 2px rgba(25,23,19,0.25), inset 0 1px 1px rgba(255,255,255,0.7)',
                          }}
                        />
                      </div>

                      {/* Paper-like Card Container with Handcrafted Metal Paper Clip */}
                      <div
                        className="relative transition-transform duration-200 hover:-translate-y-0.5"
                        style={{ transform: item.rotate }}
                      >
                        {/* HEAD -> main Sticker Badge overlapping top-left of card */}
                        {item.isHead && (
                          <span
                            className="absolute -top-3 left-10 z-20 inline-block bg-[#FFD43B] text-[#191713] text-[11px] font-bold px-2.5 py-0.5 print-shadow-sm select-none"
                            style={{
                              fontFamily: 'var(--font-jetbrains-mono), monospace',
                              borderWidth: '1.2px',
                              borderStyle: 'solid',
                              borderColor: 'rgba(25,23,19,0.35)',
                              borderRadius: '3px',
                              transform: 'rotate(-1deg)',
                            }}
                          >
                            HEAD &rarr; main
                          </span>
                        )}
                        {/* Realistic Metal Paper Clip SVG attached independently to top-left */}
                        <svg
                          aria-hidden="true"
                          focusable="false"
                          className="pointer-events-none select-none absolute -top-3.5 left-3 w-4 h-9 text-[#4A463D]/80 z-20 drop-shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5"
                          viewBox="0 0 20 44"
                          fill="none"
                        >
                          <path
                            d="M14 12 C14 6, 6 6, 6 13 L6 34 C6 40, 14 40, 14 33 L14 15 C14 24, 12 27, 8 30"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>

                        {/* Card Body */}
                        <article
                          className="bg-white text-left transition-all duration-200 cursor-pointer print-shadow-sm hover:shadow-md"
                          onClick={() => toggleExpand(item.id)}
                          style={{
                            borderWidth: '1.5px',
                            borderStyle: 'solid',
                            borderColor: 'rgba(25,23,19,0.2)',
                            borderRadius: '6px',
                          }}
                        >
                          <div className="p-5 sm:p-6 md:p-7 pl-6 sm:pl-8">
                            {/* Header Row: Role + Date */}
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4 mb-1.5">
                              <h4 className="font-grotesk text-lg md:text-xl font-bold text-[#191713] tracking-tight leading-snug">
                                {item.role}
                              </h4>

                              <p
                                className="flex items-center gap-1.5 text-xs text-[#E5484D] font-bold lowercase shrink-0"
                                style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
                              >
                                <Calendar className="w-3.5 h-3.5" strokeWidth={2.5} />
                                <span>{item.period}</span>
                              </p>
                            </div>

                            {/* Organization with Terminal Prompt Icon */}
                            <p
                              className="flex items-center gap-1.5 text-xs text-[#4A463D] font-medium"
                              style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
                            >
                              <Terminal className="w-3.5 h-3.5 text-[#2563EB] shrink-0" strokeWidth={2.5} />
                              <span>{item.organization}</span>
                            </p>

                            {/* Description */}
                            <p className="mt-3 text-xs sm:text-sm text-[#4A463D] leading-relaxed">
                              {item.description}
                            </p>

                            {/* Publication Tag & Certificate Action */}
                            {(item.publication || item.certificate) && (
                              <div className="mt-3 flex flex-wrap items-center gap-2">
                                {item.publication && (
                                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F5F2E8] border border-[#2563EB]/30 text-[#2563EB] text-[11px] font-mono font-semibold">
                                    <Award className="w-3 h-3" strokeWidth={2} />
                                    <span>{item.publication}</span>
                                  </div>
                                )}

                                {item.certificate && onSelectCert && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onSelectCert(item.certificate!);
                                    }}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white hover:bg-[#F5F2E8] border border-[#191713]/30 hover:border-[#2563EB] text-[#191713] hover:text-[#2563EB] text-[11px] font-mono font-semibold transition-all hover:-translate-y-0.5 cursor-pointer shadow-xs select-none"
                                    title={`View ${item.certificate.title}`}
                                  >
                                    <FileText className="w-3 h-3 text-[#2563EB]" strokeWidth={2} />
                                    <span>View certificate</span>
                                    <ArrowUpRight className="w-3 h-3 text-[#2563EB]" strokeWidth={2.5} />
                                  </button>
                                )}
                              </div>
                            )}

                            {/* Expandable Key Contributions */}
                            {hasExtra && item.highlights && (
                              <div className="mt-3.5 pt-2.5 border-t border-dashed border-[#191713]/15">
                                {isExpanded && (
                                  <ul className="mb-2.5 space-y-1 text-xs text-[#4A463D] font-grotesk">
                                    {item.highlights.map((hl, i) => (
                                      <li key={i} className="flex items-start gap-2">
                                        <span className="text-[#30A46C] font-bold mt-0.5">&bull;</span>
                                        <span>{hl}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}

                                <div className="inline-flex items-center gap-1 font-mono text-[11px] text-[#2563EB] hover:text-[#1D4ED8] font-bold transition-colors">
                                  <span>
                                    {isExpanded ? 'collapse details' : 'View key contributions'}
                                  </span>
                                  {isExpanded ? (
                                    <ChevronUp className="w-3 h-3" />
                                  ) : (
                                    <ChevronDown className="w-3 h-3" />
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </article>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
