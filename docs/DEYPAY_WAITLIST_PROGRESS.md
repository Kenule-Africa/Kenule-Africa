# DeyPay Showcase and Waitlist: Implementation Progress

Internal tracker for the DeyPay product showcase at **`/deypay-waitlist`** on the Kenule Africa website. Briefs: `prompt.md` (first build) and `newupdate.md` (enhancement), both untracked at the repository root, plus direct owner instructions given during the session (listed below). This file covers the Kenule Africa website only. It is not the standalone DeyPay application's tracker and is never rendered on the public page.

## Owner instructions during the session (2026-12-08)

| Instruction | Status |
|---|---|
| Remove the logo background | Done: `public/assets/deypay/deypay-logo.png` (transparent, colour-to-alpha, original `depay.png` untouched) |
| Use the mark beside the D as the app icon in the mockup | Done: `public/assets/deypay/deypay-mark.png`, used as the app icon (home header, notifications, sign-up, notes) |
| Minimal, illustration-led copy; straight to the point | Done: wordy "What is DeyPay" and "Why DeyPay" sections removed; every section is one headline plus one line |
| No "illustrative" labels anywhere in the UI | Done: all captions, footer disclaimer and screen-reader labels removed. Kept only in this internal file and code comments |
| Real USDC and USDT icons from CoinGecko | Done: `public/assets/deypay/tokens/` (copied from the DeyPay repo, where they were downloaded from CoinGecko's CDN), with a linked "Powered by CoinGecko" credit in the footer |
| Total balance in naira; USDC and USDT balances in dollars; some activity as naira payouts | Done: total shows ₦ (an NGN equivalent, per FRS 32.2), token tiles show $, activity includes "-₦45,000.00" and "-₦30,000.00" bank payouts |

## Status against `newupdate.md`

| Requirement | Status |
|---|---|
| Africa-focused prediction market, prominent | Done: own section `#markets` and an ecosystem tile |
| Standalone interactive market demo (categories, featured market, chart, YES/NO, resolution, status) | Done: `Predictions.tsx` |
| Market screens in the phone mockup | Done: `markets` and `market` screens, "Follow a market" use case |
| Gift cards (showcase and phone) | Done: `GiftCards.tsx`, `giftCards` and `giftCardSell` screens, "Sell a gift card" use case |
| Global transactions (composer, rate, fee, tracking; phone journey) | Done: `Global.tsx`, `sendAbroad` and `track` screens, "Send abroad" use case |
| All verified currencies with capability distinctions | Done: 21 countries, 17 currencies, payout and funding direction, bank or mobile money (see below) |
| Narrative restructure | Done: Hero, One app (index), In action, Across Africa, Markets, Gift cards, Journey, Trust, FAQ, Waitlist |
| Hover and micro-interactions | Done: shared vocabulary in `deypay.module.css` (`.link`, `.btn`, `.lift`, `.liftIcon`, `.deviceHover`) |
| Mobile-first refinement | Done and checked at 320, 390, 820, 1280 and 1440px (see Verification) |
| Feature flag, waitlist, frontend-only | Preserved and re-verified |

## Product references and verified capabilities

Reference: [Kenule-Africa/Daypay](https://github.com/Kenule-Africa/Daypay) (public; read only, shallow-cloned outside this repository, never modified).

- `docs/01-FRS.md`: wallets (USDC, USDT), deposits, withdrawals, naira on-ramp and off-ramp, conversion with expiring quotes, internal transfers by username, Pay Anyone to Nigerian banks, external transfers, one transaction history, beneficiaries, QR codes and payment links, notifications, dashboard and navigation. The FRS lists **gift cards** (5.2) and **prediction markets** (5.3) as future modules needing separate approval; they are shown because the product owner directed it (`newupdate.md`).
- `docs/frontend/01-UI-DESIGN-RULES.md` and `frontend/app/globals.css`: palette, Lucide icons, app shell.
- `docs/providers/Switch-Docs/countries.md` and `guides/get-currencies.md`: currency coverage (below).

### Verified currency coverage

Source: the settlement provider's documented coverage (`countries.md`, and the coverage response in `guides/get-currencies.md`, dated 2026-08-04). The provider is not named publicly. Data lives in `src/data/deypay-currencies.ts`.

| Country | Currency | Channels | Send to (payout) | Add money from (funding) |
|---|---|---|---|---|
| Nigeria | NGN | Bank | Yes | Yes |
| Ghana | GHS | Mobile money | Yes | Yes |
| Kenya | KES | Mobile money, Bank | Yes | Yes |
| South Africa | ZAR | Bank | Yes | No |
| Côte d'Ivoire, Senegal, Benin, Mali | XOF | Mobile money | Yes | Yes |
| Gambia | GMD | Mobile money | Yes | Yes |
| Guinea | GNF | Mobile money | Yes | No |
| Liberia | LRD | Mobile money | Yes | Yes |
| Sierra Leone | SLE | Mobile money | Yes | Yes |
| Uganda | UGX | Mobile money | Yes | Yes |
| Tanzania | TZS | Mobile money, Bank | Yes | Yes |
| Rwanda | RWF | Mobile money | Yes | Yes |
| Ethiopia | ETB | Mobile money | Yes | No |
| Malawi | MWK | Mobile money | Yes | Yes |
| Zambia | ZMW | Mobile money | Yes | Yes |
| Cameroon | XAF | Mobile money | Yes | Yes |
| Gabon | XAF | Mobile money | Yes | No |
| DR Congo | CDF | Mobile money | Yes | Yes |

Digital assets held by customers: USDC, USDT. Local currencies are settlement currencies, never shown as wallet balances (the naira total is an equivalent).

Gaps, documented rather than invented:

- **cNGN** is listed by the provider as a supported stablecoin but is not a DeyPay wallet asset in the FRS, so it is not shown.
- The provider lists many networks (Ethereum, Base, Polygon, Solana, Tron and more). DeyPay's production networks are unconfirmed, so no network is named.
- No coverage outside Africa is documented. The page says "21 countries" and never claims global corridors beyond them.
- Rates and fees on the page are example values (`exampleRate` in the data file), not quotes.
- Per-country launch availability depends on approvals.

### Prediction markets

Ten example markets in `src/data/deypay-markets.ts`, each with an objective resolution source (NBS, CAF, Federal Ministry of Works, Ghana Statistical Service, LAMATA, Eskom, CBN, the Recording Academy, Billboard). Seven are Nigerian; Ghana, Kenya and South Africa are also represented. Filters: All, Nigeria (by country), Economy, Tech, Sports, Culture, Infrastructure. Probabilities and histories are generated deterministically. The demo is non-transactional: YES or NO only explains what a share pays.

### Gift cards

No gift card brands are verified, so cards are shown by category (Shopping, Gaming, Streaming, App stores, Travel) with in-house card art. Sell and buy rates are example values (`giftCardExampleRate`). No brand logos, partnerships or discounts.

## Decisions

- **Logo:** the transparent wordmark is derived from `depay.png` with the GIMP colour-to-alpha method (composited on white it reproduces the original pixels), upscaled 3x bicubic before conversion for smoother edges. The JPEG source is low-resolution (wordmark 311x47px), so the logo is never shown wider than 230px.
- **Palette:** plum sampled from the logo (`#5b1a7b`, shadow `#210c2d`), ink and paper from DeyPay's app tokens. Scoped to the route.
- **Pictures over paragraphs:** each section is a headline, one line, and an interactive visual.
- **Example data stays consistent:** 1 USDT = ₦1,520.00 everywhere; total ₦1,952,440.00 = (842.10 + 442.40) × 1,520; Kenya 100 USDT × 129.20 = 12,920 KES; gift card $50 × 0.83 = 41.50 USDT; journey balances add up.
- **Flags:** local SVGs from [flag-icons](https://github.com/lipis/flag-icons) (MIT), in `public/assets/deypay/flags/`, because Windows does not render emoji flags. 21 files, 53 KB.
- **Motion:** CSS only plus small observers. The use cases and journey autoplay once on first view, never loop, pause when scrolled away, and offer Pause, Play and Replay. Charts draw once per market change; the transfer route animates once per change. `prefers-reduced-motion` turns all of it off.
- **Interaction vocabulary:** one easing curve, three durations, transforms and colour only (no layout shift), with hover mirrored on `:focus-visible` and `:active`. The phone lift on hover applies only to `(hover: hover)` devices.
- **Feature flag:** `src/lib/features.ts` is the single source. The page calls `notFound()` (a real 404), the sitemap filters on it, and the homepage and LegitLab Academy pages pass the link to their client headers.

## Files

Created: `src/lib/features.ts`; `src/app/deypay-waitlist/page.tsx`; `src/data/deypay.ts`, `deypay-currencies.ts`, `deypay-markets.ts`; `src/components/deypay/` (`Hero`, `Ecosystem`, `UseCases`, `Global`, `Predictions`, `GiftCards`, `Journey`, `Trust`, `Waitlist` with FAQ, `DeyPayHeader`, `DeyPayFooter`, `DeyPayLogo`, `DeyPayMotion`, `GiftCardArt`, `ProbabilityChart`, `ui`, `useStepPlayer`, `WaitlistForm`, `waitlistStore`, `phone/Phone`, `phone/screens`, `deypay.module.css`); `public/assets/deypay/` (logo, mark, tokens, flags).

Modified: `src/app/sitemap.ts`, `src/app/page.tsx`, `src/components/nav/OraviaHeader.tsx`, `src/components/sections/OraviaHeroSection.tsx`, `OraviaVenturesSection.tsx`, `OraviaFooter.tsx`, `src/components/legitlab/AcademyHeader.tsx`, `src/app/legitlab-academy/page.tsx`, `.env.example`, `README.md`, `docs/setup.md`.

## Environment configuration

```env
DEYPAY=enabled    # page, nav links (homepage and LegitLab Academy), sitemap entry
DEYPAY=disabled   # default; also any other value, empty or unset
```

Read on the server only; trimmed and case-insensitive. The homepage, academy page, sitemap and DeyPay page are statically rendered, so the value is captured at build time: **restart `npm run dev` locally, and rebuild and redeploy in production** (on Vercel, change the variable and redeploy). Environments: local (`.env`) and production (Vercel). When disabled, homepage DeyPay links fall back to `#ventures` and `#contact`.

## Waitlist backend (added 2026-12-10)

DeyPay signups are stored in Supabase next to the TOMORROW list and managed from the existing admin panel at `/admin`. No new admin panel.

- **Database:** `backend/migrations/003_waitlist_lists.sql` moves uniqueness from `email` to (`event`, `email`), so one person can join both lists, and limits `event` to `tomorrow` or `deypay`. Re-runnable. Apply with `npm run db:migrate -- 003_waitlist_lists.sql` (or paste it into the Supabase SQL Editor). Until it is applied, a DeyPay signup from someone already on the TOMORROW list is reported as a duplicate.
- **API:** `POST /api/deypay-waitlist` with `{ email }`. Returns 404 unless `DEYPAY=enabled`; requires a same-origin request; JSON only, 4 KB cap; rate limits per list (8 per IP per hour, 3 per email per hour; same limiter table as TOMORROW, separate keys); a hidden `website` honeypot field gets a normal 201 and stores nothing. Responses: 201 created, 409 `DUPLICATE_EMAIL`, 400 invalid, 429 limited, 503 limiter unavailable, 500 failure.
- **Shared code:** `backend/lib/waitlist-route.ts` runs registration for both lists. `/api/waitlist` (TOMORROW) now uses it with unchanged messages and limits, and gains the server-side honeypot.
- **Admin:** `/api/admin/stats`, `/subscribers` and `/export` take `?list=tomorrow|deypay` (default `tomorrow`, so existing links keep working; unknown values get 400). The dashboard has a TOMORROW / DEYPAY switch, kept in the URL (`/admin/dashboard?list=deypay`). CSV files are named `deypay-waitlist-YYYY-MM-DD.csv`.
- **Frontend:** `src/components/deypay/waitlistStore.ts` (`apiWaitlistStore`) posts to the API and remembers on the device that the visitor joined (`localStorage["kenule.deypay.waitlist.v1"]`), so returning visitors see their confirmation. The form shows a pending state, duplicates, rate limits and server errors, and says the email is only used for DeyPay updates.

## Verification

Run on 2026-12-08 against `next dev` with `DEYPAY=enabled`, using headless Chrome over CDP (scripted screenshots, DOM metrics and interactions).

| Check | Result |
|---|---|
| TypeScript (`tsc --noEmit`, whole repo) | Pass, 0 errors (after the enhancement) |
| ESLint (changed files) | Pass, 0 problems on the first build. Re-run after the enhancement was stopped by the system for low memory; **not yet re-run** |
| Flag parsing (`features.ts`, 12 values: enabled, ENABLED, padded, disabled, unset, empty, blank, true, 1, yes, enable, "enabled,") | Pass, 12 of 12 |
| Horizontal overflow | None at 320, 390, 820, 1280 and 1440px (`scrollWidth` equals viewport; flagged children sit inside intentional scroll rails) |
| Console errors and warnings | None captured |
| Waitlist | Pass: invalid email (inline error, `aria-invalid`, focus), valid save (trimmed and lower-cased, focus to confirmation), reload restores the saved state, duplicate notice, corrupt storage treated as empty, blocked storage shows an error |
| Visual review | Desktop and mobile screenshots of every section and all six new phone screens reviewed; fixes applied (see Decisions and git diff) |
| Production build, disabled-route 404 and sitemap in a production server | **Not yet run.** The dev server was stopped by the system for low memory; builds need the owner's go-ahead (see Limitations) |

## Limitations

- **Outstanding checks:** `npm run lint` after the enhancement, `npm run build`, and a production check that `/deypay-waitlist` returns 404 and is absent from `/sitemap.xml` with `DEYPAY` unset (and 200 and present with `DEYPAY=enabled`). The 404 relies on Next's `notFound()` in a statically rendered page, which serves the framework 404 with an HTTP 404 status.

- Gift cards and prediction markets are future modules in the FRS. Real-money availability needs legal and regulatory approval, especially prediction markets.
- CoinGecko and issuer trademark permissions for the token icons are unverified (the DeyPay repo's `tokens/SOURCES.md` flags the same). Confirm before production.
- The transparent logo is derived from a low-resolution JPEG. A vector or high-resolution original from the brand owner would be sharper.
- The homepage ventures card still describes DeyPay with older copy ("multi-currency savings, prediction pools"); it predates this work and was left unchanged.
