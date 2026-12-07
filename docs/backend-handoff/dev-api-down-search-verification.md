# Dev API is down: the `/search` fix can't be checked

**Date:** 7 December 2026
**Status:** resolved. The dev API is back on port 8000 with the `/search` fix, and every check below passed on 7 December 2026.
**Blocks:** checking the `/search` filter fix (see `search-endpoint-filters.md`), and all local website development.

## Problem

The dev API at `http://192.168.68.63:8000/api/v1` refuses every connection. The machine is reachable, but nothing listens on port 8000.

| Check | Result |
|---|---|
| `ping 192.168.68.63` | Replies (3–4 ms): the machine is on |
| `GET :8000/api/v1/settings` | Connection refused |
| `GET :8000/api/v1/search?query=iphone` | Connection refused |
| Ports 80, 443, 8001, 8080 | Connection refused |
| Port 9000 (MinIO, images) | Responds (403): only the image server is running |

Every endpoint fails, not just `/search`, so the Laravel API process is stopped.

### Reproduction

```bash
curl -sS -m 15 http://192.168.68.63:8000/api/v1/settings
# curl: (7) Failed to connect to 192.168.68.63:8000 after 2071 ms: Could not connect to server
```

## What we need

1. **Start the API again on port 8000,** reachable from the local network (not only `127.0.0.1`). For example:
   ```bash
   php artisan serve --host=0.0.0.0 --port=8000
   ```
   Or restart the web server or container that normally serves it.
2. **Deploy the `/search` filter fix to the dev API too.** Your reply says it is live on production, but the website team works against dev.
3. **Clear the response cache** after deploying (`DELETE /response-cache`).
4. **Tell the frontend team** when steps 1–3 are done.

Optional: send us the production API address too, so we can also check the fix there with read-only `GET` requests.

## How we will check the fix

The expected totals come from your reply. They change as stock and prices change.

| Request (`/api/v1/search?query=iphone…`) | Expected |
|---|---|
| no filter | 104 |
| `&stock=in_stock` | 95, all `is_stock: true` |
| `&stock=out_of_stock` | 9, all `is_stock: false` |
| `&brand=apple` | 23, all Apple |
| `&category=iphone` | 18, no phone cases |
| `&min_price=100000` | 10 |
| `&max_price=50000` | 86 |
| `&sort_by=price_asc` | Prices go up, sold-out products last |

On the website, we will check the same filters on `/search?search=iphone`. We will also check that changing a filter goes back to page 1, and that page 2 keeps the filters.

## Website status

The website is ready and needs no further changes. The search page sends `query`, `page`, `brand`, `category`, `stock`, `min_price`, `max_price` and `sort_by`, and shows the results exactly as the API returns them.
