import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { getAllSeries } from '../utils/series';
import { CATEGORY_NAMES_ID, CATEGORY_NAMES_EN } from '../utils/categories';

export async function GET(context: APIContext) {
  const siteUrl = (context.site ? context.site.toString() : 'https://blog.situsbisnis.com').replace(/\/$/, '');
  const allPosts = await getCollection('blog');

  const idPosts = allPosts
    .filter((p) => (p.data.lang || 'id') === 'id')
    .sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime());

  const enPosts = allPosts
    .filter((p) => p.data.lang === 'en')
    .sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime());

  const idSeries = getAllSeries(idPosts);
  const enSeries = getAllSeries(enPosts);

  const lines: string[] = [
    '# Blog SiBi — Publikasi Resmi SitusBisnis',
    '> Sumber panduan, riset strategis, dan analisis komprehensif seputar creator commerce, monetisasi produk digital, dan arsitektur bisnis online di Indonesia (tersedia dalam Bahasa Indonesia dan English).',
    '',
    '## Entitas & Otoritas Penerbit',
    `- Nama Publikasi: Blog SiBi (${siteUrl})`,
    '- Entitas Resmi: PT HORIZON DIGITAL INDONESIA',
    '- Platform Utama: SitusBisnis (https://situsbisnis.com)',
    '- Kontributor Penulis: Zain Afton Jalaluddin (https://id.linkedin.com/in/m-zain-afton-jalaludin-179880386) & Tim Redaksi Blog SiBi',
    `- Profil & Kebijakan Editorial: ${siteUrl}/tentang/ (ID) | ${siteUrl}/en/about/ (EN)`,
    '- Fokus Wilayah: Indonesia (ID) & Asia Tenggara',
    '- Topik Utama: Creator Economy, Monetisasi Produk Digital, Sales Funnel, Checkout Terpadu (QRIS & Virtual Account), B2B Digital Assets, Audience Growth, Email Marketing.',
    '',
    '## Kategori Utama (Bahasa Indonesia)',
    ...Object.entries(CATEGORY_NAMES_ID).map(
      ([slug, name]) => `- [${name}](${siteUrl}/kategori/${slug}/)`
    ),
    '',
    '## Main Categories (English)',
    ...Object.entries(CATEGORY_NAMES_EN)
      .filter(([slug]) => slug !== 'sales-funnels')
      .map(([slug, name]) => `- [${name}](${siteUrl}/en/kategori/${slug}/)`),
    '',
    `## Seri Panduan & Masterclass (${idSeries.length} Seri ID)`,
    ...idSeries.map((s) => {
      const firstSlug = s.posts[0]?.id.replace(/\.mdx?$/, '');
      return `- [${s.name}](${siteUrl}/seri/${s.id}/) (${s.posts.length} bagian) — Mulai: ${siteUrl}/posts/${firstSlug}/`;
    }),
    '',
    `## Structured Playbook Series (${enSeries.length} EN Series)`,
    ...enSeries.map((s) => {
      const firstSlug = s.posts[0]?.id.replace(/^en\//, '').replace(/\.mdx?$/, '');
      return `- [${s.name}](${siteUrl}/en/posts/${firstSlug}/) (${s.posts.length} parts)`;
    }),
    '',
    `## Seluruh Artikel Bahasa Indonesia (${idPosts.length} Artikel)`,
    ...idPosts.map((p) => {
      const slug = p.id.replace(/\.mdx?$/, '');
      return `- [${p.data.title}](${siteUrl}/posts/${slug}/): ${p.data.description}`;
    }),
    '',
    `## All English Articles (${enPosts.length} Articles)`,
    ...enPosts.map((p) => {
      const slug = p.id.replace(/^en\//, '').replace(/\.mdx?$/, '');
      return `- [${p.data.title}](${siteUrl}/en/posts/${slug}/): ${p.data.description}`;
    }),
    '',
    '## Metadata & Sindikasi',
    `- Konteks Lengkap Markdown (Full Text): ${siteUrl}/llms-full.txt`,
    `- Sitemap XML: ${siteUrl}/sitemap-index.xml`,
    `- RSS Feed (ID): ${siteUrl}/rss.xml`,
    `- RSS Feed (EN): ${siteUrl}/en/rss.xml`,
    `- Indeks Kategori: ${siteUrl}/kategori/`,
    `- Indeks Seri: ${siteUrl}/seri/`,
    `- Indeks Tag (ID): ${siteUrl}/tags/`,
    `- Tag Index (EN): ${siteUrl}/en/tags/`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
