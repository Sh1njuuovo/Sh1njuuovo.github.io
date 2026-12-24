import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { entryUrl, getArchive } from '../data/entries';
import { profile } from '../data/profile';

export const GET: APIRoute = async ({ site }) => rss({
  title: profile.name,
  description: '生活随笔、技术笔记与论文精读',
  site: site!,
  items: (await getArchive()).map(entry => ({
    title: entry.data.title,
    link: entryUrl(entry),
    pubDate: entry.data.date,
    description: entry.collection === 'posts' ? entry.data.description : entry.body,
  })),
});
