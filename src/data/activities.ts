import type { ActivityItem } from '@/types/content';
import { STATIC_IMAGES } from '@/lib/images';

export const GROUND_ACTIVITIES_DATA: readonly ActivityItem[] = [
  {
    id: 'residentInteractions',
    image: STATIC_IMAGES.photo3,
    alt: 'J.J. Singh warmly greeting a local resident in Ward No. 35, Chandigarh',
    featured: true,
    isArchivalContext: false,
    sectorTag: 'Ward No. 35, Chandigarh',
  },
  {
    id: 'communityMeetings',
    image: STATIC_IMAGES.photo2,
    alt: 'J.J. Singh with Indian National Congress leadership during a public meeting in Chandigarh',
    featured: false,
    isArchivalContext: false,
    sectorTag: 'Ward No. 35, Chandigarh',
  },
  {
    id: 'neighbourhoodVisits',
    image: STATIC_IMAGES.photo4,
    alt: 'J.J. Singh walking along a residential avenue with local residents in Chandigarh',
    featured: false,
    isArchivalContext: false,
    sectorTag: 'Sectors 48, 49, 50 & 63',
  },
  {
    id: 'communityCelebrations',
    image: STATIC_IMAGES.photo1,
    alt: 'J.J. Singh conversing with senior residents outside a neighbourhood residence in Ward No. 35',
    featured: false,
    isArchivalContext: false,
    sectorTag: 'Sectors 48, 49, 50 & 63',
  },
];
