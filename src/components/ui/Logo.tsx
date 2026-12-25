'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useTheme } from 'next-themes';

interface LogoProps {
  className?: string;
  withSpotlight?: boolean;
  themeVariant?: 'system' | 'light' | 'dark';
}

export default function Logo({
  className = '',
  withSpotlight = false,
  themeVariant = 'system',
}: LogoProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = themeVariant === 'dark' ||
    (themeVariant === 'system' && mounted && resolvedTheme === 'dark');
  const logoSrc = isDark ? '/modcrew-dark.png' : '/modcrew-light.png';

  return (
    <div className={`relative block w-full ${className}`}>
      <Image
        src={logoSrc}
        alt="ModCrew"
        width={8526}
        height={1696}
        className="block h-auto w-full"
        priority={!withSpotlight}
      />
      {withSpotlight && (
        <Image
          src={logoSrc}
          alt=""
          aria-hidden="true"
          width={8526}
          height={1696}
          className="logo-highlight"
        />
      )}
    </div>
  );
}
