import { getCollection } from 'astro:content';

/** All posts, newest first, with undated pages last. Drafts are left out of the live site. */
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0));
}

/** "13 Aug 2024", or "June 2024" for posts marked monthOnly. */
export const formatDate = ({ date, monthOnly }: { date?: Date; monthOnly: boolean }) =>
  date!.toLocaleDateString('en-GB', { ...(monthOnly ? { month: 'long' } : { day: 'numeric', month: 'short' }), year: 'numeric', timeZone: 'UTC' });

/** The same date for the page's <time> tag: 2024-08-13, or 2024-06. */
export const isoDate = ({ date, monthOnly }: { date?: Date; monthOnly: boolean }) =>
  date!.toISOString().slice(0, monthOnly ? 7 : 10);
