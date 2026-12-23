import clientFetchAPI from "@/services/http/clientFetchAPI";

// Customer profile, password, and email / phone verification.
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const getProfile = (): Promise<unknown> => clientFetchAPI("/customer/profile", "GET");
export const updateProfile = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/profile", "POST", body);
export const changePassword = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/change-password", "POST", body);
export const requestEmailVerification = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/email-verify-request", "POST", body);
export const verifyEmail = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/email-verify", "POST", body);
export const requestPhoneVerification = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/phone-verify-request", "POST", body);
export const verifyPhone = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/phone-verify", "POST", body);
