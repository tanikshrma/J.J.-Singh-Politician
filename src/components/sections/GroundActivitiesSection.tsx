'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { SiteCopy } from '@/types/i18n';
import { GROUND_ACTIVITIES_DATA } from '@/data/activities';
import SectionHeader from '@/components/common/SectionHeader';
import SafeImage from '@/components/common/SafeImage';

interface GroundActivitiesSectionProps {
  copy: SiteCopy;
}

export default function GroundActivitiesSection({
  copy,
}: GroundActivitiesSectionProps) {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const featured = GROUND_ACTIVITIES_DATA[0];
  const supporting = GROUND_ACTIVITIES_DATA.slice(1);
  const featuredCopy = copy.activities.items[featured.id];

  const updateScrollState = () => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll - el.scrollLeft > 4);
  };

  useEffect(() => {
    updateScrollState();
    const handleResize = () => updateScrollState();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollActivities = (direction: 'left' | 'right') => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.8));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="activities"
      className="bg-white border-b border-[#E4E6E8] py-20 sm:py-28"
      aria-labelledby="activities-heading"
    >
      <div
        data-reveal
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeader
            id="activities-heading"
            kicker={copy.activities.kicker}
            heading={copy.activities.heading}
            subtitle={copy.activities.subtitle}
            className="max-w-2xl"
          />

          <p className="text-xs text-[#5A626A] max-w-xs lg:text-right leading-relaxed">
            {copy.activities.archivalNote}
          </p>
        </div>

        {/* Mobile & Tablet: Horizontally Scrollable Cards with Left/Right Center Arrows */}
        <div className="relative mt-8 lg:hidden">
          <button
            type="button"
            onClick={() => scrollActivities('left')}
            disabled={!canScrollLeft}
            aria-label={copy.gallery.prevItem}
            className="absolute left-2 sm:-left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full inline-flex items-center justify-center bg-white/95 hover:bg-white border border-[#DFE2E5] text-[#161A1D] hover:border-[#0F8A3B] hover:text-[#0B4F24] shadow-[0_6px_18px_rgba(7,46,22,0.18)] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollActivities('right')}
            disabled={!canScrollRight}
            aria-label={copy.gallery.nextItem}
            className="absolute right-2 sm:-right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full inline-flex items-center justify-center bg-white/95 hover:bg-white border border-[#DFE2E5] text-[#161A1D] hover:border-[#0F8A3B] hover:text-[#0B4F24] shadow-[0_6px_18px_rgba(7,46,22,0.18)] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>

          <div
            ref={mobileTrackRef}
            onScroll={updateScrollState}
            className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {GROUND_ACTIVITIES_DATA.map((item) => {
              const itemCopy = copy.activities.items[item.id];
              return (
                <figure
                  key={item.id}
                  className="w-[82vw] max-w-[330px] sm:w-[340px] shrink-0 snap-start relative overflow-hidden bg-[#ECEAE4] aspect-[4/4.8]"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 84vw, 340px"
                    className="object-cover object-top"
                  />

                  <div
                    className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#072E16]/55 via-[#072E16]/18 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#072E16]/92 via-[#072E16]/26 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top-Right Ward / Location Label */}
                  <div className="absolute top-3.5 right-3.5 z-10 max-w-[calc(100%-1.75rem)] bg-[#072E16]/82 backdrop-blur-[4px] border border-white/20 px-2.5 py-1 rounded-[2px] shadow-[0_4px_12px_rgba(7,46,22,0.22)]">
                    <span className="block text-[11px] font-semibold tracking-[0.03em] text-white whitespace-nowrap truncate">
                      {item.sectorTag}
                    </span>
                  </div>

                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <span className="block text-[11px] font-semibold text-[#FF9E5E]">
                      {itemCopy.category}
                    </span>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-white leading-snug">
                      {itemCopy.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-white/85 line-clamp-3 leading-relaxed">
                      {itemCopy.caption}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        {/* Desktop: Asymmetrical Editorial Magazine Spread (1 Lead Portrait + 1 Wide Landscape + 2 Supporting Portraits) */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Featured Large Left Photograph (Static — Non-Clickable) */}
          <figure className="lg:col-span-6 relative overflow-hidden bg-[#ECEAE4] min-h-[580px]">
            <SafeImage
              src={featured.image}
              alt={featured.alt}
              fill
              sizes="50vw"
              className="object-cover object-top"
            />

            <div
              className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#072E16]/55 via-[#072E16]/18 to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#072E16]/92 via-[#072E16]/24 to-transparent"
              aria-hidden="true"
            />

            {/* Top-Right Ward / Location Label */}
            <div className="absolute top-4 right-4 z-10 max-w-[calc(100%-2rem)] bg-[#072E16]/82 backdrop-blur-[4px] border border-white/20 px-3 py-1.5 rounded-[2px] shadow-[0_4px_12px_rgba(7,46,22,0.22)]">
              <span className="block text-xs font-semibold tracking-[0.04em] text-white whitespace-nowrap truncate">
                {featured.sectorTag}
              </span>
            </div>

            <figcaption className="absolute inset-x-0 bottom-0 p-8">
              <span className="block text-xs font-semibold text-[#FF9E5E]">
                {featuredCopy.category}
              </span>
              <h3 className="mt-2 font-heading text-[28px] font-bold text-white leading-snug">
                {featuredCopy.title}
              </h3>
              <p className="mt-2 text-sm text-white/85 max-w-lg leading-relaxed">
                {featuredCopy.caption}
              </p>
            </figcaption>
          </figure>

          {/* Right Column: 1 Wide Landscape + 2 Crisp Portraits (Static — Non-Clickable) */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-5">
            {supporting.map((item, idx) => {
              const itemCopy = copy.activities.items[item.id];
              const isWideTop = idx === 0;

              return (
                <figure
                  key={item.id}
                  className={`relative overflow-hidden bg-[#ECEAE4] ${
                    isWideTop
                      ? 'col-span-2 aspect-[3/2]'
                      : 'aspect-[4/4.6]'
                  }`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes={isWideTop ? '50vw' : '25vw'}
                    className="object-cover object-top"
                  />

                  <div
                    className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#072E16]/55 via-[#072E16]/18 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#072E16]/92 via-[#072E16]/26 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top-Right Ward / Location Label */}
                  <div className="absolute top-3.5 right-3.5 z-10 max-w-[calc(100%-1.75rem)] bg-[#072E16]/82 backdrop-blur-[4px] border border-white/20 px-2.5 py-1 rounded-[2px] shadow-[0_4px_12px_rgba(7,46,22,0.22)]">
                    <span className="block text-[11px] font-semibold tracking-[0.03em] text-white whitespace-nowrap truncate">
                      {item.sectorTag}
                    </span>
                  </div>

                  <figcaption className="absolute inset-x-0 bottom-0 p-6">
                    <span className="block text-[11px] font-semibold text-[#FF9E5E]">
                      {itemCopy.category}
                    </span>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-white leading-snug">
                      {itemCopy.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/80 line-clamp-2 leading-relaxed">
                      {itemCopy.caption}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
