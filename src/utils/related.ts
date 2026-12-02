import type { CollectionEntry } from 'astro:content';
import { slugify } from './slug';

export function getRelatedPosts(
  currentPost: CollectionEntry<'blog'>,
  candidatePosts: CollectionEntry<'blog'>[],
  limit = 3
): CollectionEntry<'blog'>[] {
  const currentCats = new Set((currentPost.data.categories || []).map((c) => slugify(c)));
  const currentTags = new Set((currentPost.data.tags || []).map((t) => slugify(t)));
  const currentSeriesId = currentPost.data.series?.id;
  const currentPart = currentPost.data.series?.part;

  const scored = candidatePosts
    .filter((p) => p.id !== currentPost.id)
    .map((candidate) => {
      let score = 0;

      // Boost same series (excluding direct adjacent parts already highlighted in series cards)
      if (currentSeriesId && candidate.data.series?.id === currentSeriesId) {
        const partDiff = Math.abs((candidate.data.series.part || 0) - (currentPart || 0));
        score += partDiff > 1 ? 5 : 1;
      }

      // Score shared categories
      for (const cat of candidate.data.categories || []) {
        if (currentCats.has(slugify(cat))) {
          score += 3;
        }
      }

      // Score shared tags
      for (const tag of candidate.data.tags || []) {
        if (currentTags.has(slugify(tag))) {
          score += 2;
        }
      }

      return {
        post: candidate,
        score,
        dateMs: new Date(candidate.data.date).getTime(),
      };
    });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.dateMs - a.dateMs;
  });

  return scored.slice(0, limit).map((item) => item.post);
}
