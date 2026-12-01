/**
 * Router link for a catalog category.
 *
 * Furniture, curtains and marble have their own short pages (`/furniture`, `/curtains`, `/marble` — see the
 * 301 redirects in vercel.json), so link straight to those instead of the duplicate `/product-category/:slug`
 * address. Every other category keeps its `/product-category/:slug` page.
 */
const SHORT_CATEGORY_URLS: Readonly<Record<string, string>> = {
  furniture: '/furniture',
  curtains: '/curtains',
  marble: '/marble',
};

export function categoryLink(slug: string): string | string[] {
  return SHORT_CATEGORY_URLS[slug] ?? ['/product-category', slug];
}
