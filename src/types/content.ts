import type { StaticImageData } from 'next/image';

export type SectorId = '48' | '49' | '50' | '63';

export type IssueKey =
  | 'roads'
  | 'safety'
  | 'parks'
  | 'sanitation'
  | 'water'
  | 'welfare';

export type IssueIconName =
  | 'Route'
  | 'ShieldCheck'
  | 'Trees'
  | 'Recycle'
  | 'Droplets'
  | 'Users';

export type GalleryCategory = 'all' | 'meetings' | 'visits' | 'events' | 'videos';

export interface SectorItem {
  id: SectorId;
  image: StaticImageData | string;
  alt: string;
}

export interface IssueItem {
  key: IssueKey;
  icon: IssueIconName;
}

export type ActivityId =
  | 'residentInteractions'
  | 'neighbourhoodVisits'
  | 'communityMeetings'
  | 'communityCelebrations';

export interface ActivityItem {
  id: ActivityId;
  image: StaticImageData | string;
  alt: string;
  featured?: boolean;
  isArchivalContext?: boolean;
  sectorTag: string;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: StaticImageData | string;
  alt: string;
  title: string;
  sector: string;
  aspect: 'landscape' | 'portrait' | 'wide';
  isVideo?: boolean;
  videoUrl?: string;
  embedUrl?: string;
  isReplaceableSlot?: boolean;
}
