// True-404 routing middleware (2026-12-26).
// Vercel's Angular preset serves the prerendered homepage with HTTP 200 for
// every unknown URL (soft-404), even with no catch-all rewrite in
// vercel.json and "framework": null. This middleware allows known pages,
// dynamic slug patterns, client routes and every vercel.json redirect
// source, and returns the branded /404.html with a real 404 status for
// anything else (old WordPress URLs, wp-admin, author archives, typos).
// NOTE: when adding a new static page or a vercel.json redirect, add its
// path to ALLOW below. New blog/product/category slugs need no change
// (pattern-allowed; unknown slugs still show the in-app NotFound page).
const ALLOW = new Set([
  "/",
  "/404.html",
  "/about",
  "/about-us",
  "/about/",
  "/agents.txt",
  "/ar",
  "/blog",
  "/cancellation-policy",
  "/cancellation-policy/",
  "/cart",
  "/checkout",
  "/contact",
  "/contact-us",
  "/contact/",
  "/curtains",
  "/custom-majlis-dubai",
  "/delivery-policy",
  "/delivery-policy/",
  "/faqs",
  "/feed",
  "/feed/",
  "/furniture",
  "/furniture-care-guides",
  "/furniture-care-guides/",
  "/holiday-home-furnishing-dubai",
  "/home",
  "/home-styling-tips",
  "/home-styling-tips/",
  "/home/",
  "/hotel-furniture-dubai",
  "/index.csr.html",
  "/index.html",
  "/llms.txt",
  "/locations",
  "/locations/",
  "/login",
  "/login/",
  "/lost-password",
  "/lost-password/",
  "/marble",
  "/modern-interior-trends",
  "/modern-interior-trends/",
  "/my-account",
  "/my-account/customer-logout",
  "/my-account/customer-logout/",
  "/my-account/downloads",
  "/my-account/downloads/",
  "/my-account/edit-account",
  "/my-account/edit-account/",
  "/my-account/edit-address",
  "/my-account/edit-address/",
  "/my-account/lost-password",
  "/my-account/orders",
  "/my-account/orders/",
  "/our-locations",
  "/privacy-policy",
  "/privacy-policy/",
  "/product-category/bedroom-furniture",
  "/product-category/bedroom-furniture/",
  "/product-category/bedroom-furniture/bed-sets",
  "/product-category/bedroom-furniture/bed-sets/",
  "/product-category/bedroom-furniture/beds",
  "/product-category/bedroom-furniture/beds/",
  "/product-category/center-tables",
  "/product-category/center-tables/",
  "/product-category/curtains",
  "/product-category/curtains/",
  "/product-category/furniture",
  "/product-category/furniture/",
  "/product-category/marble",
  "/product-category/marble/",
  "/product-category/sofa",
  "/product-category/sofa/",
  "/product-category/uncategorized",
  "/product-category/uncategorized/",
  "/product/houston-bed-set",
  "/product/houston-bed-set/",
  "/product/houston-sofa-set",
  "/product/houston-sofa-set/",
  "/product/modern-linen-fabric-sofa",
  "/product/modern-linen-fabric-sofa/",
  "/product/multi-purpose-shelf",
  "/product/multi-purpose-shelf/",
  "/product/wooden-coffee-table-2",
  "/product/wooden-coffee-table-2/",
  "/products",
  "/products/",
  "/refunds-returns-policy",
  "/refunds-returns-policy/",
  "/register",
  "/register/",
  "/robots.txt",
  "/shop",
  "/sitemap.xml",
  "/space-saving-ideas",
  "/space-saving-ideas/",
  "/terms-and-conditions",
  "/terms-and-conditions/",
  "/terms-conditions",
  "/terms-conditions/",
  "/testimonials",
  "/wishlist",
  "/wishlist/",
  "/wooden-furniture-shop-in-abbottabad",
  "/wooden-furniture-shop-in-abbottabad/"
]);
// Blog/product slugs stay pattern-allowed (daily blog posts, admin-added
// products). Stable slug sets are listed exactly so unknown ones 404 too.
const PATTERNS = [
  "^/admin(/.*)?$",
  "^/product/[^/]+/?$",
  "^/blog/[^/]+/?$",
  "^/product-category/(bedroom|dining-room|living-room|luxury-collection|office-furniture)/?$",
  "^/brand/humble-home/?$",
  "^/category/uncategorized/?$",
  "^/tag/(luxury|performance|quality)/?$",
  "^/policy/(privacy-policy|terms-conditions|cancellation-policy|delivery-policy|refunds-returns-policy)/?$",
  "^/(shop|blog)/page/[^/]+/?$",
  "^/(product-category|category|tag|brand)/[^/]+/page/[^/]+/?$",
].map((p) => new RegExp(p));
let cached404 = null;

export default async function middleware(request) {
  const url = new URL(request.url);
  const path = url.pathname;
  if (ALLOW.has(path) || ALLOW.has(path.replace(/\/$/, ''))) return;
  if (PATTERNS.some((re) => re.test(path))) return;
  if (!cached404) {
    try {
      const res = await fetch(new URL('/404.html', url.origin));
      if (res.ok) cached404 = await res.text();
    } catch { /* fall through to plain body */ }
  }
  return new Response(cached404 ?? '404 - Page not found', {
    status: 404,
    headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex' },
  });
}

export const config = {
  matcher: ['/((?!assets/|_vercel/|.*\\.(?:js|css|png|jpe?g|webp|svg|ico|woff2?|ttf|mp4|pdf|txt|xml|json|map)$).*)'],
};
