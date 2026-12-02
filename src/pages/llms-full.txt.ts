import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

function cleanMarkdownBody(body: string): string {
  return body
    // Replace verbose mermaid diagrams with a short placeholder note
    .replace(/```mermaid[\s\S]*?```/g, '[Diagram alur tersedia pada versi web]')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export async function GET(context: APIContext) {
  const siteUrl = (context.site ? context.site.toString() : 'https://blog.situsbisnis.com').replace(/\/$/, '');
  const allPosts = await getCollection('blog');

  const sortedPosts = allPosts.sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
  );

  const chunks: string[] = [
    '# Blog SiBi — Full Knowledge Index (llms-full.txt)',
    `Source: ${siteUrl}`,
    'Publisher: PT HORIZON DIGITAL INDONESIA (SitusBisnis - https://situsbisnis.com)',
    'Contributors: Zain Afton Jalaluddin & Blog SiBi Editorial Team',
    `Total Articles: ${sortedPosts.length}`,
    '',
    '========================================================================',
    '',
  ];

  for (const post of sortedPosts) {
    const isEn = post.data.lang === 'en';
    const slug = isEn
      ? post.id.replace(/^en\//, '').replace(/\.mdx?$/, '')
      : post.id.replace(/\.mdx?$/, '');
    const url = isEn ? `${siteUrl}/en/posts/${slug}/` : `${siteUrl}/posts/${slug}/`;
    const dateStr = new Date(post.data.date).toISOString().slice(0, 10);

    chunks.push(`## ${post.data.title}`);
    chunks.push(`URL: ${url}`);
    chunks.push(`Language: ${isEn ? 'en' : 'id'} | Date: ${dateStr} | Author: ${post.data.author || 'Zain Afton Jalaluddin'}`);
    if (post.data.categories?.length) {
      chunks.push(`Categories: ${post.data.categories.join(', ')}`);
    }
    chunks.push(`Summary: ${post.data.description}`);
    if (post.data.keyTakeaway) {
      chunks.push('');
      chunks.push(`Key Takeaway: ${post.data.keyTakeaway}`);
    }
    chunks.push('');
    chunks.push(cleanMarkdownBody(post.body || ''));
    if (post.data.faqs?.length) {
      chunks.push('');
      chunks.push('### FAQ');
      for (const f of post.data.faqs) {
        chunks.push(`- **${f.question}** ${f.answer}`);
      }
    }
    chunks.push('');
    chunks.push('------------------------------------------------------------------------');
    chunks.push('');
  }

  return new Response(chunks.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
