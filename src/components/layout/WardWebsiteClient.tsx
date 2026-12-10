'use client';

import { useEffect, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import type { IssueKey, SectorId } from '@/types/content';
import type { Language } from '@/types/i18n';
import type { LegalModalContent } from '@/components/common/LegalModal';
import { LOCALES } from '@/locales';
import { useActiveSection } from '@/hooks/useActiveSection';
import SmoothScrollProvider, {
  scrollToSection,
} from '@/components/common/SmoothScrollProvider';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import BackToTopButton from '@/components/common/BackToTopButton';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import KnowYourWardSection from '@/components/sections/KnowYourWardSection';
import PublicIssuesSection from '@/components/sections/PublicIssuesSection';
import GroundActivitiesSection from '@/components/sections/GroundActivitiesSection';
import LatestUpdatesSection from '@/components/sections/LatestUpdatesSection';
import GallerySection from '@/components/sections/GallerySection';
import CitizenConcernSection from '@/components/sections/CitizenConcernSection';
import ContactSection from '@/components/sections/ContactSection';

// Lazy-load non-critical modal overlays to keep initial JS bundle lean
const LegalModal = dynamic(() => import('@/components/common/LegalModal'), {
  ssr: false,
});

export default function WardWebsiteClient() {
  const [lang, setLang] = useState<Language>('en');
  const activeSection = useActiveSection();
  const [concernSector, setConcernSector] = useState<string>('');
  const [concernCategory, setConcernCategory] = useState<string>('');
  const [concernFormKey, setConcernFormKey] = useState<number>(0);
  const [legalModalType, setLegalModalType] = useState<
    'privacy' | 'disclaimer' | null
  >(null);

  const copy = LOCALES[lang];

  // Sync HTML lang attribute for proper Devanagari / Gurmukhi font rendering
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  const handleSelectSectorForConcern = useCallback((sectorId: SectorId) => {
    setConcernSector(sectorId);
    setConcernFormKey((k) => k + 1);
    scrollToSection('share-concern');
  }, []);

  const handleSelectIssueForConcern = useCallback((issueKey: IssueKey) => {
    setConcernCategory(issueKey);
    setConcernFormKey((k) => k + 1);
    scrollToSection('share-concern');
  }, []);

  const legalModalContent: LegalModalContent | null =
    legalModalType === 'privacy'
      ? {
          title: copy.legalModals.privacyTitle,
          paragraphs: copy.legalModals.privacyParagraphs,
          closeLabel: copy.legalModals.close,
        }
      : legalModalType === 'disclaimer'
        ? {
            title: copy.legalModals.disclaimerTitle,
            paragraphs: copy.legalModals.disclaimerParagraphs,
            closeLabel: copy.legalModals.close,
          }
        : null;

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#161A1D] overflow-x-clip">
        <SiteHeader
          lang={lang}
          onLanguageChange={setLang}
          activeSection={activeSection}
          copy={copy}
        />

        <main id="main-content" className="flex-1">
          <HeroSection copy={copy} />

          <AboutSection copy={copy} />

          <KnowYourWardSection
            copy={copy}
            onSelectSectorForConcern={handleSelectSectorForConcern}
          />

          <PublicIssuesSection
            copy={copy}
            onSelectIssueForConcern={handleSelectIssueForConcern}
          />

          <GroundActivitiesSection copy={copy} />

          <LatestUpdatesSection copy={copy} />

          <GallerySection copy={copy} />

          <CitizenConcernSection
            key={concernFormKey}
            copy={copy}
            sector={concernSector}
            onSectorChange={setConcernSector}
            category={concernCategory}
            onCategoryChange={setConcernCategory}
            onOpenPrivacyPolicy={() => setLegalModalType('privacy')}
          />

          <ContactSection copy={copy} />
        </main>

        <SiteFooter
          copy={copy}
          onOpenPrivacy={() => setLegalModalType('privacy')}
          onOpenDisclaimer={() => setLegalModalType('disclaimer')}
        />

        <BackToTopButton />

        {legalModalContent && (
          <LegalModal
            content={legalModalContent}
            onClose={() => setLegalModalType(null)}
          />
        )}
      </div>
    </SmoothScrollProvider>
  );
}
