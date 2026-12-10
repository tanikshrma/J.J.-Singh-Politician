'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { ImageOff } from 'lucide-react';

interface SafeImageProps extends ImageProps {
  fallbackLabel?: string;
}

function hasBlurData(src: ImageProps['src']): boolean {
  return (
    typeof src === 'object' &&
    src !== null &&
    'blurDataURL' in src &&
    Boolean((src as { blurDataURL?: string }).blurDataURL)
  );
}

/**
 * Wraps Next.js <Image> with automatic blur-up preview for static imports,
 * smooth progressive blur-to-sharp transition, and graceful error fallback.
 */
export default function SafeImage({
  fallbackLabel,
  alt,
  className = '',
  quality = 78,
  placeholder,
  src,
  onLoad,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full min-h-[120px] bg-[#ECEAE4] text-[#5A626A] flex flex-col items-center justify-center p-4 text-center"
        role="img"
        aria-label={alt || fallbackLabel || 'Image unavailable'}
      >
        <ImageOff className="w-6 h-6 text-[#0B4F24]/45" aria-hidden="true" />
        {(fallbackLabel || alt) && (
          <span className="mt-2 text-xs max-w-[220px] line-clamp-2">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  const resolvedPlaceholder =
    placeholder ?? (hasBlurData(src) ? 'blur' : 'empty');

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      quality={quality}
      placeholder={resolvedPlaceholder}
      referrerPolicy="no-referrer"
      className={`${className} transition-[filter,transform] duration-300 ease-out ${
        isLoaded ? 'blur-0' : 'blur-[6px] scale-[1.02]'
      }`}
      onLoad={(e) => {
        setIsLoaded(true);
        onLoad?.(e);
      }}
      onError={() => setHasError(true)}
    />
  );
}
