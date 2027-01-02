'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '@/components/layout/Container';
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
    'btn-glass inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 font-semibold shadow-lg transition hover:scale-[1.03] active:scale-[0.98]',
    image ? 'bg-white text-black' : 'bg-black text-white dark:bg-white dark:text-black'
  );

  return (
    <section
      className={cn(
        'relative isolate flex items-center overflow-hidden py-16 md:py-24',
        image
          ? 'min-h-[28rem] bg-black text-white md:min-h-[34rem]'
          : 'bg-gradient-to-b from-white via-gray-50 to-white dark:bg-none'
      )}
    >
      {image && (
        <>
          <picture>
            {active?.mobile_image && <source media="(max-width: 767px)" srcSet={active.mobile_image} />}
            {/* A plain img so <picture> can swap in the phone-sized banner. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
          </picture>
          <div className="absolute inset-0 -z-10" style={{ background: 'var(--scrim)' }} />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/20 via-transparent to-black/50" />
        </>
      )}

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span
            className={cn(
              'welcome-badge mb-5 inline-block rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] md:text-sm',
              image ? 'glass-on-media' : 'bg-black text-white dark:bg-white dark:text-black'
            )}
          >
            <span className="welcome-badge-text">Welcome to ModCrew</span>
          </span>
          <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl">Discover Stories That Matter</h1>
          <p
            className={cn(
              'mx-auto max-w-2xl text-lg md:text-xl',
              image ? 'text-gray-100' : 'text-gray-600 dark:text-gray-400'
            )}
          >
            Thoughtful content delivered with clarity and purpose
          </p>

          {link && (
            <div className="mt-8">
              {link.startsWith('/') ? (
                <Link href={link} className={buttonClass}>
                  {active!.button_text} <ArrowRight className="h-5 w-5" />
                </Link>
              ) : (
                <a href={link} className={buttonClass} rel="noopener noreferrer">
                  {active!.button_text} <ArrowRight className="h-5 w-5" />
                </a>
              )}
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
