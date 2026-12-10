'use client';

import { useEffect, useState } from 'react';
import { OBSERVED_SECTION_IDS } from '@/constants/navigation';

/**
 * Tracks the currently visible page section using IntersectionObserver
 * to avoid layout thrashing from scroll-event offsetTop reads.
 */
export function useActiveSection(): string {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const elements = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (visibleMap.size === 0) return;

        // Pick the highest-priority visible section in document order
        let chosen = 'home';
        let bestRatio = -1;
        for (const id of OBSERVED_SECTION_IDS) {
          const ratio = visibleMap.get(id);
          if (ratio !== undefined && ratio > bestRatio) {
            bestRatio = ratio;
            chosen = id;
          }
        }

        if (chosen === 'updates') chosen = 'activities';
        if (chosen === 'share-concern') chosen = 'contact';
        setActiveSection(chosen);
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0, 0.2, 0.5, 0.8],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return activeSection;
}
