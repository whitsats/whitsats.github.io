import type { APIRoute } from 'astro';
import { PROJECTS } from '../data/projects';
import { formatDate, getPublicPosts, postSlug, stripMarkdown } from '../utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublicPosts();

  const postEntries = posts.map((post) => ({
    type: 'post',
    title: post.data.title,
    url: `/post/${postSlug(post)}/`,
    date: formatDate(post.data.date),
    tags: post.data.tags,
    content: stripMarkdown(post.body ?? ''),
    external: false,
  }));

  const projectEntries = PROJECTS.map((project) => ({
    type: 'project',
    title: project.name,
    url: project.pagesUrl,
    badge: project.badge,
    tags: [project.id, ...project.highlights],
    content: `${project.summary} ${project.highlights.join(' ')}`,
    external: true,
  }));

  return new Response(JSON.stringify([...postEntries, ...projectEntries]), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
