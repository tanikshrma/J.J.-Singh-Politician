'use client';

import { ArrowUpRight, Calendar, Instagram } from 'lucide-react';
import type { SiteCopy } from '@/types/i18n';
import { SITE_CONFIG } from '@/config/site';
import SectionHeader from '@/components/common/SectionHeader';
import SafeImage from '@/components/common/SafeImage';
import { STATIC_IMAGES } from '@/lib/images';

interface LatestUpdatesSectionProps {
  copy: SiteCopy;
}

export default function LatestUpdatesSection({
  copy,
}: LatestUpdatesSectionProps) {
  return (
    <section
      id="updates"
      className="bg-[#F9F8F5] border-b border-[#E4E6E8] py-20 sm:py-28"
      aria-labelledby="updates-heading"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <SectionHeader
            id="updates-heading"
            kicker={copy.updates.kicker}
            heading={copy.updates.heading}
            subtitle={copy.updates.subtitle}
            className="max-w-2xl"
          />

          <a
            href={SITE_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#161A1D] bg-white border border-[#DFE2E5] hover:border-[#0F8A3B] hover:text-[#0B4F24] rounded-[3px] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Instagram className="w-4 h-4 text-[#F16A21]" aria-hidden="true" />
            <span>{copy.updates.followInstagram}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Broadsheet Official Dispatch: Sticky Content-Sized Channel Card + Scrolling Bulletin Column */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left 5 Columns: Sticky Content-Height Official Channel Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start bg-white border border-[#DFE2E5] overflow-hidden shadow-[0_6px_24px_rgba(11,79,36,0.05)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECEAE4]">
              <SafeImage
                src={STATIC_IMAGES.updatesFeature}
                alt="Tree-lined Chandigarh sector avenue and sunlit brick community pavilion"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#072E16]/84 via-[#072E16]/18 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white/95">
                <span className="font-semibold tracking-wide">
                  {SITE_CONFIG.ward}
                </span>
                <span className="text-[#FF9E5E] font-semibold">
                  {SITE_CONFIG.contact.instagramHandle}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex flex-col gap-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F8A3B]">
                  Official Public Channel
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#161A1D] leading-snug">
                  {SITE_CONFIG.name} &middot; {SITE_CONFIG.sectorsLabel}
                </h3>
                <p className="mt-2.5 text-sm text-[#5A626A] leading-[1.68]">
                  {copy.updates.verificationNotice}
                </p>
              </div>

              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-between gap-3 px-5 py-3 text-sm font-semibold text-white bg-[#0F8A3B] hover:bg-[#0B6E2E] rounded-[3px] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-[#FF9E5E]" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.instagramHandle}</span>
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right 7 Columns: Structured Editorial Bulletin List */}
          <div
            data-reveal
            className="lg:col-span-7 bg-white border border-[#DFE2E5] divide-y divide-[#DFE2E5] flex flex-col shadow-[0_6px_24px_rgba(11,79,36,0.04)]"
          >
            {copy.updates.slots.map((slot) => (
              <article
                key={slot.id}
                className="group p-7 sm:p-9 flex flex-col justify-between transition-colors duration-200 hover:bg-[#FAF8F4]"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-[#5A626A]">
                    <Calendar
                      className="w-3.5 h-3.5 text-[#F16A21] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{slot.datePlaceholder}</span>
                  </div>

                  <h3 className="mt-3 font-heading text-xl font-bold text-[#161A1D] leading-snug">
                    {slot.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#5A626A] leading-[1.7] max-w-[60ch]">
                    {slot.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECEEF1] flex items-center justify-between">
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4F24] hover:text-[#F16A21] transition-colors"
                  >
                    <span>{copy.updates.viewUpdate}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <span className="text-xs text-[#5A626A]">
                    {SITE_CONFIG.contact.instagramHandle}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
