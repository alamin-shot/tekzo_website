> [!CAUTION]
> ## ⛔ DO NOT CLEAR THE IMAGE CACHE (freeze since 2026-12-05)
>
> AWS S3 has disabled all access to our bucket (`AllAccessDisabled`), and CloudFront is gone. The product images the live site still shows come **only** from the Next.js image cache, `.next/cache/images`. In the standalone build it is `.next/standalone/.next/cache/images`, next to `server.js`. **It is currently the only copy of those images.**
>
> Until we are fully moved to MinIO (see `MINIO_VPS_SETUP.md` in salamat-pos), and the images are restored there:
>
> - **Do not** delete `.next/`, `.next/cache` or `.next/cache/images`, on the server or locally.
> - **Do not** redeploy with a fresh `git clone` or a clean build folder, unless the cache folder has been backed up and copied into the new build.
> - **Do not** follow the "delete `.next`" or "delete `.next/cache/images`" steps in `docs/diagnosis/00-cleanup-plan.md` yet.
> - **Back it up first:** `tar czf ~/next-image-cache-$(date +%F).tar.gz <app>/.next/cache/images`, then copy it off the server.
>
> Cached images expire after 31 days (`minimumCacheTTL`). After that, Next.js tries to fetch them from AWS again and they break. Back them up now, not later.
>
> **When everything is ready** (MinIO is live, images are restored there, and the site is verified showing them), remove this notice. Then clear the cache once so the site rebuilds it from MinIO.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
