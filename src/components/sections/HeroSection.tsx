'use client';

import Image from 'next/image';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import type { SiteCopy } from '@/types/i18n';
import { SITE_CONFIG } from '@/config/site';
import { scrollToSection } from '@/components/common/SmoothScrollProvider';
import { STATIC_IMAGES } from '@/lib/images';

interface HeroSectionProps {
  copy: SiteCopy;
}

export default function HeroSection({ copy }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#FAF8F4] overflow-hidden flex flex-col min-h-[calc(100svh-100px)] lg:min-h-[calc(100svh-108px)]"
      aria-labelledby="hero-heading"
    >
      {/* Full-Bleed Photographic Editorial Hero Canvas */}
      <div className="relative flex-1 flex items-stretch overflow-hidden">
        {/* Bespoke Photorealistic Chandigarh Architecture & Silk Tricolour Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <Image
            src={STATIC_IMAGES.heroBackdrop}
            alt=""
            fill
            priority
            quality={78}
            placeholder="blur"
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-[64%_top] sm:object-[68%_center] lg:object-[72%_center]"
          />
          {/* Desktop seamless left-side ivory blend ensuring ultra-crisp editorial typography legibility */}
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#FAF8F4] via-[#FAF8F4]/74 via-42% to-transparent" />
          {/* Mobile seamless bottom-to-top ivory dissolve: silk tricolour shines behind portrait, melts smoothly into text canvas */}
          <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#FAF8F4] via-[#FAF8F4]/94 via-46% to-[#FAF8F4]/10" />
          {/* Desktop subtle baseline grounding */}
          <div className="hidden lg:block absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FAF8F4]/40 to-transparent" />
        </div>

        {/* Main 12-Column Editorial Composition */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex">
          <div className="w-full flex flex-col justify-center lg:grid lg:grid-cols-12 lg:items-stretch gap-0 lg:gap-8">
            {/* Editorial Text Column: Bottom on Mobile (order-2), Left Broadsheet on Desktop (lg:order-1) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="order-2 lg:order-1 lg:col-span-6 -mt-2.5 sm:-mt-4 lg:mt-0 flex flex-col justify-center items-center text-center lg:items-start lg:text-left pb-5 sm:pb-7 lg:py-16 z-20"
            >
              {/* Party Affiliation Kicker with Exact Congress Tricolour Bar (Desktop Only) */}
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <span className="text-[10.5px] min-[375px]:text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#0F8A3B]">
                  {copy.hero.party}
                </span>
                <span
                  className="hidden lg:inline-flex h-[2.5px] w-16 shrink-0"
                  aria-hidden="true"
                >
                  <span className="w-1/3 bg-[#F16A21]" />
                  <span className="w-1/3 bg-white border-y border-[#E4E6E8]" />
                  <span className="w-1/3 bg-[#0F8A3B]" />
                </span>
              </div>

              {/* Representative Display Name */}
              <h1
                id="hero-heading"
                className="mt-2 sm:mt-4 font-heading font-extrabold text-[#161A1D] text-[32px] min-[375px]:text-[36px] sm:text-[52px] lg:text-[68px] xl:text-[74px] leading-[1.04] lg:leading-[1.02] tracking-[-0.03em] text-balance"
              >
                {copy.hero.name}
              </h1>

              {/* Ward Subtitle */}
              <p className="mt-1.5 sm:mt-3 font-heading text-[15px] min-[375px]:text-[16px] sm:text-[23px] font-bold text-[#0B4F24] tracking-[-0.01em]">
                {copy.hero.ward}
              </p>

              {/* Subtle Congress Tricolour Hairline Divider */}
              <div
                className="mt-3.5 sm:mt-6 h-[2.5px] w-14 sm:w-24 flex mx-auto lg:mx-0"
                aria-hidden="true"
              >
                <span className="w-1/3 bg-[#F16A21]" />
                <span className="w-1/3 bg-[#E4E6E8]" />
                <span className="w-1/3 bg-[#0F8A3B]" />
              </div>

              {/* Editorial Statement */}
              <p className="mt-3.5 sm:mt-5 text-[14.5px] min-[375px]:text-[15.5px] sm:text-[20px] lg:text-[21px] font-semibold text-[#161A1D] leading-[1.45] sm:leading-[1.35] max-w-[330px] sm:max-w-[490px] text-balance">
                {copy.hero.statement}
              </p>

              <p className="mt-2.5 sm:mt-3 text-[12.5px] min-[375px]:text-[13.5px] sm:text-[15.5px] lg:text-base text-[#5A626A] leading-[1.58] sm:leading-[1.68] max-w-[310px] sm:max-w-[470px]">
                {copy.hero.subtext}
              </p>

              {/* Inline Side-by-Side CTA Buttons on Mobile & Desktop */}
              <div className="mt-5 sm:mt-8 w-full max-w-[360px] sm:max-w-none grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5">
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('about');
                  }}
                  className="min-h-[42px] sm:min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 min-[375px]:px-3.5 sm:px-6 py-2 sm:py-3.5 text-[11.5px] min-[375px]:text-[12.5px] sm:text-sm font-semibold leading-tight text-center text-white bg-[#0F8A3B] hover:bg-[#0B6E2E] rounded-[3px] shadow-[0_6px_18px_rgba(15,138,59,0.22)] transition-all duration-200 sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
                >
                  <span>{copy.hero.knowMore}</span>
                  <ArrowRight
                    className="hidden min-[360px]:inline-block w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#share-concern"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('share-concern');
                  }}
                  className="min-h-[42px] sm:min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 min-[375px]:px-3.5 sm:px-6 py-2 sm:py-3.5 text-[11.5px] min-[375px]:text-[12.5px] sm:text-sm font-semibold leading-tight text-center text-[#161A1D] bg-white/95 border border-[#F16A21]/60 hover:border-[#F16A21] hover:bg-[#FFF6F0] rounded-[3px] shadow-[0_2px_10px_rgba(22,26,29,0.05)] transition-colors duration-200 sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F16A21]"
                >
                  <span>{copy.hero.shareConcern}</span>
                  <ArrowRight
                    className="hidden min-[360px]:inline-block w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F16A21] shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>

            {/* Authentic Namaste Portrait: Seamlessly Alpha-Blended on Top (Mobile), Right Baseline-Anchored (Desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:order-2 lg:col-span-6 relative flex items-end justify-center lg:justify-end pt-2 sm:pt-4 lg:pt-8"
            >
              <div className="relative z-10 h-[clamp(165px,28svh,255px)] sm:h-[clamp(220px,33svh,300px)] lg:h-auto lg:w-full lg:max-w-[580px] xl:max-w-[630px] flex items-end justify-center max-lg:[mask-image:linear-gradient(to_bottom,black_65%,rgba(0,0,0,0.82)_82%,transparent_100%)] max-lg:[-webkit-mask-image:linear-gradient(to_bottom,black_65%,rgba(0,0,0,0.82)_82%,transparent_100%)]">
                <Image
                  src={STATIC_IMAGES.heroPortrait}
                  alt={copy.hero.portraitCaption}
                  priority
                  fetchPriority="high"
                  quality={85}
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 340px, 640px"
                  referrerPolicy="no-referrer"
                  className="block w-auto max-w-full h-full lg:w-full lg:h-auto lg:max-h-[min(78svh,700px)] object-contain object-bottom lg:drop-shadow-[0_18px_36px_rgba(7,46,22,0.18)]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Institutional Operational Ribbon (Deep Congress Forest Green) */}
      <div className="relative shrink-0 bg-[#0B4F24] text-white overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <Image
            src={STATIC_IMAGES.navyTexture}
            alt=""
            fill
            quality={75}
            placeholder="blur"
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center grayscale opacity-[0.18] mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-[#0B4F24]/82" />
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-5 text-center">
          <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 max-w-full">
            <MapPin
              className="w-3.5 h-3.5 text-[#FF9E5E] shrink-0"
              aria-hidden="true"
            />
            <p className="text-[10px] min-[375px]:text-[10.5px] sm:text-xs font-semibold tracking-[0.05em] sm:tracking-[0.14em] uppercase text-white/95 leading-snug text-balance">
              {copy.hero.stripText}
            </p>
          </div>
          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            |
          </span>
          <a
            href={SITE_CONFIG.contact.phoneTel}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1 sm:px-0 sm:py-0.5 rounded-[2px] bg-white/10 border border-white/15 sm:bg-transparent sm:border-0 text-[11.5px] sm:text-xs font-semibold tracking-[0.08em] text-white hover:text-[#FF9E5E] hover:border-[#FF9E5E]/50 transition-colors tabular-nums whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#FF9E5E] shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
