# Architecture: where code goes

Current since 23 December 2026. If an older document names a different path, use the "Moved" table below.

## The folders

| Folder | Holds | Must not |
|---|---|---|
| `src/app/` | Only the files Next.js needs to create a URL: `page`, `layout`, `route`, `error`, `not-found`, `robots`, styles | Hold UI parts, helpers or request code |
| `src/Components/` | The interface, grouped by feature. It only draws | Hold state or effects, call `fetch` or name an API address |
| `src/services/` | Everything that talks to the backend or to our own `/api` routes | Hold UI |
| `src/helpers/` | **Every helper**: functions that format, filter, sort, check or convert something for the shop | Call `fetch` (a few call a function from `services`) |
| `src/data/` | **All fixed data**: lists, menus, tables, texts, demo data | Hold logic or styling |
| `src/lib/` | Technical building blocks that know nothing about a feature: JSON checks, HTTP, SEO builders, social login, guest cart storage, redirects, fonts | Make network calls, or import from `helpers` or `services` |
| `src/hooks/` | **Every hook.** All state, effects, refs and handlers | Return JSX, call `fetch` |
| `src/stores/`, `src/context/` | State shared by several features (Zustand), and the providers around it | Call `fetch` |
| `src/types/`, `src/config/`, `src/tracking/` | Types, environment and feature switches, analytics events | |

Imports go one way: `app` → `Components` → `hooks` → `services` → `helpers` → `lib` → `data`. Exceptions: five helpers call a function from `services`, and one data file (`compareResult.data.ts`) uses a helper. Metadata in `services` may be re-exported by a page.

A URL exists only if `src/app/` has a `page` or `route` file for it ("Route Handlers are only available inside the `app` directory", Next.js docs), so those files cannot leave it. All `route.ts` files are together in `src/app/(routes)/`. Next.js leaves a folder name in brackets out of the URL: `(routes)/api/search/route.ts` is still `/api/search`. A route file is one line; its code is in `src/services/`:

```ts
export { POST } from "@/services/routes/clientFetch.route";
```

Exception: `export const revalidate = …` and other route settings must be written in the `page` or `route` file itself, because Next.js reads them there.

## Inside `src/hooks/`

The path mirrors the component, so a hook is easy to find:

| Used by | Hook |
|---|---|
| `Components/Checkout/…` | `hooks/Checkout/useCheckoutCart.ts` |
| `Components/Dashboard/AddressBook/AddAddressPopup.tsx` | `hooks/Dashboard/AddressBook/AddAddressPopup/use….ts` |
| `context/CounterContext.tsx` | `hooks/context/useCounterSync.ts` |
| Several features | directly in `hooks/`, such as `useBodyScrollLock.ts` |

- A component calls its hook and draws the result. Put `useState`, `useEffect`, `useRef`, `useMemo` and similar in a hook. Keep one in a component only when a hook can't work there, and say why in a comment.
- The small readers `useCompare`, `useCounter`, `useDashboardTheme`, `useAffiliate` and `useCheckoutPreload` stay beside their context, because they need its private object.
- `globals.css` leaves `hooks/Dashboard` out of the shop's stylesheet, as it does `Components/Dashboard`. If a dashboard hook with class names is used in the shop, add it there.

## Inside `src/helpers/` and `src/data/`

Both mirror the component's path, like `hooks/`:

| Used by | Helper | Data |
|---|---|---|
| `Components/SellYourDevice/…` | `helpers/SellYourDevice/sellYourDevice.helpers.ts` | `data/SellYourDevice/sellYourDevice.data.ts` |
| `Components/Dashboard/…` | `helpers/Dashboard/…` | `data/Dashboard/…` |
| Several features | directly in `helpers/`, such as `media.ts`, `formatHtml.ts`, `stock.ts` | directly in `data/`, such as `imageHosts.data.ts` |

What stays with the code that uses it:

- **Large custom styles:** CSS modules in `src/app/styles/<page>/` (`styles/offers/`). Only the page that imports them loads them.
- **Styling:** class names, style objects and slider breakpoints (`checkoutStyles.ts`, `BusinessForm/styles/`).
- **A single value** used in one file, such as a delay, a limit or a storage key, and the small functions a hook passes to React.
- **Technical tables** inside `lib/`, and `GUEST_ENDPOINTS` in `services/routes/clientFetch.route.ts`: it decides what works without login, so it stays beside that check.
- **A list of components** is not data: `AboutHeading/aboutHeadingTabs.ts`.

Types that belong to one component or hook are in `src/types/components/` and `src/types/hooks/`.

- **Capital letters matter.** Windows treats `helpers/dashboard` and `helpers/Dashboard` as one folder, the Linux server does not. Use the component's spelling.
- **Class names in `helpers/Dashboard` or `data/Dashboard`:** `globals.css` leaves these folders out of the shop's stylesheet, apart from the files it lists. If the shop uses one of them, add it there.

## Inside `src/services/`

| Folder | Runs on | Holds |
|---|---|---|
| `http/` | both | The three fetch wrappers. `fetchPublicAPI` (public, cached), `fetchAPI` (login cookie → Bearer), `clientFetchAPI` (browser → `/api/client-fetch`) |
| `api/` | server | Public reads, one function each, by domain. Import from `@/services/api` |
| `account/` | server | Dashboard reads for the signed-in customer |
| `auth/` | mixed | Login, register and social login Server Actions; password reset (browser); the proxy's session check |
| `contact/` | server | Contact form Server Action |
| `customer/` | browser | Cart, coupon, checkout, address, profile, orders, reviews, wishlist, warranty, sell requests, logout |
| `storefront/` | browser | Public data loaded in the browser: products, search, districts, EMI, popup |
| `metadata/` | server | `generateMetadata` for each dynamic page |
| `media/` | server | Reads uploaded pictures: `bannerTheme.service.ts` takes a deal's colours from its banner, and `productPhoto.service.ts` finds the product inside its photo, both with `sharp`. Never export them from `api/index.ts`: client components import that file |
| `routes/` | server | The code behind `/api/*` and `llms.txt`, including `revalidate/` (the POS webhook) |
| `sitemap/` | server | The code behind every sitemap |
| `unused/` | none | Three old JavaScript fetchers nothing imports |

`fetchAPI.ts` starts with `"use server"`. Keep that line: client components call it as a Server Action (known bug #4 in AUDIT_NOTES).

## Rules for requests

- **Reads give up after 20 seconds** (`lib/http/readTimeout.ts`; 8 seconds for the login check in `proxy.ts`). The error has status 504, so cached pages keep their last good version.
- **POS dates have no time zone and are Bangladesh time.** Read them with `parseBdTime` (`helpers/bangladeshTime.ts`), never with `new Date()`.
- **Never put a timeout on a request that writes** (orders, payments, addresses). The API may still finish it, and the customer would send it again.
- Use `withReadTimeout`, not an `AbortSignal`, in the shared fetch wrappers. A signal makes Next.js stop sharing identical requests within a page.
- Check every "go back to" address with `safeRedirectPath` (`lib/safeRedirect.ts`).

## Rules for Google

- **A page that is one thing** (product, outlet, post, offer, job, category): its loader calls `failPage(err)`. Unknown answers 404; a broken API is an error, never a 404, so Google does not drop a page that exists.
- **Lists with pages:** build the canonical with `pagedCanonical()` and the title with `pagedTitle()` (`lib/seo/pagination.ts`). Plain `?page=2` is its own page; filtered or sorted lists point at the main address.
- **Titles:** leave the site name out; the layout adds "| TEKZO". Pass admin titles through `withoutSiteName()`.
- **Breadcrumbs:** give `<BreadcrumbJsonLd>` the trail the page shows.
- **Category links:** use the API's slug as it is (`iPad`, not `ipad`); that is the address in the sitemap and canonical. Brand links are lowercase.
- **Barcodes:** `lib/seo/productCodes.ts` sends `gtin` and `mpn` when the API has them, and drops a GTIN with a wrong check digit.
- **No `generateStaticParams`** on a page that reads `searchParams`: an empty list during a build makes every such page answer 500.

## Tests

| Command | What it does |
|---|---|
| `npm test` | Unit tests in `tests/unit/` (about a second) |
| `npm run test:e2e` | Browser tests in `tests/e2e/`, in installed Chrome (under a minute) |

The browser tests start the shop on port 3100 with a fake API on port 4100, so they never place a real order. Stop your own `npm run dev` first: Next.js allows one dev server per project. The shop data they use is in `tests/e2e/fake-api/fixtures.mjs`.

Tests have their own `tests/tsconfig.json`, so `next build` never needs the test packages.

## Adding things

- **New API call from the browser:** add a function to the matching `services/customer/*.service.ts` and call it from the hook.
- **New state in a component:** a `use…` file in `src/hooks/`, under the component's path.
- **New helper or fixed list:** `src/helpers/` or `src/data/`, under the component's path.
- **New public read on the server:** add it to `services/api/<domain>` and export it from `services/api/index.ts`.
- **New page:** `page.tsx` in `app/`, its parts in `Components/<Feature>/`, its metadata in `services/metadata/`.
- **New `/api` route:** the code in `services/routes/`, plus a one-line `route.ts` in `src/app/(routes)/`.
- **New page-seo key for the webhook:** `data/routes/revalidate/seoPaths.data.ts`.

## Moved on 23 December 2026

| Before | Now |
|---|---|
| `src/lib/api/` | `src/services/api/` |
| `src/lib/http/{fetchAPI,fetchPublicAPI,clientFetchAPI}.ts` | `src/services/http/` |
| `src/lib/homeQuote.ts` | `src/services/api/homeQuote.ts` |
| `src/lib/cartPreview.ts`, `src/utils/getAuthUser.ts` | `src/services/customer/` |
| `src/lib/seo/sitemapSources.ts` | `src/services/sitemap/` |
| `src/fetch-API/{getAuthUser,getRecentOrder}.ts` | `src/services/account/` |
| `src/library/{getFeatureProduct,getHomeCategories}.ts` | `src/services/storefront/` |
| `src/utils/*` (the rest), `src/lib/utils/*` | `src/helpers/` |
| `src/utils/{fetchAPI,fetchPublicAPI,clientFetchAPI}.ts` (re-exports) | Removed; import from `services/http` |
| `src/app/api/revalidate/route/` | `src/services/routes/revalidate/` |
| `src/app/api/`, `src/app/llms.txt/`, every `sitemap.xml` folder in `src/app/` | `src/app/(routes)/…`, same URLs |
| `src/Components/<Feature>/…/hooks/use*.ts` | `src/hooks/<Feature>/…/use*.ts` |
| `src/context/affiliate/use*.ts` | `src/hooks/context/affiliate/` |
| `src/Components/<Feature>/…/*.helpers.ts` | `src/helpers/<Feature>/…` |
| `src/Components/<Feature>/…/*.data.ts(x)`, menus, translations | `src/data/<Feature>/…` |
| `src/Components/<Feature>/…/*.types.ts`, `src/hooks/…/*.types.ts` | `src/types/components/…`, `src/types/hooks/…` |
| `src/lib/{address,media,formatHtml,formatPostDate,fixContentLinks,orderAccess,orderSummary,outletFormat,plainDescription}.ts` | `src/helpers/` |
| `src/lib/dashboard/`, `src/lib/search/`, `src/lib/catalogFilters` | `src/helpers/{Dashboard,search,Catalog}/` |
| `src/lib/affiliate/` | `src/helpers/Affiliate/`; the demo data in `src/data/Affiliate/mockData` |
| `src/app/**/_components/*.tsx` | `src/Components/<Feature>/` |
| `src/app/**/_components/page.metadata.ts` | `src/services/metadata/<page>.metadata.ts` |
| `src/Components/Login/actions/`, `src/Components/Contact/actions.ts` | `src/services/auth/`, `src/services/contact/` |
