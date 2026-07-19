// ──────────────────────────────────────────────────────────────────────────
// CLIENT CONFIG — single source of truth for everything client-specific.
//
// Bookshop build of the Dukkan retail POS: single-store, barcode-driven.
// ISBN-13 barcodes scan straight into the cart (an ISBN is an EAN-13, so the
// existing barcode field carries it with no code change). The store id is
// fixed to "main" (mirrors server/floors.js) — orders_main table + invoice key.
// ──────────────────────────────────────────────────────────────────────────

export const CLIENT = {
  storeName: "Bookshop",
  currency: "JOD",
  locale: { default: "en", arabic: false },
  // VAT 16% — seller identity below prints on the receipt header (Article 5).
  store: { key: "main", taxPct: 16 },
  bill: {
    footerThanks: "Thank you — happy reading!",
    footerThanksAr: "شكراً لكم — قراءة ممتعة",
    invoicePrefix: "BK",
    // Seller identity printed on the receipt header. Fill before go-live.
    seller: { name: "Bookshop", location: "TBD", taxNo: "TBD" },
  },
};

// ── Derived constants (consumed by App.jsx) ───────────────────────────────────
export const STORE_NAME = CLIENT.storeName;
export const CURRENCY = CLIENT.currency;

// ── Language (runtime toggle, persisted) ──────────────────────────────────────
// Default from config; user can switch AR⇄EN at runtime. Every UI string is an
// `ARABIC ? ar : en` ternary, so flipping this + reloading re-renders the whole app.
const LANG_KEY = "bookshop_lang";
const defaultLang = CLIENT.locale.arabic ? "ar" : (CLIENT.locale.default || "en");
let _lang = defaultLang;
try { _lang = localStorage.getItem(LANG_KEY) || defaultLang; } catch (_) {}
export const ARABIC = _lang === "ar";
export const LANG = _lang;
export function setLang(l) {
  try { localStorage.setItem(LANG_KEY, l); } catch (_) {}
  if (typeof window !== "undefined") window.location.reload();
}
export function toggleLang() { setLang(ARABIC ? "en" : "ar"); }
export const DEFAULT_FLOOR = CLIENT.store.key;       // "main" — the orders table + invoice key
export const TAX_RATE = (CLIENT.store.taxPct || 0) / 100;
export const BILL = CLIENT.bill;
export const SELLER = CLIENT.bill.seller;

// Nav views available in this build. `reports` is server-enforced (allowed_views).
export const VIEWS = ["sales", "inventory", "receive", "history", "reports", "assistant", "settings"];
export const VIEW_LABELS = {
  sales: ARABIC ? "البيع" : "Sales",
  inventory: ARABIC ? "المخزون" : "Inventory",
  receive: ARABIC ? "استلام" : "Receive",
  history: ARABIC ? "السجل" : "History",
  reports: ARABIC ? "التقارير" : "Reports",
  assistant: ARABIC ? "المساعد الذكي" : "AI Assistant",
  settings: ARABIC ? "الإعدادات" : "Settings",
};
