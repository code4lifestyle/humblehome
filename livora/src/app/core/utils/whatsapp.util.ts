/**
 * WhatsApp helpers for the Humble Home order automation.
 *
 * Honest limit — read this before promising "automatic WhatsApp":
 * a `wa.me` link only OPENS a WhatsApp chat with a pre-filled message.
 * The person still has to tap Send. Truly automatic WhatsApp sending
 * (no tap, sent by a server on a schedule) needs a WhatsApp Business API
 * account — Meta Cloud API directly, or a provider such as Twilio — plus a
 * backend that holds the order and runs the reminder job. Humble Home has
 * neither today, and nothing was bought or signed up for here.
 *
 * What this file does build: the exact message text for each step, and the
 * wa.me links, so the team and the customer only have to tap Send.
 */

import { OrderRequest } from '../models/order-request.model';

/** Team lead WhatsApp — the number Sameer confirmed for Humble Home leads. */
export const TEAM_WHATSAPP_DIGITS = '971522307573';
/** Website phone shown on the site (+971 55 485 0711) — NOT the lead number. */
export const SITE_WHATSAPP_DIGITS = '971554850711';

/**
 * Deadline-reminder recipient — ONLY this number, confirmed by Sameer
 * 2026-12-03: the 2-days-before-deadline reminder goes ONLY to the
 * Humble Home website phone +971 55 485 0711 — NOT to the customer,
 * NOT to the lead WhatsApp +971 52 230 7573.
 */
export const REMINDER_WHATSAPP_DIGITS = SITE_WHATSAPP_DIGITS;

export const TEAM_WHATSAPP_LINK = `https://wa.me/${TEAM_WHATSAPP_DIGITS}`;

/** `https://wa.me/<digits>?text=<encoded message>` */
export function waLink(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

const serviceLabel = (service: OrderRequest['service']): string =>
  service === 'furniture' ? 'Furniture' : service === 'curtains' ? 'Curtains' : 'Marble';

/** The order as the team receives it on WhatsApp (+971 52 230 7573). */
export function orderMessage(order: OrderRequest): string {
  const lines = [
    'New Humble Home order',
    `Order: ${order.id}`,
    `Date: ${new Date(order.createdAt).toLocaleDateString('en-GB')}`,
    `Service: ${serviceLabel(order.service)}`,
    `Item: ${order.item}`,
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
    `Email: ${order.email}`,
    `Area: ${order.area}`,
  ];
  if (order.preferredVisitDate) {
    lines.push(`Free visit: ${order.preferredVisitDate}`);
  }
  if (order.notes) {
    lines.push(`Notes: ${order.notes}`);
  }
  lines.push('Price: by quotation after the free visit. No payment taken yet.');
  return lines.join('\n');
}

/** The receipt the customer gets. No price, no deadline invented. */
export function receiptMessage(order: OrderRequest): string {
  const lines = [
    'Humble Home — your order receipt',
    `Order: ${order.id}`,
    `Date: ${new Date(order.createdAt).toLocaleDateString('en-GB')}`,
    `Service: ${serviceLabel(order.service)}`,
    `Item: ${order.item}`,
    `Name: ${order.name}`,
    `Area: ${order.area}`,
    'Price: by quotation after your free consultation visit.',
    order.deadline
      ? `Delivery deadline: ${order.deadline}`
      : 'Delivery deadline: to be confirmed in your quotation.',
    'We will call you to arrange the free visit. Thank you!',
  ];
  return lines.join('\n');
}

/**
 * Reminder sent 2 days before the deadline, ONLY to +971 55 485 0711
 * (the Humble Home website phone). It does NOT go to the customer and
 * does NOT go to the lead WhatsApp +971 52 230 7573.
 */
export function reminderMessage(order: OrderRequest): string {
  const deadline = order.deadline ?? 'to be confirmed';
  return [
    `Reminder: Humble Home order ${order.id} is due in 2 days.`,
    `Service: ${serviceLabel(order.service)} — ${order.item}`,
    `Customer: ${order.name} (${order.phone})`,
    `Delivery deadline: ${deadline}`,
    'Please check the order is ready for delivery and installation.',
  ].join('\n');
}

/** Link that sends the order to the team on WhatsApp. */
export function teamOrderLink(order: OrderRequest): string {
  return waLink(TEAM_WHATSAPP_DIGITS, orderMessage(order));
}

/** Link that sends the receipt to the customer on WhatsApp. */
export function customerReceiptLink(order: OrderRequest): string {
  return waLink(order.phoneDigits, receiptMessage(order));
}

/**
 * Link that sends the 2-day reminder — ONLY to +971 55 485 0711
 * (the Humble Home website phone). No customer reminder link exists:
 * the reminder goes nowhere else.
 */
export function reminderLink(order: OrderRequest): string {
  return waLink(REMINDER_WHATSAPP_DIGITS, reminderMessage(order));
}

/**
 * Link that sends the receipt to the customer on WhatsApp.
 *
 * Honest limit: a wa.me link can carry TEXT only — it cannot attach the
 * receipt photo by itself. So the staff member taps this link (the receipt
 * text opens in WhatsApp), then taps Attach in WhatsApp and picks the same
 * receipt photo, then taps Send. The staff page shows the photo and a
 * Download button so the photo is right there to attach. Fully automatic
 * photo sending needs the WhatsApp Business API (see docs/order-automation.md).
 */
export function customerReceiptPhotoLink(order: OrderRequest): string {
  return waLink(
    order.phoneDigits,
    `${receiptMessage(order)}\n\nYour receipt photo is attached in this chat.`,
  );
}
