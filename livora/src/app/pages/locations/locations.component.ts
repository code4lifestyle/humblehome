import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SeoService } from '@core/services/seo.service';
import {
  PageHeaderComponent,
  PageHeaderCrumb,
} from '@shared/components/page-header/page-header.component';

/**
 * /our-locations – Humble Home at Dragon Mart 2, International City, Dubai:
 * office GD-45, workshop GD-01 (and shop GC-47), hours, services, directions
 * and FAQs (visible + FAQPage JSON-LD, same pattern as /faqs).
 */
@Component({
  selector: 'app-locations-page',
  imports: [PageHeaderComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.scss',
})
export class LocationsComponent implements OnDestroy {
  private readonly seo = inject(SeoService);

  protected readonly crumbs: PageHeaderCrumb[] = [
    { label: 'Home', link: '/' },
    { label: 'Our Locations' },
  ];

  protected readonly services: { label: string; href: string; text: string }[] = [
    {
      label: 'Bespoke furniture in Dubai',
      href: '/furniture',
      text: 'Sofas, beds, dining sets and storage made to your size, fabric and finish.',
    },
    {
      label: 'Made-to-measure curtains in Dubai',
      href: '/curtains',
      text: 'Sheer, blackout, wave, roller and pleated curtains — measured, sewn and installed.',
    },
    {
      label: 'Marble furniture and natural stone in Dubai',
      href: '/marble',
      text: 'Marble tables, kitchen islands, consoles and surfaces, cut to your size.',
    },
  ];

  protected readonly faqs: { question: string; answer: string }[] = [
    {
      question: 'Where is Humble Home in Dubai?',
      answer:
        'Humble Home is at Dragon Mart 2, International City, Dubai. Our office is GD-45 and our workshop is GD-01. Call +971 55 485 0711 or email enquiry@humblehomefurniture.com.',
    },
    {
      question: 'What are Humble Home opening hours?',
      answer:
        'We are open 7 days: Sunday to Thursday 10:00–22:00, and Friday and Saturday 10:00–23:00.',
    },
    {
      question: 'What can I see at Dragon Mart 2?',
      answer:
        'Bespoke furniture, made-to-measure curtains and marble and natural stone pieces, plus the fabrics, finishes and stone our team works with. Bring your room or window measurements and a photo of the space if you have them — it makes the free consultation faster and the quotation more accurate.',
    },
    {
      question: 'Do I need an appointment to visit?',
      answer:
        'No. You can visit during opening hours, or book a free consultation and our team will visit your home, take accurate measurements and understand what you need. You can also start on WhatsApp at +971 55 485 0711 by sending photos of your room.',
    },
    {
      question: 'How are prices worked out?',
      answer:
        'Product prices are shown as “From AED” starting prices. Your final price depends on size, fabric and finish and is confirmed in a clear written quotation after a free consultation and measurement, before anything is made.',
    },
  ];

  protected readonly shops: {
    name: string;
    role: string;
    address: string;
    image?: string;
    alt: string;
    phone?: string;
    phoneHref?: string;
    hours?: string;
    mapsUrl?: string;
  }[] = [
    {
      name: 'GD-45',
      role: 'Office',
      address: 'Dragon Mart 2, International City, Dubai, United Arab Emirates',
      image: 'assets/images/shop-gd-45.jpg',
      alt: 'Humble Home office GD-45 at Dragon Mart 2, International City, Dubai',
      phone: '+971 55 485 0711',
      phoneHref: 'tel:+971554850711',
      hours: 'Open 7 days: Sun–Thu 10:00–22:00; Fri–Sat 10:00–23:00',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Humble+Home+GD-45+Dragon+Mart+2+International+City+Dubai',
    },
    {
      name: 'GD-01',
      role: 'Workshop',
      address: 'Dragon Mart 2, International City, Dubai, United Arab Emirates',
      image: 'assets/images/shop-gd-01.jpg',
      alt: 'Humble Home workshop GD-01 at Dragon Mart 2, International City, Dubai',
      phone: '+971 55 485 0711',
      phoneHref: 'tel:+971554850711',
      hours: 'Open 7 days: Sun–Thu 10:00–22:00; Fri–Sat 10:00–23:00',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Humble+Home+GD-01+Dragon+Mart+2+International+City+Dubai',
    },
    {
      name: 'GC-47',
      role: 'Shop',
      address: 'Dragon Mart 2, International City, Dubai, United Arab Emirates',
      image: 'assets/images/shop-gc-47.jpg',
      alt: 'Humble Home shop GC-47 at Dragon Mart 2, International City, Dubai',
      phone: '+971 55 485 0711',
      phoneHref: 'tel:+971554850711',
      hours: 'Open 7 days: Sun–Thu 10:00–22:00; Fri–Sat 10:00–23:00',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Humble+Home+GC-47+Dragon+Mart+2+International+City+Dubai',
    },
  ];

  /** Pin for Humble Home at Dragon Mart 2. Safe because the URL is a literal. */
  protected readonly mapUrl: SafeResourceUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    'https://maps.google.com/maps?q=Dragon%20Mart%202%2C%20Dubai&ll=25.1737648,55.4218103&t=m&z=17&output=embed&iwloc=near',
  );

  constructor() {
    // FAQPage JSON-LD from the same questions shown on the page (verbatim).
    this.seo.setFaqJsonLd(this.faqs);
  }

  ngOnDestroy(): void {
    this.seo.clearJsonLd();
  }
}
