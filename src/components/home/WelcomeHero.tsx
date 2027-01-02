'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '@/components/layout/Container';
import HeroBackdrop from '@/components/home/HeroBackdrop';
import LogoLettering from '@/components/home/LogoLettering';
import { homeHeroAPI } from '@/lib/api';
import { HomeHero } from '@/lib/types';
import { cn } from '@/lib/utils';

/**
 * Welcome text at the top of the home page, over the banner uploaded in the admin.
 * Without a banner it looks like the plain gradient hero.
 */
export default function WelcomeHero() {
  const [hero, setHero] = useState<HomeHero | null>(null);

  useEffect(() => {
    homeHeroAPI.get().then(setHero).catch((err) => console.error('Error loading banner:', err));
  }, []);

  const active = hero?.is_active ? hero : null;
  const image = active?.image || active?.mobile_image;
  const link = active?.button_text && active.button_link ? active.button_link : null;
  const buttonClass = cn(
    'hero-button inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold md:text-sm uppercase tracking-[0.1em] shadow-lg transition hover:scale-[1.03] active:scale-[0.98]',
    image ? 'bg-white text-black' : 'bg-black text-white dark:bg-white dark:text-black'
  );

  return (
    <section
      className={cn(
        'relative isolate flex items-center overflow-hidden py-16 md:py-24',
        image
          ? 'hero-media -mt-16 min-h-[36rem] pb-36 pt-32 text-white md:-mt-20 md:min-h-[46rem] md:pb-52 md:pt-44'
          : 'bg-gradient-to-b from-white via-gray-50 to-white dark:bg-none'
      )}
    >
      {image && (
        <HeroBackdrop image={image} mobileImage={active?.mobile_image} />
      )}

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-6xl text-center"
        >
          <span
            className={cn(
              'welcome-badge mb-5 inline-block rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] md:text-sm',
              image ? 'glass-on-media' : 'bg-black text-white dark:bg-white dark:text-black'
            )}
          >
            <span className="welcome-badge-text">Welcome to ModCrew.in</span>
          </span>
          <h1 className="mb-5">
            <LogoLettering text="Automotive Lifestyle" />
          </h1>
          {/* Tagline in spaced capitals; the red dot and rules echo the logo's line. */}
          <p
            className={cn(
              'flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.28em] sm:text-sm md:gap-x-4 md:text-base',
              image ? 'text-white' : 'text-gray-700 dark:text-gray-200'
            )}
          >
            <span aria-hidden="true" className="hidden h-px w-14 bg-gradient-to-r from-transparent to-[#eb1f27] md:block" />
            <span className="whitespace-nowrap">One Community<span className="sr-only">.</span></span>
            <span aria-hidden="true" className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-[#eb1f27] sm:block" />
            <span className="whitespace-nowrap">Endless Horsepower</span>
            <span aria-hidden="true" className="hidden h-px w-14 bg-gradient-to-l from-transparent to-[#eb1f27] md:block" />
          </p>

          {link && (
            <div className="mt-8">
              {link.startsWith('/') ? (
                <Link href={link} className={buttonClass}>
                  {active!.button_text} <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <a href={link} className={buttonClass} rel="noopener noreferrer">
                  {active!.button_text} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
