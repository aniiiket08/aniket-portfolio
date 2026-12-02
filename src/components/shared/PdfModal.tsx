'use client';

import React, { useEffect } from 'react';
import { X, FileText, Download, Loader2, RotateCcw, ExternalLink } from 'lucide-react';

interface PdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  pdfUrl?: string;
  previewImage?: string;
  isResume?: boolean;
}

export const PdfModal: React.FC<PdfModalProps> = ({
  isOpen,
  onClose,
  title,
  pdfUrl,
  previewImage,
  isResume = false,
}) => {
  const [imageError, setImageError] = React.useState(false);
  const [pdfError, setPdfError] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);
  const [retryCount, setRetryCount] = React.useState(0);

  // Reset state on open or document change
  useEffect(() => {
    if (isOpen) {
      setImageError(false);
      setPdfError(false);
      setIsLoading(Boolean(previewImage || pdfUrl));
      setRetryCount(0);
    }
  }, [isOpen, previewImage, pdfUrl]);

  // Prevent background scrolling while modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Keyboard Escape listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-2 sm:p-5 transition-opacity animate-in fade-in duration-200"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      {/* Terminal Container — wider & taller for resume, standard for certificates */}
      <div
        className={`relative w-full ${
          isResume ? 'max-w-[940px] h-[92dvh] sm:h-[93vh]' : 'max-w-[860px] max-h-[92dvh] sm:max-h-[89vh]'
        } bg-[#191713] border-2 border-[#191713] rounded-xl sm:rounded-2xl overflow-hidden flex flex-col shadow-2xl`}
        style={{
          boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.45)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header Bar */}
        <div className="bg-[#191713] text-[#F5F2E8] px-3.5 sm:px-4 py-2.5 flex items-center justify-between border-b border-[#333029] select-none shrink-0">
          {/* Left: Window Indicators + Monospace Title */}
          <div className="flex items-center gap-2.5 overflow-hidden pr-3">
            {/* 3 macOS-style window dots */}
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5484D] inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFD43B] inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#30A46C] inline-block" />
            </div>

            {/* Document Title */}
            <span className="font-mono text-[11px] sm:text-xs font-semibold text-[#D7E2DC] truncate tracking-wide">
              {title}
            </span>
          </div>

          {/* Right Controls: Download (resume only) + Close */}
          <div className="flex items-center gap-2 shrink-0">
            {isResume && pdfUrl && (
              <a
                href={pdfUrl}
                download="Resume_Aniket.pdf"
                className="flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold rounded transition-colors shadow-xs select-none"
                title="Download Resume PDF"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download Resume</span>
                <span className="sm:hidden">PDF</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1 font-mono text-[11px] min-h-[32px] px-2.5 py-1 bg-[#2B2925] hover:bg-[#E5484D] text-[#D7E2DC] hover:text-white rounded transition-colors cursor-pointer select-none"
              title="Close (ESC)"
              aria-label="Close modal"
            >
              <X className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">esc</span>
            </button>
          </div>
        </div>

        {/* Document Area */}
        <div
          className={`relative bg-[#F5F2E8] flex-1 flex items-center justify-center overflow-auto box-border ${
            isResume ? 'p-2.5 sm:p-4 min-h-[45dvh]' : 'p-3 sm:p-6 min-h-[40dvh] max-h-[calc(92dvh-88px)] sm:max-h-[calc(89vh-84px)]'
          }`}
        >
          {isLoading && !pdfError && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#F5F2E8]/90 font-mono text-xs text-[#4A463D]">
              <Loader2 className="w-6 h-6 animate-spin text-[#191713]" />
              <span>Loading document...</span>
            </div>
          )}

          {previewImage && !imageError ? (
            <div className="relative w-full h-full flex items-center justify-center p-0 m-0 overflow-auto touch-pinch-zoom">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={`img-${previewImage}-${retryCount}`}
                src={encodeURI(previewImage)}
                alt={title}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                  // If webp fails, try falling back to jpg or iframe
                  if (previewImage.endsWith('.webp')) {
                    const fallbackJpg = previewImage.replace('.webp', '.jpg');
                    const img = new Image();
                    img.onload = () => {
                      const el = document.getElementById('cert-modal-img') as HTMLImageElement;
                      if (el) el.src = encodeURI(fallbackJpg);
                      setIsLoading(false);
                    };
                    img.onerror = () => {
                      setImageError(true);
                      if (!pdfUrl) setIsLoading(false);
                    };
                    img.src = encodeURI(fallbackJpg);
                  } else {
                    setImageError(true);
                    if (!pdfUrl) setIsLoading(false);
                  }
                }}
                id="cert-modal-img"
                className={`max-w-full object-contain block border border-[#191713]/25 bg-white rounded-xs select-none m-auto ${
                  isResume
                    ? 'h-auto max-h-[calc(92dvh-110px)] sm:max-h-[calc(93vh-110px)] shadow-lg'
                    : 'max-h-[calc(92dvh-124px)] sm:max-h-[calc(89vh-124px)] w-auto h-auto shadow-md'
                }`}
                loading="eager"
              />
            </div>
          ) : pdfUrl && !pdfError ? (
            <div
              className={`w-full bg-white border border-[#191713]/25 shadow-md rounded-xs overflow-hidden m-auto ${
                isResume ? 'h-full' : 'h-[calc(92dvh-124px)] sm:h-[calc(89vh-124px)]'
              }`}
            >
              <iframe
                key={`pdf-${pdfUrl}-${retryCount}`}
                src={`${encodeURI(pdfUrl)}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                className="w-full h-full block border-0"
                title={title}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                  setIsLoading(false);
                  setPdfError(true);
                }}
              />
            </div>
          ) : (
            <div className="py-16 font-mono text-xs text-[#4A463D] flex flex-col items-center gap-3 text-center px-4">
              <FileText className="w-6 h-6 text-[#4A463D]/60" />
              <span>Unable to render document preview.</span>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => {
                    setImageError(false);
                    setPdfError(false);
                    setIsLoading(true);
                    setRetryCount((c) => c + 1);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F2] hover:bg-[#E7E2D4] text-[#191713] border border-[#191713] rounded font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry</span>
                </button>
                {pdfUrl && (
                  <a
                    href={encodeURI(pdfUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open PDF directly</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Terminal Footer Bar */}
        <div className="bg-[#191713] px-3.5 sm:px-4 py-2 flex items-center justify-between border-t border-[#333029] select-none shrink-0 font-mono text-[10px] sm:text-[11px] text-[#A1A1AA]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#30A46C] inline-block animate-pulse" />
            <span className="tracking-wider uppercase text-[#D7E2DC] font-semibold">
              {isResume ? 'RESUME DOCUMENT VIEWER' : 'CERTIFICATE PREVIEW'}
            </span>
          </div>

          {isResume && pdfUrl && (
            <a
              href={pdfUrl}
              download="Resume_Aniket.pdf"
              className="text-[#2563EB] hover:text-white font-semibold flex items-center gap-1 transition-colors"
            >
              <Download className="w-3 h-3" />
              <span>download .pdf</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
