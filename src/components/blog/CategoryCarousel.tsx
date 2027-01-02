'use client';

import React from 'react';
import { Post } from '@/lib/types';
import ScrollRail from '@/components/ui/ScrollRail';
import PostCard from './PostCard';

interface CategoryCarouselProps {
  posts: Post[];
  categorySlug?: string;
  label?: string;
}

export default function CategoryCarousel({ posts, categorySlug, label }: CategoryCarouselProps) {
  if (!posts || posts.length === 0) {
    return null;
  }

  const variant = categorySlug === 'explore' ? 'explore' : categorySlug === 'heroes' ? 'hero' : 'default';

  return (
    <ScrollRail
      label={label || `${categorySlug || 'More'} articles`}
      // Under 100% on phones so the next card peeks in.
      itemClassName="w-[82%] sm:w-[46%] lg:w-[calc(33.333%-16px)]"
    >
      {posts.map((post) => (
        <PostCard key={post.id} post={post} variant={variant} />
      ))}
    </ScrollRail>
  );
}
