/**
 * Humble Home order request — the REAL Humble Home flow, not the Livora demo
 * shop checkout.
 *
 * Humble Home makes furniture, curtains and marble to order in Dubai. There
 * is no fixed online price and no online payment: a customer places an
 * order request, the team visits (free consultation), gives a clear
 * quotation, and only after the customer approves it does production start.
 * So an order request has NO price and NO payment method at this stage.
 *
 *   - `deadline` is set by the TEAM, in the quotation / after approval —
 *     never invented by the website. Until the team sets it, the receipt
 *     says "to be confirmed in your quotation".
 *   - The 2-day reminder is `deadline minus 2 days`. Both the team and
 *     the customer are reminded on that date (see order-request.service).
 *
 * ADDITIVE-ONLY: this is a new model. The demo `Order` in order.model.ts
 * (LV- numbers, USD prices, coupons) is untouched.
 */

export type OrderRequestServiceType = 'furniture' | 'curtains' | 'marble';

/** Status follows the real 7 steps: consult → measure → design → approve → create → install → enjoy. */
export type OrderRequestStatus =
  | 'new' // placed on the website, waiting for the team to call
  | 'quotation' // free visit done, quotation sent
  | 'approved' // customer approved the quotation, production can start
  | 'in-production'
  | 'delivered';

export const ORDER_REQUEST_STATUSES: readonly {
  id: OrderRequestStatus;
  label: string;
}[] = [
  { id: 'new', label: 'New — waiting for team' },
  { id: 'quotation', label: 'Quotation sent' },
  { id: 'approved', label: 'Approved — production can start' },
  { id: 'in-production', label: 'In production' },
  { id: 'delivered', label: 'Delivered & installed' },
];

export interface OrderRequest {
  /** Display id, `HH-` + number, e.g. `HH-1001`. */
  id: string;
  number: number;
  /** ISO timestamp of when the request was placed. */
  createdAt: string;
  status: OrderRequestStatus;
  service: OrderRequestServiceType;
  /** What the customer wants made, e.g. "L-shaped sofa, beige fabric". */
  item: string;
  name: string;
  /** Customer WhatsApp number, as typed (kept as typed; digits-only form in `phoneDigits`). */
  phone: string;
  phoneDigits: string;
  email: string;
  /** Dubai area / community, e.g. "International City". */
  area: string;
  /** Preferred date for the free visit, `YYYY-MM-DD`, optional. */
  preferredVisitDate?: string;
  notes?: string;
  /**
   * Delivery deadline, `YYYY-MM-DD`.
   *
   * SOURCE OF TRUTH: the receipt itself. The deadline date shown on the
   * receipt that the staff member uploads is the deadline — staff do NOT
   * invent a separate date. When uploading the receipt, the staff member
   * reads the deadline date printed on the receipt and types/confirms
   * that exact date here. Reading it automatically from the photo would
   * need OCR (e.g. Tesseract / Google Vision) — that is NOT built in
   * this draft; the simple fallback is the staff member typing the date
   * as shown on the receipt. Until the receipt is uploaded, there is no
   * deadline and the receipt says "to be confirmed in your quotation".
   */
  deadline?: string;
  /**
   * Receipt photo uploaded by a Humble Home staff member (NOT the
   * customer). Draft storage only: a data URL kept in this browser's
   * localStorage, so it is small and per-browser. Live version: store
   * the photo in Supabase Storage and keep only its URL here.
   */
  receiptPhoto?: string;
  receiptPhotoName?: string;
  /** ISO timestamp of when the receipt was sent to the customer on WhatsApp. */
  receiptSentAt?: string;
  /** ISO timestamp of when the 2-day reminder was sent, if it was sent. */
  reminderSentAt?: string;
}

/** What the order form hands to `OrderRequestService.place()`. No price, no payment. */
export interface NewOrderRequest {
  service: OrderRequestServiceType;
  item: string;
  name: string;
  phone: string;
  email: string;
  area: string;
  preferredVisitDate?: string;
  notes?: string;
}
