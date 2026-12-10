'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Instagram,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import type { Language, SiteCopy } from '@/types/i18n';
import { SITE_CONFIG } from '@/config/site';
import { LANG_OPTIONS } from '@/constants/navigation';
import { scrollToSection } from '@/components/common/SmoothScrollProvider';
import { STATIC_IMAGES } from '@/lib/images';

interface SiteHeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  activeSection: string;
  copy: SiteCopy;
}

export default function SiteHeader({
  lang,
  onLanguageChange,
  activeSection,
  copy,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const navItems = [
    { id: 'home', label: copy.nav.home },
    { id: 'about', label: copy.nav.about },
    { id: 'ward-35', label: copy.nav.ward35 },
    { id: 'public-issues', label: copy.nav.publicIssues },
    { id: 'activities', label: copy.nav.activities },
    { id: 'gallery', label: copy.nav.gallery },
    { id: 'contact', label: copy.nav.contact },
  ];

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      {/* Accessible Skip Navigation Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B4F24] focus:text-white focus:text-sm focus:font-semibold focus:rounded-[3px] focus:shadow-lg"
      >
        {copy.topBar.skipToContent}
      </a>

      {/* Top Information Bar (Deep Congress Forest Green) */}
      <div className="relative bg-[#0B4F24] text-white/95 text-[11px] sm:text-xs border-b border-white/10 overflow-hidden">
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
        <div className="relative z-10 max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <MapPin
              className="w-3.5 h-3.5 text-[#FF9E5E] shrink-0"
              aria-hidden="true"
            />
            <span className="font-medium text-white truncate">
              {copy.topBar.ward}
            </span>
            <span
              className="hidden sm:inline text-white/35"
              aria-hidden="true"
            >
              |
            </span>
            <span className="hidden sm:inline text-white/85 truncate">
              {copy.topBar.sectors}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors whitespace-nowrap"
              aria-label={`Instagram ${SITE_CONFIG.contact.instagramHandle}`}
            >
              <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.topBar.instagram}</span>
            </a>

            <a
              href={SITE_CONFIG.contact.phoneTel}
              className="hidden md:inline-flex items-center gap-1.5 text-white/95 hover:text-white transition-colors whitespace-nowrap tabular-nums"
              aria-label={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
            >
              <Phone className="w-3.5 h-3.5 text-[#FF9E5E]" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>

            <span
              className="hidden md:inline text-white/25"
              aria-hidden="true"
            >
              |
            </span>

            <div
              className="flex items-center gap-1 sm:gap-1.5"
              role="group"
              aria-label="Language selector"
            >
              {LANG_OPTIONS.map((option, idx) => (
                <div key={option.code} className="flex items-center gap-1 sm:gap-1.5">
                  {idx > 0 && (
                    <span className="text-white/30" aria-hidden="true">
                      |
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onLanguageChange(option.code)}
                    aria-pressed={lang === option.code}
                    className={`px-0.5 sm:px-1 py-0.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F16A21] ${
                      lang === option.code
                        ? 'text-white font-semibold underline decoration-[#F16A21] underline-offset-4'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-xs shadow-[0_1px_12px_rgba(11,79,36,0.07)]">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-3 sm:gap-4">
          {/* Brand Wordmark & INC Emblem */}
          <a
            href="#home"
            onClick={(e) => handleAnchorClick(e, 'home')}
            className="flex items-center gap-2.5 sm:gap-3 text-left shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F8A3B]"
          >
            <Image
              src={STATIC_IMAGES.incEmblem}
              alt="Indian National Congress"
              width={40}
              height={42}
              priority
              quality={85}
              referrerPolicy="no-referrer"
              className="w-8 h-8 sm:w-10 sm:h-10 object-contain shrink-0"
            />
            <div>
              <span className="block font-heading text-lg sm:text-[22px] font-extrabold tracking-tight text-[#161A1D] leading-none whitespace-nowrap">
                {copy.nav.brandName}
              </span>
              <span className="block text-[10px] sm:text-[11px] font-medium text-[#5A626A] tracking-wide mt-1 whitespace-nowrap">
                {copy.nav.brandSub}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-5 xl:gap-7"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleAnchorClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F8A3B] ${
                    isActive
                      ? 'text-[#0B4F24] font-semibold'
                      : 'text-[#5A626A] hover:text-[#161A1D]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#0F8A3B] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Primary Congress Saffron Action & Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href="#share-concern"
              onClick={(e) => handleAnchorClick(e, 'share-concern')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-bold text-white bg-[#F16A21] hover:bg-[#D95814] transition-colors rounded-[3px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
            >
              <span>{copy.nav.cta}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#161A1D] border border-[#E4E6E8] rounded-[3px] hover:bg-[#F9F8F5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu
              }
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Authentic Congress Logo Tricolour Accent Strip */}
        <div className="h-[3px] w-full flex" aria-hidden="true">
          <div className="w-1/3 bg-[#F16A21]" />
          <div className="w-1/3 bg-white border-y border-[#E4E6E8]/80" />
          <div className="w-1/3 bg-[#0F8A3B]" />
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden bg-white border-b border-[#E4E6E8] shadow-lg max-h-[calc(100dvh-68px)] overflow-y-auto"
          >
            <div className="max-w-[1280px] mx-auto px-4 py-4 flex flex-col">
              <div className="text-xs text-[#5A626A] pb-3 mb-2 border-b border-[#E4E6E8]">
                {copy.topBar.ward} · {copy.topBar.sectors}
              </div>

              <nav className="flex flex-col" aria-label="Mobile navigation">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleAnchorClick(e, item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`text-left py-3 px-2 min-h-[44px] flex items-center text-[15px] border-b border-[#E4E6E8]/60 transition-colors ${
                        isActive
                          ? 'text-[#0B4F24] font-semibold bg-[#F3F8F4]'
                          : 'text-[#161A1D] hover:bg-[#F9F8F5]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="#share-concern"
                  onClick={(e) => handleAnchorClick(e, 'share-concern')}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#F16A21] hover:bg-[#D95814] rounded-[3px] transition-colors"
                >
                  <span>{copy.nav.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={SITE_CONFIG.contact.phoneTel}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B4F24] hover:bg-[#073B1A] rounded-[3px] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#FF9E5E]" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>

                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#161A1D] border border-[#E4E6E8] rounded-[3px] hover:bg-[#F9F8F5] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#F16A21]" aria-hidden="true" />
                  <span>{copy.topBar.instagram}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
