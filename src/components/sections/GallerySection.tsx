'use client';

import { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { GalleryItem } from '@/types/content';
import type { SiteCopy } from '@/types/i18n';
import { GALLERY_ITEMS } from '@/data/gallery';
import { SITE_CONFIG } from '@/config/site';
import SectionHeader from '@/components/common/SectionHeader';
import SafeImage from '@/components/common/SafeImage';

interface GallerySectionProps {
  copy: SiteCopy;
}

export default function GallerySection({ copy }: GallerySectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);

  const items = GALLERY_ITEMS;
  const itemCount = items.length;

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null && items[lightboxIndex]
      ? items[lightboxIndex]
      : null;

  const closeLightbox = () => setLightboxIndex(null);

  const updateScrollState = () => {
    const el = reelTrackRef.current;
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

  const scrollReels = (direction: 'left' | 'right') => {
    const el = reelTrackRef.current;
    if (!el) return;
    const cardStep = Math.max(260, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -cardStep : cardStep,
      behavior: 'smooth',
    });
  };

  const showPrev = () => {
    setLightboxIndex((curr) => {
      if (curr === null || itemCount === 0) return null;
      return (curr - 1 + itemCount) % itemCount;
    });
  };

  const showNext = () => {
    setLightboxIndex((curr) => {
      if (curr === null || itemCount === 0) return null;
      return (curr + 1) % itemCount;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null || itemCount === 0) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr - 1 + itemCount) % itemCount
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr + 1) % itemCount
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [lightboxIndex, itemCount]);

  return (
    <section
      id="gallery"
      className="bg-white py-20 sm:py-28"
      aria-labelledby="gallery-heading"
    >
      <div
        data-reveal
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeader
          id="gallery-heading"
          kicker={copy.gallery.kicker}
          heading={copy.gallery.heading}
          subtitle={copy.gallery.subtitle}
          className="max-w-2xl"
        />

        {/* Horizontally Scrollable Vertical Instagram Reel Cards with Left/Right Center Arrows */}
        <div className="relative mt-10">
          <button
            type="button"
            onClick={() => scrollReels('left')}
            disabled={!canScrollLeft}
            aria-label={copy.gallery.prevItem}
            className="absolute left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full inline-flex items-center justify-center bg-white/95 hover:bg-white border border-[#DFE2E5] text-[#161A1D] hover:border-[#0F8A3B] hover:text-[#0B4F24] shadow-[0_6px_18px_rgba(7,46,22,0.18)] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollReels('right')}
            disabled={!canScrollRight}
            aria-label={copy.gallery.nextItem}
            className="absolute right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full inline-flex items-center justify-center bg-white/95 hover:bg-white border border-[#DFE2E5] text-[#161A1D] hover:border-[#0F8A3B] hover:text-[#0B4F24] shadow-[0_6px_18px_rgba(7,46,22,0.18)] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>

          <div
            ref={reelTrackRef}
            onScroll={updateScrollState}
            className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
          {items.map((item, idx) => (
            <figure
              key={item.id}
              className="w-[74vw] max-w-[265px] sm:w-[250px] md:w-[270px] lg:w-[285px] shrink-0 snap-start bg-white border border-[#DFE2E5] overflow-hidden flex flex-col shadow-[0_6px_20px_rgba(11,79,36,0.04)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F8A3B]"
              >
                <div className="relative w-full aspect-[9/14] overflow-hidden bg-[#ECEAE4]">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 75vw, 285px"
                    className="object-cover object-center group-hover:scale-[1.03]"
                  />

                  <div className="absolute inset-0 bg-[#072E16]/26 flex items-center justify-center transition-colors group-hover:bg-[#072E16]/42">
                    <span className="w-12 h-12 rounded-full bg-white/95 text-[#0F8A3B] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                      <Play
                        className="w-5 h-5 fill-[#0F8A3B] ml-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#072E16]/85 text-white text-[11px] font-semibold tracking-wide">
                    <Instagram
                      className="w-3 h-3 text-[#FF9E5E]"
                      aria-hidden="true"
                    />
                    <span>{copy.gallery.videoLabel}</span>
                  </span>
                </div>
              </button>

              <figcaption className="p-4 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <p className="text-[11px] font-semibold text-[#0F8A3B] truncate">
                    {item.sector}
                  </p>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="mt-1 text-left font-heading text-sm font-bold text-[#161A1D] hover:text-[#0F8A3B] transition-colors leading-snug cursor-pointer"
                  >
                    {item.title}
                  </button>
                </div>

                {item.videoUrl && (
                  <div className="mt-3 pt-3 border-t border-[#ECEEF1]">
                    <a
                      href={item.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4F24] hover:text-[#F16A21] transition-colors"
                    >
                      <Instagram
                        className="w-3.5 h-3.5 text-[#F16A21] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{copy.gallery.watchOnInstagram}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </figcaption>
            </figure>
          ))}
          </div>
        </div>
      </div>

      {/* Interactive Instagram Reel Lightbox Viewer */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#072E16]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            onClick={closeLightbox}
          >
            <div
              className="relative w-full max-w-3xl bg-white border border-white/15 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Congress Tricolour Top Accent */}
              <div className="h-[3px] w-full flex" aria-hidden="true">
                <span className="w-1/3 bg-[#F16A21]" />
                <span className="w-1/3 bg-[#E4E6E8]" />
                <span className="w-1/3 bg-[#0F8A3B]" />
              </div>

              {/* Lightbox Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E4E6E8] bg-white">
                <div className="flex items-center gap-2 text-xs text-[#5A626A] tabular-nums min-w-0">
                  <span className="font-semibold text-[#0F8A3B] shrink-0">
                    {lightboxIndex + 1} / {items.length}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="truncate">{activeLightboxItem.sector}</span>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label={copy.gallery.closeLightbox}
                  className="w-10 h-10 inline-flex items-center justify-center text-[#161A1D] hover:bg-[#F9F8F5] rounded-[3px] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Embedded Instagram Reel Stage */}
              <div className="relative h-[62vh] min-h-[420px] max-h-[600px] flex items-center justify-center bg-[#041E0E] px-12">
                {activeLightboxItem.embedUrl && (
                  <iframe
                    key={activeLightboxItem.id}
                    src={activeLightboxItem.embedUrl}
                    title={activeLightboxItem.title}
                    className="w-full max-w-[360px] h-full bg-white border-0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                )}

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label={copy.gallery.prevItem}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/95 hover:bg-white text-[#161A1D] hover:text-[#0F8A3B] flex items-center justify-center shadow-md cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label={copy.gallery.nextItem}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/95 hover:bg-white text-[#161A1D] hover:text-[#0F8A3B] flex items-center justify-center shadow-md cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Caption Bar */}
              <div className="px-5 py-4 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="font-heading text-base font-bold text-[#161A1D]">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5A626A]">
                    {copy.gallery.videoModalNote}
                  </p>
                </div>

                <a
                  href={
                    activeLightboxItem.videoUrl ??
                    SITE_CONFIG.contact.instagramUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#F16A21] hover:bg-[#D95814] rounded-[3px] whitespace-nowrap shrink-0 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.gallery.watchOnInstagram}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
