import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrderRequest } from '@core/models/order-request.model';
import { OrderRequestService } from '@core/services/order-request.service';
import { ToastService } from '@core/services/toast.service';
import {
  customerReceiptLink,
  receiptMessage,
  teamOrderLink,
} from '@core/utils/whatsapp.util';
import { PageHeaderComponent } from '@shared/components/page-header/page-header.component';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * `/order` — place a Humble Home order request.
 *
 * This is NOT the demo shop checkout (`/checkout`: USD prices, coupons,
 * bank transfer / card). A Humble Home order has no price and no payment
 * at this stage: the customer requests the piece, the team visits for a
 * free consultation, sends a quotation, and the delivery deadline is set
 * by the team in that quotation.
 *
 * On submit the request is saved (order number `HH-…`), a receipt is
 * shown, an email copy goes to enquiry@humblehomefurniture.com (the same
 * FormSubmit route the contact form already uses), and two WhatsApp links
 * are offered — both are `wa.me` links, so the customer still taps Send:
 * one sends the order to the team (+971 52 230 7573), one sends the
 * receipt to the customer's own WhatsApp number.
 */
@Component({
  selector: 'app-order-request-page',
  imports: [ReactiveFormsModule, RouterLink, PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-request.component.html',
  styleUrl: './order-request.component.scss',
})
export class OrderRequestComponent {
  private readonly orders = inject(OrderRequestService);
  private readonly toast = inject(ToastService);

  protected readonly crumbs = [{ label: 'Home', link: '/' }, { label: 'Place an order' }];
  protected readonly placed = signal<OrderRequest | null>(null);
  protected readonly submitting = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    service: ['furniture' as OrderRequest['service'], [Validators.required]],
    item: ['', [Validators.required, Validators.maxLength(200)]],
    name: ['', [Validators.required, Validators.maxLength(100)]],
    phone: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(20)]],
    email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
    area: ['', [Validators.required, Validators.maxLength(100)]],
    preferredVisitDate: [''],
    notes: ['', [Validators.maxLength(500)]],
  });

  protected teamLink(order: OrderRequest): string {
    return teamOrderLink(order);
  }

  protected receiptLink(order: OrderRequest): string {
    return customerReceiptLink(order);
  }

  protected receiptText(order: OrderRequest): string {
    return receiptMessage(order);
  }

  protected async copyReceipt(order: OrderRequest): Promise<void> {
    try {
      await navigator.clipboard.writeText(receiptMessage(order));
      this.toast.show('Receipt copied. You can paste it anywhere.', { type: 'success' });
    } catch {
      this.toast.show('Copy did not work in this browser — the receipt is shown above.', {
        type: 'error',
        duration: 8000,
      });
    }
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (this.submitting()) {
      return;
    }
    this.submitting.set(true);
    const values = this.form.getRawValue();
    const order = this.orders.place({
      service: values.service,
      item: values.item,
      name: values.name,
      phone: values.phone,
      email: values.email,
      area: values.area,
      preferredVisitDate: values.preferredVisitDate || undefined,
      notes: values.notes || undefined,
    });
    this.placed.set(order);
    this.sendEmailCopy(order);
    this.submitting.set(false);
  }

  /** Email copy to the team, same FormSubmit route the contact form uses. Fire-and-forget. */
  private sendEmailCopy(order: OrderRequest): void {
    void fetch('https://formsubmit.co/ajax/enquiry@humblehomefurniture.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: order.name,
        email: order.email,
        phone: order.phone,
        inquiry: `New order ${order.id} — ${order.service}: ${order.item}. Area: ${order.area}.`,
        order: order.id,
        service: order.service,
        item: order.item,
        area: order.area,
        _subject: `New Humble Home order ${order.id}`,
        _replyto: order.email,
        _template: 'table',
        _captcha: 'false',
      }),
      keepalive: true,
    }).catch(() => {
      /* The WhatsApp link is the main route to the team; a failed email copy must not block the receipt. */
    });
  }
}
