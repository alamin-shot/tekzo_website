import type { SocialToken } from "@/types/social";
import { requireClientId } from "@/lib/socialAuth/providers";
import { loadScript } from "@/lib/socialAuth/loadScript";

export let appleReady = false;

export async function appleToken(): Promise<SocialToken> {
  const clientId = requireClientId("apple");
  await loadScript("https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js");
  const apple = window.AppleID;
  if (!apple) throw new Error("Apple sign-in is unavailable.");
  if (!appleReady) {
    apple.auth.init({
      clientId,
      scope: "name email",
      redirectURI: process.env.NEXT_PUBLIC_APPLE_REDIRECT_URI || `${window.location.origin}/login`,
      usePopup: true,
    });
    appleReady = true;
  }
  const response = await apple.auth.signIn();
  const token = response.authorization?.id_token;
  if (!token) throw new Error("Apple sign-in was cancelled.");
  const first = response.user?.name?.firstName || "";
  const last = response.user?.name?.lastName || "";
  const name = `${first} ${last}`.trim();
  return name ? { token, name } : { token };
}
