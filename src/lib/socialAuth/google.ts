import type { SocialToken } from "@/types/social";
import { requireClientId } from "@/lib/socialAuth/providers";
import { loadScript } from "@/lib/socialAuth/loadScript";

export async function googleToken(): Promise<SocialToken> {
  const clientId = requireClientId("google");
  await loadScript("https://accounts.google.com/gsi/client");
  const google = window.google;
  if (!google) throw new Error("Google sign-in is unavailable.");
  return new Promise<SocialToken>((resolve, reject) => {
    const client = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: "openid email profile",
      callback: (response) => {
        if (response.access_token) resolve({ token: response.access_token });
        else reject(new Error(response.error_description || "Google sign-in was cancelled."));
      },
      error_callback: () => reject(new Error("Google sign-in was cancelled.")),
    });
    client.requestAccessToken();
  });
}
