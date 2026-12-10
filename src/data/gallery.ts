import type { GalleryItem } from '@/types/content';
import { STATIC_IMAGES } from '@/lib/images';

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'reel-1',
    category: 'videos',
    image: STATIC_IMAGES.reel1,
    alt: 'Ward No. 35 office inauguration banner at Sector 48A featuring J.J. Singh and MP Manish Tewari',
    title: 'Ward No. 35 Office Inauguration · Sector 48A',
    sector: 'Sector 48A, Ward No. 35',
    aspect: 'portrait',
    isVideo: true,
    videoUrl:
      'https://www.instagram.com/reel/DgsQCzzpZzh/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    embedUrl: 'https://www.instagram.com/reel/DgsQCzzpZzh/embed/',
  },
  {
    id: 'reel-2',
    category: 'videos',
    image: STATIC_IMAGES.reel2,
    alt: 'J.J. Singh speaking with residents doorstep-to-doorstep during outreach in Ward No. 35, Chandigarh',
    title: 'Door-to-Door Public Outreach in Ward No. 35',
    sector: 'Ward No. 35, Chandigarh',
    aspect: 'portrait',
    isVideo: true,
    videoUrl:
      'https://www.instagram.com/reel/DgrJ1eUJpyc/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    embedUrl: 'https://www.instagram.com/reel/DgrJ1eUJpyc/embed/',
  },
  {
    id: 'reel-3',
    category: 'videos',
    image: STATIC_IMAGES.reel3,
    alt: 'J.J. Singh warmly embracing a local resident during neighbourhood outreach in Ward No. 35',
    title: 'Warm Resident Interactions Across the Ward',
    sector: 'Ward No. 35, Chandigarh',
    aspect: 'portrait',
    isVideo: true,
    videoUrl:
      'https://www.instagram.com/reel/DgrJSg3p8-1/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    embedUrl: 'https://www.instagram.com/reel/DgrJSg3p8-1/embed/',
  },
  {
    id: 'reel-4',
    category: 'videos',
    image: STATIC_IMAGES.reel4,
    alt: 'J.J. Singh walking alongside MP Manish Tewari with Indian National Congress supporters in Chandigarh',
    title: 'Public Engagement with MP Manish Tewari',
    sector: 'Ward No. 35, Chandigarh',
    aspect: 'portrait',
    isVideo: true,
    videoUrl:
      'https://www.instagram.com/reel/DgpxqiXJ7LN/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==',
    embedUrl: 'https://www.instagram.com/reel/DgpxqiXJ7LN/embed/',
  },
  {
    id: 'reel-5',
    category: 'videos',
    image: STATIC_IMAGES.reel5,
    alt: 'J.J. Singh walking with community members and supporters along a tree-lined Chandigarh avenue',
    title: 'Nomination Day Walk & Community Support',
    sector: 'Ward No. 35, Chandigarh',
    aspect: 'portrait',
    isVideo: true,
    videoUrl:
      'https://www.instagram.com/reel/Dgen1Lpp-Fe/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==',
    embedUrl: 'https://www.instagram.com/reel/Dgen1Lpp-Fe/embed/',
  },
];
