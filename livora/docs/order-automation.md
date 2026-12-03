# Humble Home order automation — draft (branch `order-automation-receipt-reminder`)

**Status: draft, NOT live. Do not merge or deploy until Sameer checks it.**
Branch: `order-automation-receipt-reminder` (from `origin/main`).
No live site change, no purchase, no WhatsApp message sent, no account signed up.

## How ordering works today (checked 2026-12-03)

- Live site `humblehomefurniture.com` is a bespoke studio, not a shop checkout.
  Home page: "Book a Free Visit", 7 steps — Consultation, Site Visit &
  Measurement, Design & Selection, Quotation & Approval, Production,
  Delivery & Installation, Final Handover. FAQ: timeline and payment terms
  are confirmed in the quotation; no prices, no payment methods published.
- An order today starts as an enquiry: contact form "Send Message"
  (name, email, phone, inquiry — sent by FormSubmit to
  `enquiry@humblehomefurniture.com`), or the floating WhatsApp button
  (`wa.me/971554850711`, the website phone +971 55 485 0711).
- There is NO order number, NO receipt, NO deadline, NO reminder today.
- Team lead WhatsApp (confirmed by Sameer): **+971 52 230 7573** — different
  from the website phone above. Do not confuse the two.
- The repo (`livora/`) is an Angular rebuild/demo. Its `/cart` → `/checkout`
  is a DEMO with USD prices, coupons (`LIVORA10` etc.) and demo card
  payment, stored in `localStorage`. It is NOT Humble Home's real flow and
  this automation deliberately does NOT build on it.

## The flow Sameer confirmed (2026-12-03 voice call)

1. Anyone places an order on the website → order number `HH-…`.
2. Customer gets a receipt.
3. Order goes to the team on WhatsApp **+971 52 230 7573**.
4. **Staff upload (clarified 2026-12-03): the customer does NOT upload
   anything. A Humble Home staff member uploads the receipt photo.**
5. There is a delivery deadline for the order; a reminder goes **2 days
   before that deadline, ONLY to +971 55 485 0711** (the Humble Home
   website phone) — confirmed by Sameer 2026-12-03. It goes nowhere
   else: NOT to the customer, NOT to the lead WhatsApp +971 52 230 7573.
6. **Deadline comes from the receipt (clarified 2026-12-03, final word:
   "Nothing" more to add): the deadline date shown on the receipt that
   is uploaded IS the deadline. Staff do not invent a separate date.
   Reading it automatically from the photo would need OCR — not built
   in this draft. Fallback built in: staff reads the date printed on the
   receipt and types/confirms that exact date when uploading.**

## What was built (this branch)

| Page | What it does |
|---|---|
| `/order` — customer | Order form: service (Furniture / Curtains / Marble), item, name, WhatsApp number, email, area in Dubai, preferred free-visit date (optional), notes. No price, no payment. On submit: saves `HH-1001…` order, shows a receipt (order number, service, item, "Price: by quotation after your free consultation visit", "Delivery deadline: to be confirmed in your quotation"), emails a copy to `enquiry@humblehomefurniture.com` (same FormSubmit route as the contact form), and offers two WhatsApp links: "Send order to Humble Home on WhatsApp" (team +971 52 230 7573) and "Send my receipt to my WhatsApp". |
| `/orders` — STAFF page | **The platform: Humble Home Orders at `humblehomefurniture.com/orders`.** Easiest path, 3 steps per order: (1) Upload — take a photo of the receipt on the phone or pick the photo (max 2 MB in this draft); (2) Deadline from the receipt — read the deadline date printed ON that receipt and type that exact date in (the deadline comes from the receipt; automatic reading would need OCR, not built — see Limits); (3) Send — "Send receipt on WhatsApp" opens a WhatsApp chat with the customer with the receipt text (including that deadline) ready, staff taps Attach, picks the same receipt photo, taps Send, then taps "Receipt sent". Also: status, reminder date (deadline − 2 days), "Reminder due today" badge, ONE WhatsApp reminder link — only to +971 55 485 0711 — "Download receipt photo" button. |
| `/admin/orders` — team (protected) | Same deadline / status / reminder work behind the existing Supabase admin login. Use this one once the staff page gets its login (below). |
| `OrderRequestService` + `order-request.model.ts` | Order record: `HH-` number, service, item, customer, area, status (`new → quotation → approved → in-production → delivered`), `deadline`, `receiptPhoto`, `receiptSentAt`, `reminderSentAt`. Reminder logic: `reminderDate = deadline − 2 days`; due when today is that date and it has not been sent. |
| `whatsapp.util.ts` | Exact message texts (order, receipt, 2-day reminder) and `wa.me` links. Team number for orders `971522307573`. Reminder number `971554850711` ONLY — `REMINDER_WHATSAPP_DIGITS`, `reminderLink()`; no customer reminder link exists. |

Design / colours / fonts / layout of the live site were NOT changed — new
pages reuse the shell's existing `.btn-*` / `.form-*` styles and `app-page-header`.

## Honest limits — what is NOT automatic yet

1. **A `wa.me` link only opens WhatsApp with text ready. The person still
   taps Send.** It cannot attach the receipt photo by itself — that is why
   the staff flow is: link opens → Attach → pick the same photo → Send.
   Fully automatic WhatsApp sending (text or photo, no tap, on a schedule)
   needs a WhatsApp Business API account (Meta Cloud API, or a provider
   such as Twilio) plus a backend that holds the orders and runs the
   reminder job. Humble Home has neither today; nothing was bought or
   signed up for.
2. **The 2-day reminder is not sent by itself in this draft.** The team
   page shows "Reminder due today" and the one ready WhatsApp reminder
   link (only to +971 55 485 0711); a person taps it. A truly scheduled
   reminder needs the shared order store + a daily job (below).
3. **Orders and receipt photos live in this browser's localStorage only.**
   An order placed on a customer's phone does NOT appear on the team's
   computer until orders move to a shared store. Receipt photos are data
   URLs in localStorage (max 2 MB each in this draft) — live version must
   store photos in Supabase Storage and keep only the URL.
4. **The staff page `/orders` has NO login in this draft** (kept easy to
   test). Before it goes live it MUST get the same one-login pattern as
   the GTI dashboard (one team email + password, checked server-side).
   Do not publish it open — it shows customer names and phone numbers.
5. **Who sets the deadline: the TEAM, from the receipt.** The deadline
   date printed on the uploaded receipt is the deadline — staff read it
   and type that exact date in. The website never invents a deadline or
   a price. Automatic reading of the date from the photo would need OCR
   (e.g. Tesseract.js in the browser, or Google Vision via a backend);
   it is NOT built in this draft because receipt layouts vary and OCR
   misreads dates — the staff-typed date is the reliable fallback, and
   it is what the build uses. If Sameer later wants OCR, the next step
   is a small trial on 5–10 real receipts to see if it reads the date
   right, before trusting it.

## What still needs Sameer's decision

- [ ] Approve the flow above (form fields, receipt wording, 3-step staff upload, deadline taken from the receipt).
- [ ] OCR later? If he wants the date read automatically from the receipt photo, trial it on real receipts first — not trusted yet.
- [ ] Approve protecting `/orders` with a GTI-style one-login before live
      (and who holds that login — same team email as GTI, or another?).
- [ ] Shared store: move orders to Supabase — table draft below — so the
      team sees orders from any device. (Supabase is already configured
      in this repo for products; no new account needed, but the table
      must be created and the service switched from localStorage.)
- [ ] Automatic WhatsApp: set up a WhatsApp Business API account
      (Meta Cloud API or Twilio) + a daily reminder job, OR keep the
      tap-to-send flow in this draft. The tap-to-send flow costs nothing
      and works today; the automatic flow needs a provider account and
      (usually) per-message fees — get a quote first, do not sign up
      without his yes.
- [ ] Confirm the team WhatsApp is +971 52 230 7573 for orders (already
      confirmed in the call) and that the receipt photo the staff uploads
      is the quotation/invoice photo — which document exactly?

## How to test (local, no live change)

```bash
cd livora
npm install   # if needed
npm start     # http://localhost:4200
```

1. Go to `/order`, fill the form, submit → receipt `HH-1001` shows, with
   the two WhatsApp links. (The email copy goes to FormSubmit in the
   background; the WhatsApp links only open a chat — nothing is sent
   until you tap Send.)
2. Go to `/orders` → the order is listed. Upload a receipt photo, read the deadline date printed on it and type that exact date in → "Reminder due today" appears when that date is 2 days away, with ONE WhatsApp reminder link — only to +971 55 485 0711. The WhatsApp receipt sent from here includes that deadline.
3. `/admin/orders` needs the Supabase admin login (existing); it shows the
   same orders in this browser.

## Supabase table draft (NOT applied — for the shared-store step)

```sql
create table if not exists public.order_requests (
  id text primary key,            -- 'HH-1001'
  number int not null,
  created_at timestamptz not null default now(),
  status text not null default 'new',
  service text not null,          -- furniture | curtains | marble
  item text not null,
  name text not null,
  phone text not null,
  email text not null,
  area text not null,
  preferred_visit_date date,
  notes text,
  deadline date,                  -- set by the team, never by the website
  receipt_photo_url text,         -- Supabase Storage URL (not a data URL)
  receipt_sent_at timestamptz,
  reminder_sent_at timestamptz
);
-- RLS: public insert (anyone can place an order), select/update only for
-- the signed-in team. Decide the exact policy with Sameer before applying.
-- Receipt photos: new public-or-private Storage bucket 'receipt-photos'.
```
