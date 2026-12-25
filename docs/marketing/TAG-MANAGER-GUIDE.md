# Tag Manager guide: get the data back and keep the site fast

**For:** the person who manages Google Tag Manager (`GTM-P2B3DNBX`). **Written:** 25 December 2026.

Do the steps in order. Publish each one on its own, so a problem is easy to trace and to undo (Versions → choose the previous version → Publish).

## What changed on the website

The tags stopped loading for visitors who did not tap "Accept" on the cookie banner (from 24 December). With the next website release:

| Visitor | Tags |
|---|---|
| Accepts, or ignores the banner | Load |
| Declines | Do not load, and the order is not reported |

On the page after an order (`/order/successful`) the tags now start at once. On other pages they start about 6 seconds after the page has loaded, as before.

Please add a note in GA4 for 24 December and for the release day. The visits lost in between can't be recovered.

**Please tell us:** did GA4 drop on 24 December, or already around 24 November? The 6-second wait was added in November.

## Step 1. Use the website's order ID (do this first)

The purchase tags for GA4, Meta and TikTok use a random `event_id`. When the backend starts sending sales too, every sale would count twice.

1. Variables → New → Data Layer Variable. Name: `DLV - event_id`. Data layer name: `event_id`.
2. In the three **purchase** tags only, change the event ID to `{{DLV - event_id}}`.
3. Preview with a test order. The ID must look like `purchase.<invoice number>`, the same in all three.

Leave the other tags (view, add to cart, checkout) as they are: only a purchase has this ID.

## Step 2. Let Google load one file instead of two

Google added this on 12 October 2026 ([Google's guide](https://support.google.com/tagmanager/answer/16659369?hl=en)). The second file kept a slow phone busy for about 0.9 seconds in our test.

1. Overview → "Optimize your Tag Manager container" → Review details (or Get started) → Preview changes → Add to workspace.
2. In Preview, check that GA4 hits still go to `server.tekzo.com.bd`. Someone reported that this setting was ignored after the change. If the hits go to `google-analytics.com` instead, do not publish.
3. Check that `page_view`, `view_item`, `add_to_cart`, `begin_checkout` and `purchase` still arrive once each.
4. Submit.

## Step 3. Start the tags one by one

**Only after the next website release is live.** Before that, these events don't exist and the tags would never run.

Today everything starts together and a slow phone freezes for about 3 seconds. The website now sends three events, about a second apart, and waits while someone is tapping.

1. Triggers → New → Custom Event, three times: `tags_meta`, `tags_tiktok`, `tags_clarity`.
2. Replace the "All Pages" trigger on these tags only:

| Tag | New trigger |
|---|---|
| Meta `PageView` | `tags_meta` |
| TikTok base code (the Custom HTML tag) | `tags_tiktok` |
| Microsoft Clarity | `tags_clarity` |

3. Leave the GA4, Google tag and Conversion Linker triggers alone, and all view, cart, checkout and purchase tags.
4. In Preview, check the home page, a product page, add to cart, checkout and a test order. Meta and TikTok must get each event once, and `PageView` once per page load. Look closely at **TikTok on a product page**: its product view can now run before the base code. If it is missing, put the TikTok base code back on "All Pages".

## Step 4. Prepare Meta and TikTok on the server

Meta and TikTok are about half of the slowdown. The plan is to send their data from the servers and then remove both from the browser.

Please find out:

- Who has access to the server container (`server.tekzo.com.bd`)?
- Does it already send events to Meta? The GA4 tags pass Meta fields to it, so it probably does. If it sends **purchases**, it or the backend must stop: only one server may send a sale.
- Can it also send page views, product views and add to cart to Meta and TikTok?

Then run old and new together for 1 to 2 weeks and compare with the orders in the admin. Remove the browser tags only if the numbers hold. Retargeting audiences may shrink a little without the browser tags; if they drop too much, keep that tag.

A visitor who declines must stay out on the server too. The website sends nothing for them, so please don't add another source.
