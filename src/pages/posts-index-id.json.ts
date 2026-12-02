import { getCollection } from 'astro:content';
import { slugify } from '../utils/slug';

export async function GET() {
  const rawPosts = await getCollection('blog');
  const posts = rawPosts.filter((p) => (p.data.lang || 'id') === 'id');

  const sortedPosts = posts.sort((a, b) => {
    const timeA = new Date(a.data.date).getTime();
    const timeB = new Date(b.data.date).getTime();
    const dayA = new Date(a.data.date).toISOString().slice(0, 10);
    const dayB = new Date(b.data.date).toISOString().slice(0, 10);
    if (dayA !== dayB) return timeB - timeA;
    if (a.data.series && b.data.series && a.data.series.id === b.data.series.id) {
      return (a.data.series.part || 0) - (b.data.series.part || 0);
    }
    return timeB - timeA;
  });

  const payload = sortedPosts.map((post) => {
    const slug = post.id.replace(/\.mdx?$/, '');
    const primaryCategory = post.data.categories?.[0] || 'Strategi';
    const dateFormatted = new Intl.DateTimeFormat('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(post.data.date));

    return {
      slug,
      url: `/posts/${slug}/`,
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
