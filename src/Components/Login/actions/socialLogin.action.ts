"use server";

import { setAuthCookies } from "@/Components/Login/actions/authCookies";
import { socialErrorMessage } from "@/lib/http/apiErrorMessage";
import { rec } from "@/lib/json";
import { isSocialProvider } from "@/lib/socialAuth";
import type { SocialAuthResult } from "@/types/social";
import fetchAPI from "@/utils/fetchAPI";

// Social sign-in (UPD-003): exchange a provider token for our access token.
// Returns instead of redirecting so the client can do a full navigation
// (the navbar re-reads the new cookie).
export async function socialLoginAction(provider: unknown, token: unknown, name: unknown, redirectParam: unknown): Promise<SocialAuthResult> {
  if (!isSocialProvider(provider) || typeof token !== "string" || !token) {
    return { success: false, message: "Sign-in failed. Please try again." };
  }
  try {
    const data = await fetchAPI(`/auth/social/${provider}`, {
      method: "POST",
      body: JSON.stringify(typeof name === "string" && name ? { token, name } : { token }),
    });
    const accessToken = rec(rec(data)?.data)?.access_token;
    if (!accessToken) return { success: false, message: "Invalid response from server." };
    await setAuthCookies(accessToken);
    const redirectTo = typeof redirectParam === "string" && redirectParam.startsWith("/") ? redirectParam : "/";
    return { success: true, message: "", redirectTo };
  } catch (error) {
    return { success: false, message: socialErrorMessage(error, provider) };
  }
}
