// Snapshots the published news posts from Sanity (public dataset, no token) into
// src/data/news-index.json for the A v2 blog index. Run: node scripts/snapshot-news.mjs
import fs from 'fs';

const groq = `*[_type=="newsItem" && !(_id in path("drafts.**"))]|order(publishedAt desc){title,"slug":slug.current,publishedAt,excerpt,"author":author->name,"categories":categories[]->{title,"slug":slug.current},"image":featuredImage.asset->url,"alt":featuredImage.alt,"lqip":featuredImage.asset->metadata.lqip}`;
const url  = `https://esnz79za.apicdn.sanity.io/v2026-12-01/data/query/production?query=${encodeURIComponent(groq)}`;
const out  = new URL('../src/data/news-index.json', import.meta.url);

const res = await fetch(url);
if (!res.ok) throw new Error(`Sanity responded ${res.status}`);
let { result } = await res.json();

let json = JSON.stringify(result);
if (json.length > 400_000) {
  result = result.map(({ lqip, ...rest }) => rest);
  json   = JSON.stringify(result);
  console.log('Dropped lqip to keep the file small.');
}
fs.writeFileSync(out, JSON.stringify(result, null, 1) + '\n');
console.log(`${result.length} posts, ${(json.length / 1024).toFixed(0)} KB`);
