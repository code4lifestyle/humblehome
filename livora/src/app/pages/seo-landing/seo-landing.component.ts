import { ChangeDetectionStrategy, Component, computed, inject, input, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '@core/services/seo.service';
import { AccordionComponent } from '@shared/components/accordion/accordion.component';
import {
  PageHeaderComponent,
  PageHeaderCrumb,
} from '@shared/components/page-header/page-header.component';
import { SEO_LANDING_PAGES } from './seo-landing.data';

/**
 * Keyword landing pages sharing one layout (PageHeader banner + article + FAQ accordion):
 * /custom-majlis-dubai, /holiday-home-furnishing-dubai, /hotel-furniture-dubai and /ar.
 * Route `data.page` selects the content; title/meta/canonical/hreflang come from the
 * route definition via LivoraTitleStrategy, FAQ JSON-LD is set here from the same data
 * shown on the page.
 */
@Component({
  selector: 'app-seo-landing-page',
  imports: [PageHeaderComponent, AccordionComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './seo-landing.component.html',
  styleUrl: './seo-landing.component.scss',
})
export class SeoLandingComponent implements OnInit, OnDestroy {
  /** Bound from route data (`data: { page: 'majlis' }`). */
  readonly page = input<string>('majlis');

  private readonly seo = inject(SeoService);

  protected readonly content = computed(() => SEO_LANDING_PAGES[this.page()] ?? SEO_LANDING_PAGES['majlis']);

  protected readonly crumbs = computed<PageHeaderCrumb[]>(() => [
    { label: this.content().homeCrumb, link: '/' },
    { label: this.content().crumb },
  ]);

  protected readonly faqItems = computed(() =>
    this.content().faqs.map((item) => ({ title: item.question, content: item.answer })),
  );

  protected readonly whatsappHref = computed(
    () => `https://wa.me/971554850711?text=${encodeURIComponent(this.content().whatsappText)}`,
  );

  ngOnInit(): void {
    this.seo.setFaqJsonLd(this.content().faqs);
  }

  ngOnDestroy(): void {
    this.seo.clearJsonLd();
  }
}
