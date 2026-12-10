'use client';

import { useEffect } from 'react';
import { Phone, RefreshCw } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.error('Application error boundary caught:', error);
    }
  }, [error]);

  return (
    <main className="min-h-screen bg-[#F9F8F5] text-[#161A1D] flex items-center justify-center px-5 py-16">
      <div className="max-w-lg w-full bg-white border border-[#E4E6E8] p-8 sm:p-10 shadow-sm">
        <div className="flex items-center gap-1.5 mb-5" aria-hidden="true">
          <span className="h-[3px] w-8 bg-[#F16A21]" />
          <span className="h-[3px] w-6 bg-[#E4E6E8]" />
          <span className="h-[3px] w-8 bg-[#0F8A3B]" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A626A]">
          {SITE_CONFIG.title}
        </p>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#161A1D] mt-2">
          Something Went Wrong
        </h1>
        <p className="text-sm sm:text-base text-[#5A626A] mt-3 leading-relaxed">
          An unexpected error occurred while loading this page. Please try again
          or contact Public Information &amp; Enquiries if the issue persists.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 bg-[#0F8A3B] text-white text-sm font-semibold px-5 py-2.5 rounded-[3px] hover:bg-[#0B6E2E] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>

          <a
            href={SITE_CONFIG.contact.phoneTel}
            className="inline-flex items-center gap-2 border border-[#0B4F24]/30 text-[#0B4F24] text-sm font-semibold px-5 py-2.5 rounded-[3px] hover:bg-[#F9F8F5] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#F16A21]" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </main>
  );
}
