import { getCollection } from 'astro:content';
import { getPosts } from '@luport/site-kit/devlog';
import { devlogFeed } from '@luport/site-kit/rss';
import { copy } from '../../data/copy.ts';

export async function GET(context) {
  return devlogFeed(context, getPosts(await getCollection('devlog'), 'en'), {
    title: copy.en.feedTitle,
    description: copy.en.feedDescription,
    base: import.meta.env.BASE_URL,
    lang: 'en',
  });
}
