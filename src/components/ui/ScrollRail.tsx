'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ScrollRailProps {
  children: React.ReactNode;
  /** Accessible name of the scrolling region. */
  label: string;
  className?: string;
  itemClassName?: string;
  /** Position bar and "Swipe" hint under the row. */
  showPosition?: boolean;
}

/**
 * Horizontal row that makes it obvious there is more to see: the next item
 * peeks in, a bar shows the position, and desktop gets arrows.
 * All of these disappear when everything already fits.
 */
export default function ScrollRail({
  children,
  label,
  className,
  itemClassName,
  showPosition = true,
}: ScrollRailProps) {
  const ref = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ left: false, right: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft < max - 4;
    // Re-render only when an end is reached or left; the bar is moved directly.
    setView((v) => (v.left === left && v.right === right ? v : { left, right }));
    if (thumb.current) {
      thumb.current.style.left = `${(el.scrollLeft / el.scrollWidth) * 100}%`;
      thumb.current.style.width = `${(el.clientWidth / el.scrollWidth) * 100}%`;
    }
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener('scroll', measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', measure);
    };
  }, [measure, children]);

  const page = (direction: 1 | -1) => {
    const el = ref.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  const scrollable = view.left || view.right;
  // The bar mounts after the first measurement, so position it once it exists.
  useEffect(measure, [measure, scrollable]);

  const arrow =
    'glass scroll-arrow absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border shadow-lg md:flex';

  return (
    <div>
      <div className="relative">
        <div
          ref={ref}
          role="region"
          aria-label={label}
          tabIndex={scrollable ? 0 : -1}
          className={cn('scrollbar-hide flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-2 md:gap-6', className)}
        >
          {React.Children.map(children, (child) => (
            <div className={cn('shrink-0 snap-start', itemClassName)}>{child}</div>
          ))}
        </div>

        {view.left && (
          <button type="button" onClick={() => page(-1)} className={cn(arrow, '-left-[22px]')} aria-label="Scroll left">
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        {view.right && (
          <button type="button" onClick={() => page(1)} className={cn(arrow, '-right-[22px]')} aria-label="Scroll right">
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {showPosition && scrollable && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <div className="relative h-1 w-28 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10" aria-hidden="true">
            <div ref={thumb} className="absolute inset-y-0 rounded-full bg-black dark:bg-white" />
          </div>
          <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 md:hidden">
            <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Swipe
          </span>
        </div>
      )}
    </div>
  );
}
