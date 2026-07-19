# Deploy — Bookshop POS (Heroku + Postgres)

Single-dyno deploy: the Express server (`server/index.js`) serves both the `/api` JSON API
and the built React app. `Procfile` runs `release: node server/migrate.js` (applies
migrations on every deploy) and `web: node server/index.js`.

Replace `<APP>` with your chosen Heroku app name (e.g. `bookshop-pos`) and `<...>`
placeholders with real values. **Passwords are never committed** — they only ever live in
env at seed time (8+ chars).

## 0. Before go-live checklist

- [ ] Final store name (EN/AR) in `src/client.config.js` → `storeName`
- [ ] Seller identity for VAT receipt: `bill.seller.name/location/taxNo` (currently TBD)
- [ ] Replace `public/icons/` logo if client supplies one (keep filenames)

## 1. Create the app + database

```bash
heroku create <APP>
heroku addons:create heroku-postgresql:essential-0 -a <APP>
```

## 2. Config

```bash
heroku config:set NODE_ENV=production SESSION_TTL_HOURS=12 -a <APP>
# DATABASE_URL is set automatically by the Postgres addon.
```

AI chat is off (insights still work). To enable later:
```bash
heroku config:set NVIDIA_API_KEY=<...> -a <APP>
```

Forgot-password email: skipped for now (login unaffected). Enable later with the four
`EMAILJS_*` vars — see `.env.example`.

## 3. Deploy (runs migrate automatically via release phase)

```bash
git init && git add -A && git commit -m "Bookshop POS"
heroku git:remote -a <APP>
git push heroku main      # release phase applies server/migrations/0001_schema.sql
```

If migrations need a manual run: `heroku run npm run migrate -a <APP>`.

## 4. Seed the first admin (and any cashiers)

```bash
heroku run "ADMIN_USERNAME=owner ADMIN_PASSWORD=<prompt> ADMIN_EMAIL=<owner email> npm run seed:admin" -a <APP>
```

Add cashiers / limited users (grant `reports` to anyone who must see revenue — it is
enforced server-side; `inventory`/`history` likewise). Sales is always allowed.
```bash
heroku run "USERS_JSON='[
  {\"username\":\"cashier1\",\"password\":\"<prompt>\",\"role\":\"user\",\"allowed_views\":[\"inventory\",\"receive\"]},
  {\"username\":\"manager\",\"password\":\"<prompt>\",\"role\":\"user\",\"allowed_views\":[\"inventory\",\"receive\",\"history\",\"reports\"]}
]' npm run seed:users" -a <APP>
```

Open it: `heroku open -a <APP>`. Log in, go to **Inventory → Excel import** (columns:
barcode,name,price,cost,category,stock — barcode = ISBN-13 for books) or scan an unknown
ISBN on the Sales screen → quick-add.

## 5. Backups

essential-tier keeps ~7 days of daily backups. Set the daily schedule:
```bash
heroku pg:backups:schedule DATABASE_URL --at '02:00 Asia/Amman' -a <APP>
```
For long-term offsite retention: private GitHub repo + backup workflow
(`heroku authorizations:create -d "gh backups" -j` → secret `HEROKU_API_KEY`).

## Wipe test sales before go-live (keeps products + users)

```bash
heroku run "CONFIRM_WIPE=YES npm run reset:data" -a <APP>
```
