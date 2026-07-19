# Client Intake — Bookshop (Dukkan Retail POS)

Filled 2026-07-19 from builder session. Update TBD items before go-live.

## 1. Store identity

- Store / brand name (EN): Bookshop (TBD — placeholder, set final name in `src/client.config.js` → `storeName`)
- Store name (AR, printed on receipt): TBD
- Business type: bookshop
- Currency: JOD
- Default language: English (Arabic runtime toggle stays)
- Store key: `main`

## 2. Tax & receipt

- Tax: VAT 16%
- Seller identity on receipt (Article 5): name TBD / location TBD / taxNo TBD — **must fill before go-live** (`bill.seller` in client.config.js)
- Receipt footer (EN): "Thank you — happy reading!"
- Receipt footer (AR): "شكراً لكم — قراءة ممتعة"
- Invoice prefix: `BK`

## 3. Catalogue

- Barcode-driven: yes — **ISBN-13 = EAN-13 barcode**; scanner reads the ISBN off the back cover straight into the barcode field. Non-book items (stationery, gifts) use their normal EAN barcodes. Old books with ISBN-10 only: enter ISBN-10 as the barcode, or generate an internal code.
- Categories preset: Fiction, Non-fiction, Children, School/Textbooks, Arabic Books, English Books, Stationery, Gifts
- Initial import: none provided — use Inventory → Excel import after deploy (columns: barcode,name,price,cost,category,stock)

## 4. Views / modules

- Views: sales, inventory, receive, history, reports, assistant, settings (all kept)
- Suppliers & receive-stock flow: yes (publisher/distributor deliveries)
- Staff time-clock: yes
- AI assistant: insights-only (no NVIDIA key set; add `NVIDIA_API_KEY` later to enable chat)
- Thermal printer: USB Web Serial — yes
- Cash drawer kick: yes

## 5. Users

| # | Username | Role  | allowed_views | Email |
|---|----------|-------|---------------|-------|
| 1 | owner    | admin | (all)         | TBD   |

Cashiers/managers: seed later via `seed:users` (see DEPLOY_HEROKU.md). Passwords env-time only, 8+ chars.

## 6. Hosting

- Heroku app name: TBD
- Region: TBD
- Forgot-password email (EmailJS): skip for now
- Backups: schedule dailies day one; offsite GitHub backup — later

## 7. Notes / custom requests

- Follow-up projects scoped in FOLLOWUPS.md: book metadata fields (author/publisher, Open Library ISBN lookup) and special orders (customer pre-orders + deposits). Both are schema-level — intentionally NOT bolted into this clone.
