// Returns true if the URL is a playable video file
export function isVideoUrl(url: unknown) {
  if (!url) return false;
  return /\.(mp4|webm|ogg|mov|m3u8)(\?|$)/i.test(String(url));
}
