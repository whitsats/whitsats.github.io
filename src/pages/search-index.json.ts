import type { APIRoute } from 'astro';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects';
import { formatDate, getPublicPosts, postSlug, stripMarkdown } from '../utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublicPosts();

  const postEntries = posts.map((post) => ({
    type: 'post',
    title: post.data.title,
    url: `/post/${postSlug(post)}/`,
    date: formatDate(post.data.date),
    tags: post.data.tags,
    content: [post.data.summary, stripMarkdown(post.body ?? '')].filter(Boolean).join(' '),
    external: false,
  }));

  const projectEntries = PROJECTS.map((project) => ({
    type: project.category === 'course' ? 'course' : 'project',
    title: project.name,
    url: project.pagesUrl,
    badge: project.meta,
    tags: [project.id, project.meta, PROJECT_CATEGORIES.find(cat => cat.id === project.category)?.label],
    content: project.summary,
    external: true,
  }));

  return new Response(JSON.stringify([...postEntries, ...projectEntries]), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
