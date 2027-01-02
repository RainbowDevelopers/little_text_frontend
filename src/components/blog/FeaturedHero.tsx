'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Post } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { titleColorClass } from '@/lib/titleColors';
import ScrollRail from '@/components/ui/ScrollRail';

interface FeaturedHeroProps {
  posts: Post[];
}

/**
 * FeaturedHero component - Hero section with large carousel and thumbnail navigation
 * Features: Large image carousel, thumbnail scroll, click to change, smooth transitions
 */
export default function FeaturedHero({ posts }: FeaturedHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (!posts || posts.length === 0) return null;

  const activePost = posts[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % posts.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + posts.length) % posts.length);
  };

  const scrollToThumbnail = (index: number) => {
    const element = document.getElementById(`thumbnail-${index}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const handleThumbnailClick = (index: number) => {
    setActiveIndex(index);
    scrollToThumbnail(index);
  };

  return (
    <section className="relative bg-black dark:bg-transparent">
      <div className="max-w-[1920px] mx-auto">
        {/* Main Carousel */}
        <div
          className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9] overflow-hidden group"
          onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || posts.length < 2) return;
            const moved = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(moved) > 50) (moved < 0 ? handleNext : handlePrev)();
            touchStartX.current = null;
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              {/* Background Image */}
              <Image
                src={activePost.featuredImage || activePost.bannerImage || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI2MDAiIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik01ODUgMjgwSDYxNVYzMjBINTg1VjI4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHN2Zz4K'}
                alt={activePost.title}
                fill
                className="object-cover"
                priority
                sizes="100vw"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex items-end">
                <div className="w-full max-w-7xl mx-auto px-6 md:px-24 pb-14 md:pb-14 lg:pb-16">
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-3xl"
                  >
                    {/* Category */}
                    {activePost.category && (
                      <span className="inline-block px-4 py-2 glass-on-media text-white text-xs md:text-sm font-semibold uppercase tracking-wider rounded-full mb-4">
                        {activePost.category.name}
                      </span>
                    )}

                    {/* Title - Clickable */}
                    <Link href={`/posts/${activePost.slug}`}>
                      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-4 line-clamp-3 hover:text-gray-200 transition-colors cursor-pointer ${titleColorClass(activePost.titleColor, true)}`}>
                        {activePost.title}
                      </h2>
                    </Link>

                    {/* Excerpt */}
                    <p className="text-base md:text-lg text-gray-200 mb-4 md:mb-6 line-clamp-2">
                      {activePost.excerpt}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center gap-6 text-sm md:text-base text-gray-300">
                      <span>{formatDate(activePost.publishedAt)}</span>
                      {activePost.readTime && (
                        <>
                          <span>•</span>
                          <span>{activePost.readTime} min read</span>
                        </>
                      )}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          {posts.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="glass-on-media scroll-arrow absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full hidden md:flex items-center justify-center text-white transition-all opacity-70 group-hover:opacity-100 z-10"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6 md:w-7 md:h-7" />
              </button>
              <button
                onClick={handleNext}
                className="glass-on-media scroll-arrow absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full hidden md:flex items-center justify-center text-white transition-all opacity-70 group-hover:opacity-100 z-10"
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6 md:w-7 md:h-7" />
              </button>
            </>
          )}

          {/* Slide Indicators */}
          {posts.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10 md:hidden">
              {posts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeIndex
                      ? 'bg-white w-8'
                      : 'bg-white/50 hover:bg-white/75'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Thumbnail Navigation */}
        {posts.length > 1 && (
          <div className="relative bg-gradient-to-b from-gray-50 to-white dark:bg-none border-t border-gray-100 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-10">
              {/* Section Header */}
              <div className="mb-6">
                <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Featured Stories
                </p>
              </div>

              <ScrollRail label="Featured stories" itemClassName="w-[68%] sm:w-64 lg:w-72">
                {posts.map((post, index) => (
                    <button
                      key={post.id}
                      id={`thumbnail-${index}`}
                      onClick={() => handleThumbnailClick(index)}
                      className="group block text-left"
                    >
                      <div className={`relative transition-all duration-500 ${
                        index === activeIndex ? 'scale-100' : 'scale-95 opacity-60 hover:opacity-90 hover:scale-100'
                      }`}>
                        {/* Card Container */}
                        <div className="relative w-full">
                          {/* Image Container */}
                          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4">
                            <Image
                              src={post.featuredImage || post.bannerImage}
                              alt={post.title}
                              fill
                              className={`object-cover transition-all duration-500 ${
                                index === activeIndex 
                                  ? 'scale-100' 
                                  : 'scale-110 grayscale group-hover:scale-105 group-hover:grayscale-0'
                              }`}
                              sizes="(max-width: 768px) 224px, (max-width: 1024px) 256px, 288px"
                            />
                            
                            {/* Active indicator - corner ribbon */}
                            {index === activeIndex && (
                              <div className="absolute top-0 right-0">
                                <div className="relative">
                                  <div className="absolute top-4 right-4 w-3 h-3 bg-white dark:bg-black rounded-full border-2 border-black dark:border-white animate-pulse shadow-lg" />
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Content */}
                          <div className="space-y-2 px-1">
                            {/* Category Badge */}
                            {post.category && (
                              <span className={`inline-block text-[10px] md:text-xs font-bold uppercase tracking-wider px-2 py-1 rounded transition-colors duration-300 ${
                                index === activeIndex
                                  ? 'bg-black dark:bg-white text-white dark:text-black'
                                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                              }`}>
                                {post.category.name}
                              </span>
                            )}

                            {/* Title */}
                            <h3 className={`text-base font-bold line-clamp-2 leading-snug transition-colors duration-300 ${titleColorClass(post.titleColor)} ${
                              index === activeIndex
                                ? 'text-black dark:text-white'
                                : 'text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'
                            }`}>
                              {post.title}
                            </h3>

                            {/* Progress indicator */}
                            <div className="pt-2">
                              <div className={`h-1 rounded-full transition-all duration-500 ${
                                index === activeIndex 
                                  ? 'w-full bg-black dark:bg-white shadow-lg' 
                                  : 'w-0 bg-gray-200 dark:bg-gray-700 group-hover:w-1/3'
                              }`} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                ))}
              </ScrollRail>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
