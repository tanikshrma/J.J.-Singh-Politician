'use client';

import Image from 'next/image';
import {
  ArrowUpRight,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type { SiteCopy } from '@/types/i18n';
import { SITE_CONFIG } from '@/config/site';
import { scrollToSection } from '@/components/common/SmoothScrollProvider';
import { STATIC_IMAGES } from '@/lib/images';
import congressFooterTexture from '@/assets/images/congress_footer_texture_1796881496920.jpg';

interface SiteFooterProps {
  copy: SiteCopy;
  onOpenPrivacy: () => void;
  onOpenDisclaimer: () => void;
}

export default function SiteFooter({
  copy,
  onOpenPrivacy,
  onOpenDisclaimer,
}: SiteFooterProps) {
  const quickLinks = [
    { id: 'home', label: copy.nav.home },
    { id: 'about', label: copy.nav.about },
    { id: 'ward-35', label: copy.nav.ward35 },
    { id: 'public-issues', label: copy.nav.publicIssues },
    { id: 'activities', label: copy.nav.activities },
    { id: 'gallery', label: copy.nav.gallery },
    { id: 'share-concern', label: copy.nav.cta },
    { id: 'contact', label: copy.nav.contact },
  ];

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="relative bg-[#072E16] text-white overflow-hidden">
      {/* Bespoke Indian National Congress Heritage Khadi & Tricolour Silk Footer Texture */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <Image
          src={congressFooterTexture}
          alt=""
          fill
          quality={78}
          placeholder="blur"
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-bottom opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#041E0E]/78 via-[#052412]/72 to-[#03160A]/88" />
      </div>

      {/* Exact Congress Logo Tricolour Top Accent */}
      <div className="relative z-10 h-[3px] w-full flex" aria-hidden="true">
        <span className="w-1/3 bg-[#F16A21]" />
        <span className="w-1/3 bg-white" />
        <span className="w-1/3 bg-[#0F8A3B]" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/14">
          {/* Brand & Ward Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
                <Image
                  src={STATIC_IMAGES.incEmblem}
                  alt="Indian National Congress"
                  width={42}
                  height={44}
                  quality={85}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-heading text-2xl font-extrabold tracking-tight text-white leading-none">
                  {copy.nav.brandName}
                </p>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FF9E5E]">
                  {copy.hero.party}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/78 leading-relaxed max-w-sm">
              {copy.footer.tagline}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/75">
              <MapPin
                className="w-3.5 h-3.5 text-[#FF9E5E] shrink-0"
                aria-hidden="true"
              />
              <span>
                {copy.topBar.ward} · {copy.topBar.sectors}
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white/60">
              {copy.footer.quickNav}
            </h3>
            <ul className="mt-4 grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleAnchorClick(e, link.id)}
                    className="inline-block py-0.5 text-white/80 hover:text-white transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F16A21]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Public Channels & Contact Summary */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white/60">
              {copy.footer.connect}
            </h3>

            <div className="mt-4 space-y-3 text-sm text-white/85">
              <a
                href={SITE_CONFIG.contact.phoneTel}
                className="flex items-center gap-2 text-white hover:text-[#FF9E5E] transition-colors tabular-nums font-medium"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>

              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/85 hover:text-white transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp: {SITE_CONFIG.contact.phoneDisplay}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/85 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Instagram: {SITE_CONFIG.contact.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 pt-5 border-t border-white/14 flex flex-wrap items-center gap-4 text-xs">
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="py-1 text-white/80 hover:text-white underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F16A21]"
              >
                {copy.footer.privacyPolicy}
              </button>
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={onOpenDisclaimer}
                className="py-1 text-white/80 hover:text-white underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F16A21]"
              >
                {copy.footer.disclaimer}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-white/65">
          <p>{copy.footer.copyright}</p>
          <p>
            {copy.topBar.ward} · {copy.topBar.sectors}
          </p>
        </div>
      </div>
    </footer>
  );
}
