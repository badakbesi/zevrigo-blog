import React from 'react';
import { HomeHero, PostBrowser } from '@/components/site';
import { loadPosts } from '@/lib/posts';

export default function HomePage() {
  return (
    <div className="pt-10 md:pt-14 space-y-12">
      <HomeHero />
      <PostBrowser posts={loadPosts()} />
    </div>
  );
}
