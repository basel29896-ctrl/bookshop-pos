# Bookshop — Follow-up Feature Projects

Schema-level features deliberately excluded from the clone step. Each is a separate
mini-project with its own migration + UI work.

## 1. Book metadata fields + ISBN lookup

**What:** Add `author`, `publisher`, optional `language`/`format` columns to products.
On quick-add of an unknown scanned ISBN, call Open Library
(`https://openlibrary.org/isbn/<isbn>.json`, free, no key) server-side to prefill
title/author/publisher — cashier confirms price and saves.

**Work:** migration (new nullable columns), server proxy endpoint (never call from
browser — CORS + keeps pattern of server-side external calls), inventory form fields,
search extended to author. Est: small.

## 2. Special orders / customer pre-orders

**What:** Customer wants a book not in stock: record title/ISBN, customer name + phone,
deposit taken, expected arrival. On receive, mark arrived → notify list. Deposit folds
into final invoice.

**Work:** new `special_orders` table, new view (nav entry via VIEWS config), receive-flow
hook, deposit handling on the sales screen. Est: medium.

Both keep the design system (`src/theme.js`) untouched and follow existing server
patterns (Bearer auth, `requireView`, whitelisted tables).
