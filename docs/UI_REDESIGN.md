# SeafoodWala — UI/UX redesign: what changed

Branch: `ui-redesign` (3 commits on top of `1b63fd6`). Audit: `docs/UI_AUDIT.md`.

## 1. Original problems (short version)

- Cart screen ignored the real cart (3 hardcoded items, fixed "2500 PKR").
- Checkout → payment → confirmation entirely static; every price hardcoded.
- Fake "In Stock" and "5.0 ★" on every product; hardcoded profile name/photo.
- 24 font sizes (down to 6–9 px), 15 px tap targets, 3 cramped cards per row.
- No loading, empty or error states; search and filter did nothing.
- Bugs: `Platform` used without import in 26 files, broken `HomeIcon` import,
  undefined `Alert` in checkout, Resend OTP hit `/sentOtp`, OTP success could
  navigate to `undefined`, Live Cutting toggle never reached the cart,
  weight could go to 0 kg, iOS/Android stored different city values.

## 2. Design system (`src/theme/index.js`)

| Token | Value | Use |
|---|---|---|
| primary | `#07427A` | brand, prices, selected state, header |
| secondary | `#4086C2` | links, info |
| accent | `#FD8D1F` | one primary action per screen, offers |
| ink / inkMuted / inkSubtle | `#0F2B46` / `#5A6E82` / `#8C9BAB` | text |
| surface / card / line | `#F3F7FA` / `#FFF` / `#E2E9F0` | page, cards, borders |
| success / danger | `#1B8A5A` / `#D64545` | stock, errors |

Type: Instrument Sans only; scale 12/13/14/15/16/18/22/28. Spacing on a 4-pt
scale; radii 8 / 12 / 20; two shadows. 44 pt minimum touch targets. One icon
set (Ionicons) app-wide.

Signature: the home screen opens in a deep-blue "waterline" block (city,
account, search) above a cool off-white page so the seafood photography
carries the colour.

## 3. Components (`src/components/ui/`)

`Screen` (safe area + status bar), `AppHeader`, `Button`, `IconButton`,
`TextField`, `SearchBar`, `QuantityStepper`, `Badge`, `Card`,
`EmptyState` / `ErrorState` / `Skeleton`, `SectionHeader`, `ListRow`,
`OptionRow`, `SummaryRow`, `StickyFooter`, branded toasts. `Header`,
`GenralButton`, `EmptyItem` keep their old props and now render these.

## 4. Screens

All 27 screens restyled. Behaviour changes worth knowing:

- **Home** – loading skeleton, error + retry, pull to refresh, working search
  (over loaded products), bottom-sheet city picker, "See all" per section.
- **Product list** – 2-column grid, in-list search, sort (price/name).
- **Product detail** – Live Cutting now sent to `addToCart` (default off);
  "More like this" uses the real sibling products.
- **Cart** – real Redux cart, guest / loading / error / empty states.
- **Checkout** – summary from the cart. Invented delivery/platform/VAT
  numbers removed; promo field shown as not yet available.
- **Delivery details** – real city list from `cities/getCities`, validation.
- **Payment** – COD disabled automatically for non-COD cities; card or wallet
  details with formatting and validation.
- **Login / OTP** – endpoint and navigation fixes; paste/autofill of codes.
- **Account** – real user, working logout (clears cart), guest state;
  `EditProfile` registered (was unreachable).
- **Orders, tracking, alerts, live-cutting sessions** – sample data moved to
  `src/data/sampleData.js`, shown **only in `__DEV__` builds**; release builds
  show empty states instead of fake orders.

## 5. Web storefront (`web/`)

Vite + React 19 + TypeScript + React Router. Same endpoints and payloads as
the app, same tokens. Responsive (phone → desktop), shareable URLs, keyboard
focus styles, reduced-motion support, SPA-friendly. See `web/README.md`.

## 6. Validation done

| Check | Result |
|---|---|
| `scripts/check-rn.js` (TypeScript compiler in JS mode: syntax, undefined names, missing imports/exports, undeclared packages) on all 90 RN files | 0 issues (the original code: 29 issues) |
| Web bundle (esbuild, React 19) | builds without errors |
| Web in headless Chromium, 390 px and 1440 px, API mocked with fixtures | full journey passes: browse, category, search, product, wrong + right OTP, add to cart (incl. live cutting), checkout validation, payment, confirmation, account, 404, API-down state; no JS errors; no horizontal overflow |

**Not done here, please run locally:**

- `npm install`, `npm run lint`, `npm test`, and a device build — the npm
  registry was blocked in my environment, so ESLint/Jest/Metro could not run.
- The RN screens were not rendered (no simulator available). Check on a small
  Android phone and an iPhone with a notch.
- Your API (`192.168.18.26`) is on a private network, so cart item field names
  are read defensively (`normalizeCartItem` in `src/utils/format.js`). Confirm
  them against a real `cart/getItemByUserId` response.
- `web/`: `npm run typecheck` and `npm run lint` (React type packages weren't
  available to me; the code was bundled and run, not type-checked).

## 7. Known gaps (need backend endpoints)

Remove / update cart line · create order · payment provider · order list and
tracking · notifications · profile update · feedback · referral code and stats ·
live-cutting session status. Until then "Place order" validates and shows the
confirmation without charging or creating an order (same as before). Facebook
login button still has no handler; Google sign-in is not exchanged with the
backend (unchanged). Privacy / refund / terms rows were removed from Account
because they had no screens and crashed on tap; add them back with content.

## 8. Run and review

```bash
# mobile
npm install
npm run lint && npm test
npx react-native run-android   # or: cd ios && pod install && cd .. && npx react-native run-ios
TS_PATH=node_modules/typescript node scripts/check-rn.js "$PWD"

# web
cd web && cp .env.example .env && npm install && npm run dev
```
