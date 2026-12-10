import heroBackdrop from '../../public/images/banners/hero-editorial-backdrop.jpg';
import heroPortrait from '../../public/images/banners/jj-singh-hero-portrait.png';
import updatesFeature from '../../public/images/banners/chandigarh-updates-feature.jpg';
import navyTexture from '../../public/images/banners/navy-civic-texture.jpg';
import incEmblem from '../../public/images/branding/inc-emblem.png';

import photo1 from '../../public/images/1.jpg';
import photo2 from '../../public/images/2.jpg';
import photo3 from '../../public/images/3.jpg';
import photo4 from '../../public/images/4.jpg';

import sector48 from '../../public/images/gallery/sector-48.jpg';
import sector49 from '../../public/images/gallery/sector-49.jpg';
import sector50 from '../../public/images/gallery/sector-50.jpg';
import sector63 from '../../public/images/gallery/sector-63.jpg';

import reel1 from '../../public/images/reels/DgsQCzzpZzh.jpg';
import reel2 from '../../public/images/reels/DgrJ1eUJpyc.jpg';
import reel3 from '../../public/images/reels/DgrJSg3p8-1.jpg';
import reel4 from '../../public/images/reels/DgpxqiXJ7LN.jpg';
import reel5 from '../../public/images/reels/Dgen1Lpp-Fe.jpg';

/**
 * Centralized static ES image imports so Next.js generates automatic low-res
 * blurDataURL placeholders for every image and serves fast WebP derivatives.
 */
export const STATIC_IMAGES = {
  heroBackdrop,
  heroPortrait,
  updatesFeature,
  navyTexture,
  incEmblem,
  photo1,
  photo2,
  photo3,
  photo4,
  sector48,
  sector49,
  sector50,
  sector63,
  reel1,
  reel2,
  reel3,
  reel4,
  reel5,
} as const;
