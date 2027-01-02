import React from 'react';

interface HeroBackdropProps {
  image: string;
  mobileImage?: string;
}

/** Banner picture behind the welcome text, filling the full width of the screen. */
export default function HeroBackdrop({ image, mobileImage }: HeroBackdropProps) {
  return (
    <div className="hero-backdrop absolute inset-0 -z-10 overflow-hidden bg-black">
      <picture>
        {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage} />}
        {/* A plain img so <picture> can swap in the phone-sized banner. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <div className="hero-scrim absolute inset-0" />
      <div className="hero-light absolute inset-0" />
    </div>
  );
}
