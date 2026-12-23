"use server";

import { redirect } from "next/navigation";
import { setAuthCookies } from "@/Components/Login/actions/authCookies";
import { errMessage, rec } from "@/lib/json";
import { RATE_LIMIT_MESSAGE, apiStatus } from "@/lib/http/apiErrorMessage";
import type { AuthActionState } from "@/types/auth";
import fetchAPI from "@/utils/fetchAPI";

export async function registerAction(prevState: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (password !== confirmPassword) {
    return { success: false, message: "Passwords do not match!", errors: null };
  }

  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    password,
    password_confirmation: confirmPassword,
  };

  try {
    const data = await fetchAPI("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    const token = rec(rec(data)?.data)?.access_token;

    if (!token) {
      return { success: false, message: "Invalid response from server." };
    }

    await setAuthCookies(token);
  } catch (error) {
    return {
      success: false,
      message: apiStatus(error) === 429 ? RATE_LIMIT_MESSAGE : errMessage(error) || "Registration failed. Please try again.",
      errors: rec(error)?.errors || null,
    };
  }

  redirect("/");
}
