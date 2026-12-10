'use client';

import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { SectorId } from '@/types/content';
import type { SiteCopy } from '@/types/i18n';
import { SECTORS_DATA } from '@/data/sectors';
import SectionHeader from '@/components/common/SectionHeader';
import SafeImage from '@/components/common/SafeImage';

interface KnowYourWardSectionProps {
  copy: SiteCopy;
  onSelectSectorForConcern: (sectorId: SectorId) => void;
}

export default function KnowYourWardSection({
  copy,
  onSelectSectorForConcern,
}: KnowYourWardSectionProps) {
  const [selectedSector, setSelectedSector] = useState<SectorId>('48');
  const activeSectorData =
    SECTORS_DATA.find((s) => s.id === selectedSector) ?? SECTORS_DATA[0];
  const activeSectorInfo = copy.ward.sectors[selectedSector];

  return (
    <section
      id="ward-35"
      className="bg-white border-b border-[#E4E6E8] py-20 sm:py-28"
      aria-labelledby="ward-heading"
    >
      <div
        data-reveal
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeader
          id="ward-heading"
          kicker={copy.ward.kicker}
          heading={copy.ward.heading}
          subtitle={copy.ward.subtitle}
          className="max-w-2xl"
        />

        {/* Unified 4-Sector Architectural Selector + Connected Neighbourhood Dossier */}
        <div className="mt-10 border border-[#DFE2E5] bg-white shadow-[0_10px_30px_rgba(11,79,36,0.06)] overflow-hidden">
          {/* 4-Column Congress Tricolour Sector Tab Bar */}
          <div
            role="tablist"
            aria-label={copy.ward.heading}
            className="grid grid-cols-4 bg-[#F9F8F5] border-b border-[#DFE2E5] divide-x divide-[#DFE2E5]"
          >
            {SECTORS_DATA.map((sector) => {
              const info = copy.ward.sectors[sector.id];
              const isSelected = selectedSector === sector.id;

              return (
                <button
                  key={sector.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSector(sector.id)}
                  className={`group relative py-3.5 sm:py-5 px-2 sm:px-5 text-center md:text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F8A3B] ${
                    isSelected
                      ? 'bg-white'
                      : 'bg-[#F9F8F5] hover:bg-white/70'
                  }`}
                >
                  {/* Active Congress Tricolour Top Accent Bar */}
                  {isSelected && (
                    <span
                      className="absolute top-0 inset-x-0 h-[3px] flex"
                      aria-hidden="true"
                    >
                      <span className="w-1/3 bg-[#F16A21]" />
                      <span className="w-1/3 bg-[#E4E6E8]" />
                      <span className="w-1/3 bg-[#0F8A3B]" />
                    </span>
                  )}

                  <span
                    className={`block font-heading text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums leading-none transition-colors ${
                      isSelected
                        ? 'text-[#0B4F24]'
                        : 'text-[#5A626A] group-hover:text-[#161A1D]'
                    }`}
                  >
                    {sector.id}
                  </span>

                  <span
                    className={`mt-1.5 block text-[10px] sm:text-xs font-semibold uppercase tracking-[0.08em] leading-tight transition-colors ${
                      isSelected
                        ? 'text-[#0F8A3B]'
                        : 'text-[#5A626A] group-hover:text-[#161A1D]'
                    }`}
                  >
                    <span className="md:hidden">{copy.ward.sectorPrefix}</span>
                    <span className="hidden md:inline">{info.name}</span>
                  </span>

                  <span className="hidden lg:block mt-1 text-xs text-[#5A626A] leading-snug line-clamp-1">
                    {info.character}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Sector Editorial Dossier (Single HD Photograph + Structured Civic Profile) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSector}
              role="tabpanel"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left 6 Columns: Featured High-Definition Sector Photograph */}
              <div className="lg:col-span-6 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[430px] bg-[#ECEAE4] overflow-hidden">
                <SafeImage
                  src={activeSectorData.image}
                  alt={activeSectorData.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#072E16]/45 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#072E16]/85 via-[#072E16]/16 to-transparent"
                  aria-hidden="true"
                />

                {/* Top-Right Ward Plate */}
                <div className="absolute top-4 right-4 z-10 bg-[#072E16]/82 backdrop-blur-[4px] border border-white/20 px-3 py-1.5 rounded-[2px] shadow-[0_4px_12px_rgba(7,46,22,0.22)]">
                  <span className="block text-[11px] font-semibold tracking-[0.04em] text-white whitespace-nowrap tabular-nums">
                    Ward No. 35
                  </span>
                </div>

                {/* Bottom Location Caption */}
                <div className="absolute bottom-4 left-5 right-5 flex items-center gap-2 text-white">
                  <MapPin
                    className="w-4 h-4 text-[#FF9E5E] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-heading text-sm sm:text-base font-bold tracking-tight">
                    {activeSectorInfo.name}, {copy.ward.city}
                  </span>
                </div>
              </div>

              {/* Right 6 Columns: Sector Civic Narrative & Direct Action */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7 bg-white">
                <div>
                  <h3 className="font-heading text-2xl sm:text-[32px] font-extrabold text-[#161A1D] tracking-[-0.025em] leading-[1.1]">
                    {activeSectorInfo.name}
                  </h3>

                  <p className="mt-2 font-heading text-[15px] sm:text-[17px] font-semibold text-[#0B4F24] leading-snug">
                    {activeSectorInfo.character}
                  </p>

                  {/* Congress Tricolour Hairline Divider */}
                  <div
                    className="mt-4 h-[2.5px] w-16 flex"
                    aria-hidden="true"
                  >
                    <span className="w-1/3 bg-[#F16A21]" />
                    <span className="w-1/3 bg-[#E4E6E8]" />
                    <span className="w-1/3 bg-[#0F8A3B]" />
                  </div>

                  <p className="mt-5 text-[15px] sm:text-base text-[#161A1D] leading-[1.72] max-w-[56ch]">
                    {activeSectorInfo.overview}
                  </p>

                  <div className="mt-5 p-4 sm:p-5 bg-[#F9F8F5] border border-[#E4E6E8] rounded-[2px]">
                    <p className="text-sm text-[#4A525A] leading-[1.68] max-w-[54ch]">
                      {activeSectorInfo.civicFocus}
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectSectorForConcern(selectedSector)}
                    className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#0F8A3B] hover:bg-[#0B6E2E] rounded-[3px] shadow-[0_6px_18px_rgba(15,138,59,0.2)] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
                  >
                    <span>
                      {copy.ward.reportInSector} {selectedSector}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
