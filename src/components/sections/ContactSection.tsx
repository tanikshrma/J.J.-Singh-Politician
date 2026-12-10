'use client';

import {
  ArrowUpRight,
  Info,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type { SiteCopy } from '@/types/i18n';
import { SITE_CONFIG } from '@/config/site';
import SectionHeader from '@/components/common/SectionHeader';

interface ContactSectionProps {
  copy: SiteCopy;
}

export default function ContactSection({ copy }: ContactSectionProps) {

  return (
    <section
      id="contact"
      className="bg-[#F9F8F5] border-b border-[#E4E6E8] py-20 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div
        data-reveal
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Official Profile Details */}
          <div className="lg:col-span-5">
            <SectionHeader
              id="contact-heading"
              kicker={copy.contact.kicker}
              heading={copy.contact.heading}
              subtitle={copy.contact.subtitle}
            />

            {/* Institutional Summary Block */}
            <div className="mt-8 bg-white border border-[#DFE2E5] overflow-hidden shadow-[0_6px_20px_rgba(11,79,36,0.05)]">
              <div className="h-[3px] w-full flex" aria-hidden="true">
                <span className="w-1/3 bg-[#F16A21]" />
                <span className="w-1/3 bg-[#E4E6E8]" />
                <span className="w-1/3 bg-[#0F8A3B]" />
              </div>

              <div className="p-6 sm:p-7">
                <p className="font-heading text-xl font-extrabold text-[#161A1D]">
                  {copy.contact.profileName}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F8A3B]">
                  {copy.contact.party}
                </p>

                <div className="mt-5 pt-5 border-t border-[#ECEEF1] space-y-4 text-sm text-[#161A1D]">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-[#0F8A3B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium">{copy.contact.ward}</p>
                      <p className="text-xs text-[#5A626A] mt-0.5">
                        {copy.contact.sectors}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#ECEEF1]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5A626A]">
                      {copy.contact.enquiriesHeading}
                    </p>
                    <a
                      href={SITE_CONFIG.contact.phoneTel}
                      className="mt-1.5 inline-flex items-center gap-2 font-heading text-xl font-extrabold text-[#161A1D] hover:text-[#0F8A3B] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#F16A21]" aria-hidden="true" />
                      <span>{copy.contact.phoneValue}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2.5 text-xs text-[#5A626A] leading-relaxed">
              <Info
                className="w-4 h-4 text-[#0F8A3B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>{copy.contact.placeholderBanner}</p>
            </div>
          </div>

          {/* Right: Three Active Contact Channels */}
          <div className="lg:col-span-7 bg-white border border-[#DFE2E5] divide-y divide-[#DFE2E5] shadow-[0_6px_20px_rgba(11,79,36,0.05)]">
            {/* Phone */}
            <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <Phone
                  className="w-5 h-5 text-[#0B4F24] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5A626A]">
                    {copy.contact.phoneLabel}
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-[#161A1D] tabular-nums">
                    {copy.contact.phoneValue}
                  </p>
                  <p className="mt-0.5 text-xs text-[#0F8A3B] font-medium">
                    {copy.contact.phoneStatus}
                  </p>
                </div>
              </div>

              <a
                href={SITE_CONFIG.contact.phoneTel}
                className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B4F24] hover:bg-[#072E16] rounded-[4px] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.contact.callNow}</span>
              </a>
            </div>

            {/* WhatsApp */}
            <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <MessageCircle
                  className="w-5 h-5 text-[#0F8A3B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5A626A]">
                    {copy.contact.whatsappLabel}
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-[#161A1D] tabular-nums">
                    {copy.contact.whatsappValue}
                  </p>
                  <p className="mt-0.5 text-xs text-[#0F8A3B] font-medium">
                    {copy.contact.whatsappStatus}
                  </p>
                </div>
              </div>

              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F8A3B] hover:bg-[#0B6E2E] rounded-[4px] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                <span>{copy.contact.messageWhatsApp}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Instagram */}
            <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <Instagram
                  className="w-5 h-5 text-[#F16A21] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5A626A]">
                    {copy.contact.instagramLabel}
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-[#161A1D]">
                    {copy.contact.instagramValue}
                  </p>
                  <p className="mt-0.5 text-xs text-[#0F8A3B] font-medium">
                    {copy.contact.instagramStatus}
                  </p>
                </div>
              </div>

              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#161A1D] bg-[#FFF8F4] border border-[#F16A21]/45 hover:border-[#F16A21] hover:bg-[#FFF1E8] rounded-[4px] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                <span>{copy.contact.openInstagram}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F16A21]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
