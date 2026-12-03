import { Injectable, computed, inject, signal } from '@angular/core';
import { NewOrderRequest, OrderRequest } from '../models/order-request.model';
import { readStorage, writeStorage } from './storage.util';

const STORAGE_KEY = 'humblehome.order-requests.v1';
/** Only the newest requests are kept in this browser (draft storage — see docs/order-automation.md). */
const MAX_REQUESTS = 50;
/** Numbers start at 1001 → `HH-1001`. `HH-` avoids confusion with the demo `LV-` orders. */
const FIRST_ORDER_NUMBER = 1001;
/** Reminder goes out this many days before the deadline. */
export const REMINDER_DAYS_BEFORE_DEADLINE = 2;

/** `YYYY-MM-DD` in local time (a date input value, not a timestamp). */
export const toDateInput = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/** Reminder date = deadline minus 2 days, as `YYYY-MM-DD`. Empty deadline → no reminder date. */
export function reminderDateFor(deadline: string | undefined): string | undefined {
  if (!deadline) {
    return undefined;
  }
  const date = new Date(`${deadline}T12:00:00`);
  if (Number.isNaN(date.getTime())) {
    return undefined;
  }
  date.setDate(date.getDate() - REMINDER_DAYS_BEFORE_DEADLINE);
  return toDateInput(date);
}

/** True when today is the reminder date and the reminder has not been sent yet. */
export function isDueForReminder(order: OrderRequest, today = toDateInput(new Date())): boolean {
  const reminderDate = reminderDateFor(order.deadline);
  return !!reminderDate && reminderDate <= today && !order.reminderSentAt;
}

const isOrderRequest = (value: unknown): value is OrderRequest => {
  const o = value as Partial<OrderRequest> | null;
  return (
    !!o &&
    typeof o === 'object' &&
    typeof o.id === 'string' &&
    typeof o.number === 'number' &&
    typeof o.createdAt === 'string' &&
    typeof o.service === 'string' &&
    typeof o.item === 'string' &&
    typeof o.name === 'string' &&
    typeof o.phone === 'string' &&
    typeof o.email === 'string' &&
    typeof o.area === 'string'
  );
};

const load = (): OrderRequest[] => {
  const stored = readStorage<unknown>(STORAGE_KEY, []);
  return Array.isArray(stored) ? stored.filter(isOrderRequest).slice(0, MAX_REQUESTS) : [];
};

/**
 * Draft order book for Humble Home order requests.
 *
 * Storage is this browser's localStorage only — the same honest limit as
 * the demo OrderService. A request placed on a customer's phone does NOT
 * appear on the team's computer until the orders are moved to a shared
 * store (Supabase `order_requests` table — SQL draft in
 * docs/order-automation.md). What DOES reach the team today, in this
 * draft, is the WhatsApp message (customer taps Send) and the email copy
 * sent to enquiry@humblehomefurniture.com by the order page.
 */
@Injectable({ providedIn: 'root' })
export class OrderRequestService {
  private readonly _requests = signal<OrderRequest[]>(load());

  /** All stored requests, newest first. */
  readonly requests = this._requests.asReadonly();
  /** The most recent request, or `null`. */
  readonly last = computed(() => this._requests()[0] ?? null);
  /** Requests whose 2-day reminder is due today and has not been sent. */
  readonly dueForReminder = computed(() => this._requests().filter((o) => isDueForReminder(o)));

  byId(id: string): OrderRequest | undefined {
    return this._requests().find((o) => o.id.toLowerCase() === id.trim().toLowerCase());
  }

  /** Creates a request, stores it, returns it. No price, no payment, no deadline yet. */
  place(details: NewOrderRequest): OrderRequest {
    const number = Math.max(FIRST_ORDER_NUMBER - 1, ...this._requests().map((o) => o.number)) + 1;
    const phone = details.phone.trim();
    const request: OrderRequest = {
      id: `HH-${number}`,
      number,
      createdAt: new Date().toISOString(),
      status: 'new',
      service: details.service,
      item: details.item.trim(),
      name: details.name.trim(),
      phone,
      phoneDigits: phone.replace(/\D/g, ''),
      email: details.email.trim(),
      area: details.area.trim(),
      preferredVisitDate: details.preferredVisitDate?.trim() || undefined,
      notes: details.notes?.trim() || undefined,
    };
    this._requests.set([request, ...this._requests()].slice(0, MAX_REQUESTS));
    writeStorage(STORAGE_KEY, this._requests());
    return request;
  }

  /** The team sets the delivery deadline — the date printed on the receipt that was uploaded. */
  setDeadline(id: string, deadline: string): OrderRequest | undefined {
    return this.update(id, { deadline: deadline.trim() || undefined, reminderSentAt: undefined });
  }

  setStatus(id: string, status: OrderRequest['status']): OrderRequest | undefined {
    return this.update(id, { status });
  }

  /** Staff uploads the receipt photo for an order (photo taken on their phone). */
  setReceiptPhoto(id: string, photo: string, name: string): OrderRequest | undefined {
    return this.update(id, { receiptPhoto: photo, receiptPhotoName: name });
  }

  /** Mark the receipt as sent to the customer on WhatsApp. */
  markReceiptSent(id: string): OrderRequest | undefined {
    return this.update(id, { receiptSentAt: new Date().toISOString() });
  }

  /** Mark the 2-day reminder as sent (after the team taps the WhatsApp link). */
  markReminderSent(id: string): OrderRequest | undefined {
    return this.update(id, { reminderSentAt: new Date().toISOString() });
  }

  private update(id: string, patch: Partial<OrderRequest>): OrderRequest | undefined {
    const next = this._requests().map((o) => (o.id === id ? { ...o, ...patch } : o));
    const updated = next.find((o) => o.id === id);
    if (!updated) {
      return undefined;
    }
    this._requests.set(next);
    writeStorage(STORAGE_KEY, next);
    return updated;
  }
}
