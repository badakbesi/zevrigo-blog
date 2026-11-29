import React from 'react';
import { FeaturedPost, HomeHero, PostList } from '@/components/site';
import { loadPosts, splitFeatured } from '@/lib/posts';

export default function HomePage() {
  const { featured, rest } = splitFeatured(loadPosts());
  return (
    <div className="pt-10 md:pt-14 space-y-12">
      <HomeHero />
      {featured && <FeaturedPost post={featured} />}
      {rest.length > 0 && <PostList posts={rest} />}
    </div>
  );
}
