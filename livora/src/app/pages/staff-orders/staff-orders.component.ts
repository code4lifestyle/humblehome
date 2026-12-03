import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { OrderRequest } from '@core/models/order-request.model';
import { ORDER_REQUEST_STATUSES } from '@core/models/order-request.model';
import {
  OrderRequestService,
  isDueForReminder,
  reminderDateFor,
} from '@core/services/order-request.service';
import { ToastService } from '@core/services/toast.service';
import {
  customerReceiptPhotoLink,
  reminderLink,
} from '@core/utils/whatsapp.util';
import { PageHeaderComponent } from '@shared/components/page-header/page-header.component';

/**
 * `/orders` — the STAFF page. This is the platform Sameer asked for, by name:
 * Humble Home Orders at humblehomefurniture.com/orders.
 *
 * The customer does NOT upload anything. A Humble Home staff member opens
 * this page on their phone, picks the order, and in three taps:
 *   1. Upload — take a photo of the receipt (phone camera) or pick the photo.
 *   2. Deadline — read the deadline date printed ON that receipt and type
 *      that exact date in. The deadline comes from the receipt, not from
 *      memory: reading it automatically from the photo would need OCR,
 *      which is not built in this draft, so the staff member confirms the
 *      date as shown on the receipt.
 *   3. Send — tap "Send receipt on WhatsApp": the receipt text (including
 *      that deadline) opens in a WhatsApp chat with the customer, the
 *      staff member taps Attach, picks the same receipt photo, and taps
 *      Send. Then "Receipt sent".
 * Setting the deadline also sets the reminder: deadline minus 2 days, shown
 * on the card, with ONE WhatsApp reminder link — only to +971 55 485 0711
 * (the website phone). The reminder goes nowhere else: NOT to the customer,
 * NOT to the lead WhatsApp +971 52 230 7573 (Sameer, 2026-12-03).
 *
 * DRAFT PROTECTION WARNING: this page has no login in this draft, so it can
 * be opened and tested easily. Before it goes live it MUST be protected
 * with the same one-login pattern as the GTI dashboard (one team email +
 * password, server-side) — do not publish it open, or anyone could see
 * customer names and phone numbers. The protected team version already
 * exists at /admin/orders (Supabase login); this page is the easy
 * staff-facing version of the same work.
 */
@Component({
  selector: 'app-staff-orders-page',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './staff-orders.component.html',
  styleUrl: './staff-orders.component.scss',
})
export class StaffOrdersComponent {
  private readonly orders = inject(OrderRequestService);
  private readonly toast = inject(ToastService);

  protected readonly crumbs = [{ label: 'Home', link: '/' }, { label: 'Orders (staff)' }];
  protected readonly requests = this.orders.requests;
  protected readonly dueCount = this.orders.dueForReminder;
  protected readonly statuses = ORDER_REQUEST_STATUSES;

  protected reminderDate(order: OrderRequest): string | undefined {
    return reminderDateFor(order.deadline);
  }

  protected isDue(order: OrderRequest): boolean {
    return isDueForReminder(order);
  }

  protected sendReceiptLink(order: OrderRequest): string {
    return customerReceiptPhotoLink(order);
  }

  /** The 2-day reminder — ONLY to +971 55 485 0711 (website phone). */
  protected reminder(order: OrderRequest): string {
    return reminderLink(order);
  }

  protected setDeadline(order: OrderRequest, value: string): void {
    if (!value) {
      return;
    }
    this.orders.setDeadline(order.id, value);
    this.toast.show(`Deadline for ${order.id} set to ${value} (as shown on the receipt). Reminder is due ${reminderDateFor(value)}.`);
  }

  protected setStatus(order: OrderRequest, status: OrderRequest['status']): void {
    this.orders.setStatus(order.id, status);
  }

  protected markReceiptSent(order: OrderRequest): void {
    this.orders.markReceiptSent(order.id);
    this.toast.show(`Receipt for ${order.id} marked as sent.`);
  }

  protected markReminderSent(order: OrderRequest): void {
    this.orders.markReminderSent(order.id);
    this.toast.show(`Reminder for ${order.id} marked as sent.`);
  }

  /** Phone photo upload: take a photo or pick one from the gallery. */
  protected onReceiptPhoto(order: OrderRequest, event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }
    if (!file.type.startsWith('image/')) {
      this.toast.show('Please choose a photo of the receipt.', { type: 'error' });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      this.toast.show('That photo is over 2 MB — please take a smaller photo or a screenshot of it.', {
        type: 'error',
        duration: 8000,
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? '');
      if (dataUrl) {
        this.orders.setReceiptPhoto(order.id, dataUrl, file.name);
        this.toast.show(`Receipt photo saved for ${order.id}.`);
      }
    };
    reader.onerror = () => {
      this.toast.show('Could not read that photo. Please try again.', { type: 'error' });
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  /** Download the receipt photo, so it is easy to attach it in WhatsApp. */
  protected downloadReceipt(order: OrderRequest): void {
    if (!order.receiptPhoto) {
      return;
    }
    const link = document.createElement('a');
    link.href = order.receiptPhoto;
    link.download = order.receiptPhotoName ?? `${order.id}-receipt.jpg`;
    link.click();
  }
}
