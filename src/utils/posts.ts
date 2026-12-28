import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

const TAG_SLUG_MAP: Record<string, string> = {
  '开源项目': 'open-projects',
  '笔记仓库': 'note-repos',
  '前端': 'frontend',
  '后端': 'backend',
  'Java': 'java',
  'AI': 'ai',
  'AI Agent': 'ai-agent',
  '工具': 'tools',
  '随记': 'notes',
};

export function tagToSlug(tag: string): string {
  if (TAG_SLUG_MAP[tag]) return TAG_SLUG_MAP[tag];
  const ascii = tag
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return ascii || encodeURIComponent(tag);
}

export function postSlug(post: PostEntry): string {
  return post.id.replace(/\.md$/, '');
}

// Keep the post's calendar date stable on both GitHub Actions (UTC) and local builds.
const dateFormatter = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' });

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

export function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^>\s*\[![A-Z]+\]\s*/gim, '')
    .replace(/^[#>*\-\d.]+\s+/gm, '')
    .replace(/\|/g, ' ')
    .replace(/[*_~]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getExcerpt(post: PostEntry, maxLen = 130): string {
  if (post.data.summary) return post.data.summary;
  const body = post.body ?? '';
  const moreIdx = body.indexOf('<!-- more -->');
  const source = moreIdx >= 0 ? body.slice(0, moreIdx) : body;
  const plain = stripMarkdown(source);
  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen).trim()}…`;
}

export function getReadingStats(body = ''): { words: number; minutes: number } {
  const plain = stripMarkdown(body);
  const cjkCount = (plain.match(/[\u4e00-\u9fa5]/g) || []).length;
  const latinWords = (plain.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length;
  const total = cjkCount + latinWords;
  const minutes = Math.max(1, Math.ceil(total / 350));
  return { words: total, minutes };
}

export async function getAllPublishedPosts(): Promise<PostEntry[]> {
  const all = await getCollection('posts', ({ data }) => data.published !== false);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getPublicPosts(): Promise<PostEntry[]> {
  const all = await getAllPublishedPosts();
  return all
    .filter((p) => !p.data.unlisted && !p.data.isPage)
    .sort((a, b) => {
      if (a.data.pinned !== b.data.pinned) return a.data.pinned ? -1 : 1;
      return b.data.date.getTime() - a.data.date.getTime();
    });
}

export async function getChronologicalPublicPosts(): Promise<PostEntry[]> {
  const all = await getAllPublishedPosts();
  return all
    .filter((p) => !p.data.unlisted && !p.data.isPage)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getAllTags(): Promise<Array<{ name: string; slug: string; count: number }>> {
  const posts = await getPublicPosts();
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      map.set(tag, (map.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, slug: tagToSlug(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}
