"use server";

import { redirect } from "next/navigation";
import { setAuthCookies } from "@/Components/Login/actions/authCookies";
import { errMessage, rec, requireString } from "@/lib/json";
import { RATE_LIMIT_MESSAGE, apiStatus } from "@/lib/http/apiErrorMessage";
import type { AuthActionState } from "@/types/auth";
import fetchAPI from "@/utils/fetchAPI";

export async function loginAction(prevState: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const payload = {
    login: formData.get("login"),
    password: formData.get("password"),
  };

  let redirectTo = "/";

  try {
    const data = await fetchAPI("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    const token = rec(rec(data)?.data)?.access_token;

    if (!token) {
      return { success: false, message: "Invalid response from server." };
    }

    await setAuthCookies(token);

    const redirectParam = formData.get("redirect");
    // `.startsWith` on a non-string (a File) threw inside this try before; kept.
    if (redirectParam && requireString(redirectParam).startsWith("/")) {
      redirectTo = requireString(redirectParam);
    }
  } catch (error) {
    return {
      success: false,
      message: apiStatus(error) === 429 ? RATE_LIMIT_MESSAGE : errMessage(error) || "Login failed. Please try again.",
      errors: rec(error)?.errors || null,
    };
  }

  redirect(redirectTo);
}
