import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrderRequest } from '@core/models/order-request.model';
import { ORDER_REQUEST_STATUSES } from '@core/models/order-request.model';
import {
  OrderRequestService,
  isDueForReminder,
  reminderDateFor,
} from '@core/services/order-request.service';
import { ToastService } from '@core/services/toast.service';
import { reminderLink } from '@core/utils/whatsapp.util';

/**
 * `/admin/orders` — team order list, behind the existing admin login.
 *
 * The team sets the delivery deadline here — the date printed on the
 * receipt that was uploaded (see order-request.model.ts). The reminder
 * date is then deadline minus 2 days.
 * Orders due for a reminder today are listed first with a "Reminder due"
 * badge, and each row has ONE ready WhatsApp reminder link — only to
 * +971 55 485 0711 (the Humble Home website phone, confirmed by Sameer
 * 2026-12-03). The reminder goes nowhere else: NOT to the customer, NOT
 * to the lead WhatsApp +971 52 230 7573. Tapping the link opens WhatsApp;
 * the team taps Send, then "Reminder sent" so it is not offered again.
 *
 * Draft limit: orders live in this browser's localStorage (see
 * OrderRequestService). The team only sees orders placed in this browser
 * until the shared Supabase table is added (docs/order-automation.md).
 */
@Component({
  selector: 'app-admin-order-requests',
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-requests.component.html',
  styleUrl: './order-requests.component.scss',
})
export class AdminOrderRequestsComponent {
  private readonly orders = inject(OrderRequestService);
  private readonly toast = inject(ToastService);

  protected readonly requests = this.orders.requests;
  protected readonly dueCount = this.orders.dueForReminder;
  protected readonly statuses = ORDER_REQUEST_STATUSES;
  protected readonly deadlineEdits = signal<Record<string, string>>({});

  protected reminderDate(order: OrderRequest): string | undefined {
    return reminderDateFor(order.deadline);
  }

  protected isDue(order: OrderRequest): boolean {
    return isDueForReminder(order);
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
    this.toast.show(`Deadline for ${order.id} set to ${value}. Reminder is due ${reminderDateFor(value)}.`);
  }

  protected setStatus(order: OrderRequest, status: OrderRequest['status']): void {
    this.orders.setStatus(order.id, status);
  }

  protected markReminderSent(order: OrderRequest): void {
    this.orders.markReminderSent(order.id);
    this.toast.show(`Reminder for ${order.id} marked as sent.`);
  }
}
