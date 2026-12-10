import type { Language } from '@/types/i18n';

export const LANG_OPTIONS: ReadonlyArray<{ code: Language; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ' },
];

export const OBSERVED_SECTION_IDS = [
  'home',
  'about',
  'ward-35',
  'public-issues',
  'activities',
  'updates',
  'gallery',
  'share-concern',
  'contact',
] as const;

export const STICKY_HEADER_OFFSET = 84;
