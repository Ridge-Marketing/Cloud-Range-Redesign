// A v2 blog index: loads the Sanity snapshot (scripts/snapshot-news.mjs) and builds the
// paginated, filtered views. Every route calls viewPaths() so they all render the same page.
import all from './news-index.json';

export interface NewsCategory { title: string; slug: string }
export interface NewsPost {
  title:       string;
  slug:        string;
  publishedAt: string;
  excerpt:     string | null;
  author:      string | null;
  categories:  NewsCategory[] | null;
  image:       string;
  alt:         string | null;
}

export const PER_PAGE = 12;
export const NEWS_BASE = '/concept-a-v2/news';
// Mockup: only one post page exists, so every card links to it.
export const SAMPLE_POST = `${NEWS_BASE}/critical-infrastructure-cybersecurity-priorities`;

export const posts: NewsPost[] = all as NewsPost[];

const yearOf = (p: NewsPost) => p.publishedAt.slice(0, 4);

export const years = [...new Set(posts.map(yearOf))].sort().reverse().map((y) => ({
  value: y,
  count: posts.filter((p) => yearOf(p) === y).length,
}));

const catMap = new Map<string, { title: string; slug: string; count: number }>();
for (const p of posts) for (const c of p.categories ?? []) {
  const e = catMap.get(c.slug) ?? { ...c, count: 0 };
  e.count++;
  catMap.set(c.slug, e);
}
export const categories = [...catMap.values()].sort((a, b) => a.title.localeCompare(b.title));

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const pageHref = (base: string, n: number) => (n <= 1 ? base : `${base}/page/${n}`);

export interface NewsView {
  base:      string;
  total:     number;
  page:      number;
  pages:     number;
  featured?: NewsPost;   // newest post of the set, page 1 only; left out of the grid
  items:     NewsPost[];
  category?: string;     // active category slug
  year?:     string;     // active year
  label?:    string;     // name of the active filter, for the header
}

/** Every page of one listing (all posts, one category or one year). The newest post is the
 *  callout on page 1, so the grid holds the rest, PER_PAGE at a time. */
export function viewPaths(set: NewsPost[], meta: Pick<NewsView, 'base' | 'category' | 'year' | 'label'>) {
  const rest  = set.slice(1);
  const pages = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  return Array.from({ length: pages }, (_, i): NewsView & { n: number } => ({
    ...meta,
    n:        i + 1,
    total:    set.length,
    page:     i + 1,
    pages,
    featured: i === 0 ? set[0] : undefined,
    items:    rest.slice(i * PER_PAGE, (i + 1) * PER_PAGE),
  }));
}
