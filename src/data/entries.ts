import { getCollection, type CollectionEntry } from 'astro:content';

export const series = {
  llm: '大模型基础',
  recsys: '推荐系统基础',
  algorithms: '数据结构与算法',
  coding: '机器学习与深度学习 / ACM 输入输出',
  'recommendation-papers': '推荐系统论文',
};

export type Entry = CollectionEntry<'posts'> | CollectionEntry<'life'>;

export function newestFirst(a: Entry, b: Entry) {
  return b.data.date.getTime() - a.data.date.getTime();
}

export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort(newestFirst);
}

export async function getLife() {
  return (await getCollection('life')).sort(newestFirst);
}

export async function getArchive() {
  return [...await getLife(), ...await getPosts()].sort(newestFirst);
}

export function entryUrl(entry: Entry) {
  return `/${entry.collection}/${entry.id}/`;
}

const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' });
export function formatDate(date: Date) {
  return dateFormat.format(date);
}
