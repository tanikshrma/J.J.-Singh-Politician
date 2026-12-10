'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface LegalModalContent {
  title: string;
  paragraphs: string[];
  closeLabel: string;
}

export default function LegalModal({
  content,
  onClose,
}: {
  content: LegalModalContent | null;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!content) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [content, onClose]);

  return (
    <AnimatePresence>
      {content && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-[#072E16]/82 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={onClose}
        >
          <div
            className="w-full max-w-xl bg-white border border-[#E4E6E8] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[3px] w-full flex" aria-hidden="true">
              <span className="w-1/3 bg-[#F16A21]" />
              <span className="w-1/3 bg-white" />
              <span className="w-1/3 bg-[#0F8A3B]" />
            </div>

            <div className="px-6 py-4 border-b border-[#E4E6E8] flex items-center justify-between gap-4">
              <h2
                id="legal-modal-title"
                className="font-heading text-xl font-extrabold text-[#161A1D]"
              >
                {content.title}
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={content.closeLabel}
                className="w-10 h-10 inline-flex items-center justify-center text-[#161A1D] hover:bg-[#F9F8F5] rounded-[3px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4 max-h-[65vh] overflow-y-auto text-sm text-[#161A1D] leading-relaxed">
              {content.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="px-6 py-4 border-t border-[#E4E6E8] bg-[#F9F8F5] flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0F8A3B] hover:bg-[#0B6E2E] rounded-[3px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
              >
                {content.closeLabel}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
