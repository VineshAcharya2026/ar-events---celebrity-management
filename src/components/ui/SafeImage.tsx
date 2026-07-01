import { useState, useEffect, type SyntheticEvent } from 'react';
import { cn } from '@/src/lib/utils';
import { IMAGES, type SiteImageKey } from '@/src/lib/images';
import { useSiteImage } from '@/src/lib/siteImages';

interface SafeImageProps {
  src?: string;
  /** When set, resolves the live (admin-editable) image for this key. */
  imageKey?: SiteImageKey;
  alt?: string;
  className?: string;
  fallbackSrc?: string;
  onError?: (e: SyntheticEvent<HTMLImageElement>) => void;
}

export function SafeImage({
  src,
  imageKey,
  fallbackSrc = IMAGES.placeholder,
  alt = '',
  className,
  onError,
}: SafeImageProps) {
  const resolved = useSiteImage(imageKey, src);
  const [currentSrc, setCurrentSrc] = useState(resolved || src || fallbackSrc);

  useEffect(() => {
    setCurrentSrc(resolved || src || fallbackSrc);
  }, [resolved, src, fallbackSrc]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={cn(className)}
      loading="lazy"
      decoding="async"
      onError={(e) => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
        onError?.(e);
      }}
    />
  );
}
