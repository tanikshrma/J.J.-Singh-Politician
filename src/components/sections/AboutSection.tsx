'use client';

import { ArrowRight } from 'lucide-react';
import type { SiteCopy } from '@/types/i18n';
import SectionHeader from '@/components/common/SectionHeader';
import SafeImage from '@/components/common/SafeImage';
import { scrollToSection } from '@/components/common/SmoothScrollProvider';
import { STATIC_IMAGES } from '@/lib/images';

interface AboutSectionProps {
  copy: SiteCopy;
}

export default function AboutSection({ copy }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#F9F8F5] border-b border-[#E4E6E8] py-20 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div
        data-reveal
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Images Column: Second on Mobile (order-2), Left on Desktop (lg:order-1) — Both Images in One Row */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-5 items-end">
              {/* Primary Landscape Frame */}
              <figure className="col-span-8 bg-white p-1.5 sm:p-2.5 border border-[#E4E6E8] shadow-[0_8px_24px_rgba(11,79,36,0.06)]">
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#ECEAE4]">
                  <SafeImage
                    src={STATIC_IMAGES.photo2}
                    alt="J.J. Singh with Indian National Congress leadership during public engagement in Chandigarh"
                    fill
                    sizes="(max-width: 1024px) 66vw, 36vw"
                    className="object-cover object-top"
                  />
                </div>
              </figure>

              {/* Secondary Vertical Portrait Frame */}
              <figure className="col-span-4 bg-white p-1.5 sm:p-2.5 border border-[#E4E6E8] shadow-[0_8px_24px_rgba(11,79,36,0.06)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECEAE4]">
                  <SafeImage
                    src={STATIC_IMAGES.photo1}
                    alt="J.J. Singh listening to senior residents during a doorstep interaction in Ward No. 35, Chandigarh"
                    fill
                    sizes="(max-width: 1024px) 34vw, 18vw"
                    className="object-cover object-top"
                  />
                </div>
              </figure>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E4E6E8] text-xs text-[#5A626A]">
              <p className="leading-relaxed">{copy.about.figureCaption}</p>
            </div>
          </div>

          {/* Text Column: First on Mobile (order-1), Right on Desktop (lg:order-2) */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeader
              id="about-heading"
              kicker={copy.about.kicker}
              heading={copy.about.heading}
            />

            <div className="mt-6 space-y-4 text-[15px] sm:text-[16px] text-[#161A1D] leading-[1.78] max-w-[60ch]">
              <p className="font-medium text-[#161A1D]">{copy.about.paragraph1}</p>
              <p className="text-[#525A62]">{copy.about.paragraph2}</p>
            </div>

            {/* Structured Institutional Dossier */}
            <dl className="mt-8 sm:mt-9 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-4 sm:gap-6 py-5 sm:py-6 border-y border-[#DFE2E5]">
              <div className="pr-3 sm:pr-0 border-r border-[#E4E6E8] sm:border-r-0">
                <dt className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#5A626A] leading-snug">
                  {copy.about.factWardLabel}
                </dt>
                <dd className="mt-1.5 font-heading text-[13px] sm:text-sm font-bold text-[#0B4F24] leading-snug">
                  {copy.about.factWardValue}
                </dd>
              </div>
              <div className="pl-1 sm:pl-0">
                <dt className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#5A626A] leading-snug">
                  {copy.about.factSectorsLabel}
                </dt>
                <dd className="mt-1.5 font-heading text-[13px] sm:text-sm font-bold text-[#0B4F24] leading-snug">
                  {copy.about.factSectorsValue}
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1 pt-4 sm:pt-0 border-t border-[#E4E6E8] sm:border-t-0">
                <dt className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#5A626A] leading-snug">
                  {copy.about.factAffiliationLabel}
                </dt>
                <dd className="mt-1.5 font-heading text-[13.5px] sm:text-sm font-bold text-[#F16A21] leading-snug">
                  {copy.about.factAffiliationValue}
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <a
                href="#activities"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('activities');
                }}
                className="min-h-[46px] inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F8A3B] hover:bg-[#0B6E2E] rounded-[3px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
              >
                <span>{copy.about.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
