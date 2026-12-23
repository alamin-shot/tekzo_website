// A local-network API (the backend team's dev machine) also serves media
// from that machine (MinIO on :9000). Same rule as `isLanApi` in
// next.config.mjs: decided by the API address, never on for a public API.
const API_URL = process.env.NEXT_PUBLIC_API_URL || "";
export const LAN_API: URL | null = /^https?:\/\/(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(API_URL) ? new URL(API_URL) : null;

// Keep in sync with images.remotePatterns in next.config.mjs.
export const ALLOWED_IMAGE_HOSTS = [
  "d2c2zgda4zwbg9.cloudfront.net",
  "web-api.tekzo.com.bd",
  "web-api.salamatinnovation.com",
  "salamat-innovation.s3.ap-south-1.amazonaws.com",
  ...(LAN_API ? [LAN_API.hostname] : []),
];

// URL prefixes of the hosts our uploaded media is served from. Components that
// only render known media URLs (and fall back to /placeholder.jpg otherwise)
// check against this list. CloudFront served the old AWS S3 bucket;
// web-api.tekzo.com.bd/media serves the MinIO bucket that replaced it.
export const MEDIA_URL_PREFIXES = [
  "https://d2c2zgda4zwbg9.cloudfront.net/",
  "https://web-api.tekzo.com.bd/",
  ...(LAN_API ? [`http://${LAN_API.hostname}:9000/`, `http://${LAN_API.hostname}:8000/`] : []),
];
