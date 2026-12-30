import { getCollection } from 'astro:content';

/** All posts, newest first, with undated pages last. */
export async function getPosts() {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0));
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
