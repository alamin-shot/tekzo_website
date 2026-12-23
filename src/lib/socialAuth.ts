// Browser-side provider tokens for social sign-in / account linking (UPD-003).
// Each SDK is loaded on demand the first time its button is used; nothing is
// loaded on pages where no provider is configured.
//
// Google:   GIS token client (scope "openid email profile") → access_token
// Facebook: FB.login({ scope: "email" })                     → authResponse.accessToken
// Apple:    AppleID.auth.signIn() (popup)                    → authorization.id_token (+ name on first sign-in)
import type { SocialProvider, SocialToken } from "@/types/social";
import { googleToken } from "@/lib/socialAuth/google";
import { facebookToken } from "@/lib/socialAuth/facebook";
import { appleToken } from "@/lib/socialAuth/apple";
export { SOCIAL_PROVIDERS, enabledSocialProviders, isSocialProvider } from "@/lib/socialAuth/providers";

/** Run the provider's own sign-in UI and return its token. */
export function getSocialToken(provider: SocialProvider): Promise<SocialToken> {
  if (provider === "google") return googleToken();
  if (provider === "facebook") return facebookToken();
  return appleToken();
}
