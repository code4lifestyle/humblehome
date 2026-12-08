import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../core/data/site.data';

/**
 * Dark site footer: social links, logo, Quick Links, Customer Services, contact information,
 * and copyright.
 */
@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly site = SITE_CONFIG;
  protected readonly footer = SITE_CONFIG.footer;
  /**
   * Footer social links — the same set as the contact page (SITE_CONFIG.social).
   * A generic snapchat.com link used to be appended here; it pointed at Snapchat's
   * home page, not a Humble Home account, so it was removed (audit #7).
   */
  protected readonly social = [...SITE_CONFIG.social];
}
