'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface HeroBackdropProps {
  image: string;
  mobileImage?: string;
}

/**
 * Banner picture behind the welcome text. A picture shaped roughly like the
 * banner fills it. One that is much squarer or wider would lose most of itself
 * that way, so it is shown whole, over a blurred copy that fills the gaps.
 */
export default function HeroBackdrop({ image, mobileImage }: HeroBackdropProps) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [fit, setFit] = useState<'cover' | 'tall' | 'wide'>('cover');
  const [shown, setShown] = useState(image);

  const measure = useCallback(() => {
    const frame = box.current;
    const picture = img.current;
    if (!frame || !picture?.naturalWidth) return;
    const ratio = picture.naturalWidth / picture.naturalHeight / (frame.clientWidth / frame.clientHeight);
    setFit(ratio < 0.7 ? 'tall' : ratio > 1.25 ? 'wide' : 'cover');
    setShown(picture.currentSrc || picture.src);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure, image, mobileImage]);

  return (
    <div ref={box} className="hero-backdrop absolute inset-0 -z-10 overflow-hidden bg-black">
      {fit !== 'cover' && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={shown} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover blur-xl" />
      )}
      <div className={cn('absolute inset-0 flex items-center justify-center', fit === 'tall' && 'hero-fade-top pt-16 md:pt-20')}>
        <picture className="contents">
          {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage} />}
          {/* A plain img so <picture> can swap in the phone-sized banner. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={img}
            src={image}
            alt=""
            onLoad={measure}
            fetchPriority="high"
            className={cn(
              'max-w-none shrink-0',
              fit === 'cover' && 'h-full w-full object-cover',
              fit === 'tall' && 'hero-fade-sides h-full w-auto',
              fit === 'wide' && 'hero-fade-ends h-auto w-full'
            )}
          />
        </picture>
      </div>
      <div className="hero-scrim absolute inset-0" />
      <div className="hero-light absolute inset-0" />
    </div>
  );
}
