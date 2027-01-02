'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import LogoTrace from './LogoTrace';

interface LogoProps {
  className?: string;
  animated?: boolean;
  themeVariant?: 'system' | 'light' | 'dark';
}

export default function Logo({
  className = '',
  animated = false,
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
        sizes="320px"
        priority
      />
      {animated && <LogoTrace />}
    </div>
  );
}
