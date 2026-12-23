import type { SocialProvider } from "@/types/social";

// NEXT_PUBLIC_* values are inlined at build time, so they are read literally.
export const CLIENT_IDS: Record<SocialProvider, string | undefined> = {
  google: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID,
  apple: process.env.NEXT_PUBLIC_APPLE_CLIENT_ID,
};

export const SOCIAL_PROVIDERS: SocialProvider[] = ["google", "facebook", "apple"];

/** Providers whose client id is configured in this build. */
export function enabledSocialProviders(): SocialProvider[] {
  return SOCIAL_PROVIDERS.filter((p) => Boolean(CLIENT_IDS[p]));
}

export function isSocialProvider(value: unknown): value is SocialProvider {
  return value === "google" || value === "facebook" || value === "apple";
}

export function requireClientId(provider: SocialProvider): string {
  const id = CLIENT_IDS[provider];
  if (!id) throw new Error("This sign-in option isn't configured.");
  return id;
}
