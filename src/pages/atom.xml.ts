import type { APIRoute } from 'astro';
import { SITE } from '../config';
import { getChronologicalPublicPosts, getExcerpt, postSlug } from '../utils/posts';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const posts = await getChronologicalPublicPosts();
  const updated = posts[0]?.data.date.toISOString() ?? new Date().toISOString();

  const entries = posts
    .map((post) => {
      const url = `${SITE.url}/post/${postSlug(post)}/`;
      const summary = getExcerpt(post, 220);
      return `  <entry>
    <title>${escapeXml(post.data.title)}</title>
    <id>${escapeXml(url)}</id>
    <link href="${escapeXml(url)}" />
    <updated>${post.data.date.toISOString()}</updated>
    <summary type="text">${escapeXml(summary)}</summary>
  </entry>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(SITE.title)}</title>
  <subtitle>${escapeXml(SITE.subtitle)}</subtitle>
  <link href="${SITE.url}/atom.xml" rel="self" />
  <link href="${SITE.url}/" />
  <id>${SITE.url}/</id>
  <updated>${updated}</updated>
  <author>
    <name>${escapeXml(SITE.author)}</name>
  </author>
${entries}
</feed>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/atom+xml; charset=utf-8',
    },
  });
};
