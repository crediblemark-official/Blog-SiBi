import { getCollection } from 'astro:content';
import { slugify } from '../utils/slug';

export async function GET() {
  const rawPosts = await getCollection('blog');
  const posts = rawPosts.filter((p) => p.data.lang === 'en');

  const sortedPosts = posts.sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
  );

  const payload = sortedPosts.map((post) => {
    const slug = post.id.replace(/^en\//, '').replace(/\.mdx?$/, '');
    const primaryCategory = post.data.categories?.[0] || 'Strategy';
    const dateFormatted = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(post.data.date));

    return {
      slug,
      url: `/en/posts/${slug}/`,
      title: post.data.title,
      description: post.data.description,
      author: post.data.author || 'Zain Afton Jalaluddin',
      image: post.data.image || '/images/posts/creator-commerce-cover.svg',
      dateISO: new Date(post.data.date).toISOString(),
      dateFormatted,
      primaryCategory,
      primaryCategorySlug: slugify(primaryCategory),
      categories: post.data.categories || [],
      seriesPart: post.data.series?.part ?? null,
    };
  });

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
