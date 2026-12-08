# Blog drafts

Draft posts for the Humble Home blog. These files are **not imported anywhere** —
`BlogService` reads only `../blog.data.ts` — so nothing here can go live until a
draft is reviewed, approved and moved into `BLOG_POSTS` in `blog.data.ts`.

Rules followed in these drafts (same as the live posts): no invented prices, lead
times, project names, client names or reviews. Prices are always by written
quotation after a free consultation and measurement.

## Drafts in this folder

- `custom-furniture-buying-guide-dubai.draft.ts` — Custom Furniture Buying Guide in Dubai
- `curtains-buying-guide-dubai.draft.ts` — Curtains Buying Guide in Dubai

To publish one: copy its `BlogPost` object into `BLOG_POSTS` in `../blog.data.ts`
(newest first), keep the slug, and check the post renders at `/blog/<slug>`.
