import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  OnDestroy,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Product, ProductVariation } from '@core/models';
import { PageTitleService } from '@core/services/page-title.service';
import { SeoService, SITE_ORIGIN } from '@core/services/seo.service';
import { ProductService } from '@core/services/product.service';
import { discountPercent, isVariable } from '@core/utils/product.utils';
import { categoryLink } from '@core/utils/category.utils';
import { ProductCardComponent } from '@shared/components/product-card/product-card.component';
import { SectionTitleComponent } from '@shared/components/section-title/section-title.component';
import { breadcrumbCategorySlug, variationDiscount } from './product-detail.utils';
import { ProductGalleryComponent } from './product-gallery/product-gallery.component';
import { ProductSummaryComponent } from './product-summary/product-summary.component';
import { ProductTabsComponent } from './product-tabs/product-tabs.component';

/**
 * /product/:slug – the single product page (original: `product/<slug>/index.html`, Elementor template 3126).
 *
 *   breadcrumb (Home › category › product) · gallery | summary · tabs (Description / Additional information / Reviews)
 *   · "Featured products - Related products" heading + the related products.
 *
 * The page resolves the product and owns the one piece of state the two columns share: the chosen variation (its image
 * goes to the gallery, its discount to the badge). An unknown slug shows the 404 page without changing the URL.
 */
@Component({
  selector: 'app-product-detail-page',
  imports: [
    RouterLink,
    ProductGalleryComponent,
    ProductSummaryComponent,
    ProductTabsComponent,
    ProductCardComponent,
    SectionTitleComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss',
})
export class ProductDetailComponent implements OnDestroy {
  /** Route param `:slug` (bound by `withComponentInputBinding`). */
  readonly slug = input<string>();

  private readonly catalog = inject(ProductService);
  private readonly router = inject(Router);
  private readonly pageTitle = inject(PageTitleService);
  private readonly seo = inject(SeoService);

  private readonly product = computed<Product | undefined>(() => {
    const slug = this.slug();
    return slug ? this.catalog.bySlug(slug) : undefined;
  });

  /** Router link for a category (short /furniture, /curtains, /marble where one exists). */
  protected readonly categoryLink = categoryLink;

  /**
   * Everything the template needs for the current product – as a list with 0 or 1 entries. `@for … track product.id`
   * then throws the whole view away and builds a new one when the route changes from one product to another, so the
   * chosen options, quantity, active tab, gallery position, lightbox and the local reviews never leak between products.
   */
  protected readonly views = computed(() => {
    const product = this.product();
    if (!product) {
      return [];
    }
    const categorySlug = breadcrumbCategorySlug(product);
    return [
      {
        product,
        category: categorySlug ? this.catalog.categoryBySlug(categorySlug) : undefined,
        related: this.catalog.related(product, 3),
        guides: guideLinks(product),
      },
    ];
  });

  /** Variation chosen in the summary (null = none); starts empty for every product. */
  protected readonly variation = linkedSignal<Product | undefined, ProductVariation | null>({
    source: this.product,
    computation: () => null,
  });

  /**
   * "17% OFF": the discount of the chosen variation – of the first one until a choice is made (like the original) –
   * or of the product itself. No badge when the product is not on sale.
   */
  protected readonly badge = computed(() => {
    const product = this.product();
    if (!product) {
      return null;
    }
    const percent = isVariable(product)
      ? variationDiscount(this.variation() ?? product.variations![0])
      : discountPercent(product);
    return percent > 0 ? `${percent}% OFF` : null;
  });

  ngOnDestroy(): void {
    this.seo.clearJsonLd();
  }

  constructor() {
    effect(() => {
      const slug = this.slug();
      const product = this.product();
      if (product) {
        this.pageTitle.set(product.name, {
          description: product.excerpt,
          image: product.images[0],
          imageWidth: 1200,
          imageHeight: 1200,
          imageAlt: `${product.name} by Humble Home in Dubai`,
          jsonLd: [
            {
              '@type': 'Product',
              name: product.name,
              description: product.excerpt,
              image: SITE_ORIGIN + '/' + product.images[0].replace(/^[/]/, ''),
              url: SITE_ORIGIN + '/product/' + product.slug,
              category: this.views()[0]?.category?.name ?? product.categories[0],
              ...(product.sku ? { sku: product.sku } : {}),
              brand: { '@type': 'Brand', name: 'Humble Home' },
              // Same "From AED" starting price shown on the page; final price by size/fabric/finish.
              ...(product.price
                ? {
                    offers: {
                      '@type': 'AggregateOffer',
                      priceCurrency: 'AED',
                      lowPrice: product.price,
                      url: SITE_ORIGIN + '/product/' + product.slug,
                      seller: { '@type': 'Organization', name: 'Humble Home' },
                    },
                  }
                : {}),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN + '/' },
                ...(this.views()[0]?.category
                  ? [
                      {
                        '@type': 'ListItem',
                        position: 2,
                        name: this.views()[0]!.category!.name,
                        item:
                          SITE_ORIGIN +
                          (Array.isArray(categoryLink(this.views()[0]!.category!.slug))
                            ? '/' +
                              (categoryLink(this.views()[0]!.category!.slug) as string[]).join('/')
                            : (categoryLink(this.views()[0]!.category!.slug) as string)),
                      },
                    ]
                  : []),
                {
                  '@type': 'ListItem',
                  position: this.views()[0]?.category ? 3 : 2,
                  name: product.name,
                  item: SITE_ORIGIN + '/product/' + product.slug,
                },
              ],
            },
          ],
        });
      } else if (slug !== undefined) {
        // unknown product: render the 404 page in place (the address bar keeps the requested URL)
        void this.router.navigateByUrl('/404', { skipLocationChange: true });
      }
    });
  }
}

/** Internal links from a product to its service collection, relevant blog guides and the shop. */
function guideLinks(product: Product): { label: string; href: string }[] {
  const name = product.name.toLowerCase();
  const cats = product.categories;
  const locations = { label: 'Visit us at Dragon Mart 2, International City', href: '/our-locations' };
  if (cats.includes('curtains')) {
    return [
      { label: 'Made-to-measure curtains in Dubai', href: '/curtains' },
      { label: 'Curtains guide: fabric, heading and measuring', href: '/blog/made-to-measure-curtains-dubai' },
      { label: 'Bespoke furniture in Dubai', href: '/furniture' },
      locations,
    ];
  }
  if (cats.includes('marble')) {
    return [
      { label: 'Marble furniture and natural stone in Dubai', href: '/marble' },
      { label: 'Custom marble furniture guide', href: '/blog/custom-marble-furniture-dubai' },
      name.includes('coffee')
        ? { label: 'Custom coffee tables in Dubai', href: '/blog/custom-coffee-tables-dubai' }
        : { label: 'Custom dining tables in Dubai', href: '/blog/custom-dining-tables-dubai' },
      locations,
    ];
  }
  const guide = name.includes('majlis')
    ? { label: 'Custom majlis seating in Dubai', href: '/blog/custom-majlis-seating-dubai' }
    : name.includes('bed')
      ? { label: 'Custom beds in Dubai', href: '/blog/custom-beds-dubai' }
      : name.includes('dining')
        ? { label: 'Custom dining tables in Dubai', href: '/blog/custom-dining-tables-dubai' }
        : name.includes('coffee')
          ? { label: 'Custom coffee tables in Dubai', href: '/blog/custom-coffee-tables-dubai' }
          : { label: 'Custom sofa guide: size, fabric and shape', href: '/blog/custom-sofa-dubai-choosing-size-fabric-shape' };
  return [
    { label: 'Bespoke furniture in Dubai', href: '/furniture' },
    guide,
    { label: 'Made-to-measure curtains in Dubai', href: '/curtains' },
    { label: 'Marble furniture and natural stone in Dubai', href: '/marble' },
    locations,
  ];
}
