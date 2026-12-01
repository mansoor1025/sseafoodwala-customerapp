# SeafoodWala — UI/UX Audit & Implementation Plan

Scope: `mansoor1025/sseafoodwala-customerapp` (React Native 0.76, JS) and the
Figma file *Seafoodwala Pvt Ltd — App Design* (45 frames on page "App Design").

## 1. What is actually wired to the backend

| Area | Status |
|---|---|
| Categories, banners, home sections, category → products | Real (`admin/api`, `api/category/...`) |
| City list | Real (`admin/api/cities/getCities`) |
| Phone OTP login, token refresh | Real (`users/sentOtp`, `users/verifyOtp`, `users/refreshAccessToken`) |
| Add to cart, fetch cart | Real (`cart/addToCart`, `cart/getItemByUserId`) → Redux `cart` slice |
| **Cart screen** | Static: renders 3 hardcoded items and a fixed "2500 PKR" total, ignoring the real cart in Redux |
| **Checkout, billing, payment, card info, confirm** | Static UI. No order-creation or payment endpoint exists in the code; every line item and total is hardcoded |
| Orders, tracking, notifications, session history, referral stats | Static sample data |
| Settings / profile | Shows a hardcoded name, phone and photo; Logout button does nothing |
| Search bars, filter button | Not functional |

The redesign therefore keeps every real integration exactly as is, connects
screens to data that already exists in the app (cart → Redux, profile →
auth store, logout → `useAuthStore.logout`), and does **not** invent order or
payment APIs. Screens without a backend are redesigned and clearly left as
presentation-only, with the gap listed under "Known issues".

## 2. Bugs found while auditing

1. `Platform` is used in ~25 `StyleSheet`s without being imported.
2. "Resend OTP" posts to `/sentOtp`; the send call uses `/users/sentOtp`.
3. After OTP success the app calls `navigate(loginBackScreen)`; when login was
   opened without a return screen this is `undefined`.
4. Product detail's Live Cutting toggle is never sent — add-to-cart always
   passes `isLiveCutting = 0`. Toggle also defaults to **on**.
5. Product detail weight label is hardcoded "Kg"; header shows the *initial*
   count, not the selected one.
6. Every product card shows "In Stock" and a 5-star "(5.0)" rating — neither
   comes from data. This is misleading to customers.
7. Recommended rows on detail/checkout use mock objects with the wrong field
   names (`fishEnglishName`, `itemImage`), so they render blank names.
8. City selected on iOS is stored as the label ("Karachi (COD)") but on
   Android as the value ("Karachi").
9. Weight stepper can go to 0 kg and still add to cart.
10. Home header shows a hardcoded personal photo (`mansoor.jpg`) to every user.
11. `SessionHistoryScreen`, `FeedBackTags`, `Emojis` render lists without keys.

## 3. Visual / UX problems (code and Figma)

- **Type scale**: 24 different font sizes in use, including 6, 7, 8 and 9 px
  text on product cards — unreadable on a phone and below accessibility minimums.
- **Touch targets**: weight steppers are 15×15 px; "Add to cart" is 16 px tall.
- **Product cards**: three cards per row on a 390 px screen (~110 px each)
  holding name, Urdu name, stock, rating, price, weight stepper and button.
  The Figma has the same density; it is the root cause of the cramped feel.
- **Colour**: 7 different greys/blacks written as ad-hoc rgba values; two
  oranges (`#FD8D1F` and `#FD8D18`); orange used for every button, price,
  stepper and label, so the primary action never stands out.
- **Shadows/radii**: each component defines its own shadow block and radius
  (3, 5, 7, 8, 10, 12, 15, 30).
- **Headers**: back-button header duplicated with ad-hoc styling; the home
  header has a menu icon that does nothing.
- **States**: no loading, empty or error state anywhere; failed requests leave
  blank screens.
- **Forms**: inputs use placeholder text as sample data ("3330246433",
  "Usman Ahmmed") which looks like pre-filled values; no inline validation.

## 4. Design direction

Keep the Figma brand variables as the source of truth:
`Primary #07427A`, `Secondary #4086C2`, `Button/accent #FD8D1F`, Instrument Sans.

- Blue = brand, trust, navigation, selected state, prices.
- Orange = the single primary action per screen (Add to cart, Checkout),
  offers and badges only.
- Calm neutral surfaces (cool off-white `#F5F8FB`, white cards, one border
  colour) so food photography carries the colour.
- 2-column product grid with 4:3 photography, 15–16 px names, 44 px touch
  targets; Urdu names kept (they are a real differentiator for this audience).
- One type scale (12/13/14/16/18/22/28), one spacing scale (4-pt), three radii.

## 5. Implementation plan

1. `src/theme` tokens + `src/components/ui` primitives (no new dependencies).
2. Home → product list → product detail.
3. Cart (real Redux data) → checkout (summary from cart) → billing → payment →
   confirmation.
4. Auth, onboarding, settings, orders, tracking, notifications, live cutting,
   feedback, referral.
5. React web storefront (`web/`) sharing tokens and API contracts.
6. Validation: parse/import checks for every RN file; web app bundled and
   rendered in Chromium at phone and desktop widths.
