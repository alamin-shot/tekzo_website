import type { SocialToken } from "@/types/social";
import { requireClientId } from "@/lib/socialAuth/providers";
import { loadScript } from "@/lib/socialAuth/loadScript";

export let facebookReady = false;

export async function facebookToken(): Promise<SocialToken> {
  const appId = requireClientId("facebook");
  await loadScript("https://connect.facebook.net/en_US/sdk.js");
  const fb = window.FB;
  if (!fb) throw new Error("Facebook sign-in is unavailable.");
  if (!facebookReady) {
    fb.init({ appId, version: "v19.0", cookie: false, xfbml: false });
    facebookReady = true;
  }
  return new Promise<SocialToken>((resolve, reject) => {
    fb.login(
      (response) => {
        const token = response.authResponse?.accessToken;
        if (token) resolve({ token });
        else reject(new Error("Facebook sign-in was cancelled."));
      },
      { scope: "email" },
    );
  });
}
