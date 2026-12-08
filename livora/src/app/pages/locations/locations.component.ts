import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import {
  PageHeaderComponent,
  PageHeaderCrumb,
} from '@shared/components/page-header/page-header.component';

/**
 * /our-locations – the store address, hours, and map. Linked from the header before Contact Us.
 */
@Component({
  selector: 'app-locations-page',
  imports: [PageHeaderComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.scss',
})
export class LocationsComponent {
  protected readonly crumbs: PageHeaderCrumb[] = [
    { label: 'Home', link: '/' },
    { label: 'Our Locations' },
  ];

  protected readonly shops: {
    name: string;
    address: string;
    image?: string;
    phone?: string;
    phoneHref?: string;
    hours?: string;
    mapsUrl?: string;
  }[] = [
    {
      name: 'GD-01',
      address: 'Dragon Mart 2, International City, Dubai, United Arab Emirates',
      image: 'assets/images/shop-gd-01.jpg',
      phone: '+971 55 485 0711',
      phoneHref: 'tel:+971554850711',
      hours: 'Open 7 days: Sun–Thu 10 AM–10 PM; Fri–Sat 10 AM–11 PM',
    },
    {
      name: 'GD-45',
      address: 'Dragon Mart 2, International City, Dubai, United Arab Emirates',
      image: 'assets/images/shop-gd-45.jpg',
      phone: '+971 55 485 0711',
      phoneHref: 'tel:+971554850711',
      hours: 'Open 7 days: Sun–Thu 10 AM–10 PM; Fri–Sat 10 AM–11 PM',
    },
    {
      name: 'GC-47',
      address: 'Dragon Mart 2, International City, Dubai, United Arab Emirates',
      image: 'assets/images/shop-gc-47.jpg',
      phone: '+971 55 485 0711',
      phoneHref: 'tel:+971554850711',
      hours: 'Open 7 days: Sun–Thu 10 AM–10 PM; Fri–Sat 10 AM–11 PM',
    },
  ];

  /** Pin for Humble Home at Dragon Mart 2. Safe because the URL is a literal. */
  protected readonly mapUrl: SafeResourceUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    'https://maps.google.com/maps?q=Dragon%20Mart%202%2C%20Dubai&ll=25.1737648,55.4218103&t=m&z=17&output=embed&iwloc=near',
  );
}
