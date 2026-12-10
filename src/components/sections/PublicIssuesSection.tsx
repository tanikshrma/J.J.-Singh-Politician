'use client';

import {
  ArrowUpRight,
  Droplets,
  Recycle,
  Route,
  ShieldCheck,
  Trees,
  Users,
} from 'lucide-react';
import type { IssueKey } from '@/types/content';
import type { SiteCopy } from '@/types/i18n';
import { PUBLIC_ISSUES_DATA } from '@/data/issues';
import SectionHeader from '@/components/common/SectionHeader';

interface PublicIssuesSectionProps {
  copy: SiteCopy;
  onSelectIssueForConcern: (issueKey: IssueKey) => void;
}

const ICON_MAP = {
  Route,
  ShieldCheck,
  Trees,
  Recycle,
  Droplets,
  Users,
};

export default function PublicIssuesSection({
  copy,
  onSelectIssueForConcern,
}: PublicIssuesSectionProps) {
  return (
    <section
      id="public-issues"
      className="bg-[#F9F8F5] border-b border-[#E4E6E8] py-20 sm:py-28"
      aria-labelledby="issues-heading"
    >
      <div
        data-reveal
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Lead Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeader
              id="issues-heading"
              kicker={copy.issues.kicker}
              heading={copy.issues.heading}
              subtitle={copy.issues.subtitle}
            />
          </div>

          {/* Right Architectural 6-Category Civic Ledger (2 per Row on Mobile & Desktop) */}
          <div className="lg:col-span-8 grid grid-cols-2 border-t border-l border-[#DFE2E5] bg-white shadow-[0_6px_24px_rgba(11,79,36,0.05)]">
            {PUBLIC_ISSUES_DATA.map((item) => {
              const IconComponent = ICON_MAP[item.icon];
              const itemCopy = copy.issues.items[item.key];

              return (
                <article
                  key={item.key}
                  className="group border-r border-b border-[#DFE2E5] p-4 sm:p-7 md:p-8 flex flex-col justify-between transition-colors duration-200 hover:bg-[#FAF8F4]"
                >
                  <div>
                    <IconComponent
                      className="w-5 h-5 sm:w-6 sm:h-6 text-[#0F8A3B] stroke-[1.6] transition-colors duration-200 group-hover:text-[#F16A21]"
                      aria-hidden="true"
                    />

                    <h3 className="mt-3.5 sm:mt-5 font-heading text-[15px] min-[375px]:text-[16px] sm:text-[19px] font-bold text-[#161A1D] tracking-tight leading-snug">
                      {itemCopy.title}
                    </h3>

                    <p className="mt-2 sm:mt-2.5 text-[12px] min-[375px]:text-[12.5px] sm:text-sm text-[#5A626A] leading-[1.55] sm:leading-[1.68]">
                      {itemCopy.description}
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-7 pt-3 sm:pt-4 border-t border-[#ECEEF1]">
                    <button
                      type="button"
                      onClick={() => onSelectIssueForConcern(item.key)}
                      className="min-h-[38px] sm:min-h-[40px] inline-flex items-center gap-1 sm:gap-1.5 text-[11.5px] min-[375px]:text-[12px] sm:text-[13px] font-semibold text-[#0B4F24] hover:text-[#F16A21] transition-colors cursor-pointer text-left leading-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
                    >
                      <span>{copy.issues.reportLink}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
