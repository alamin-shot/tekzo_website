import clientFetchAPI from "@/services/http/clientFetchAPI";

// Linked Google / Facebook / Apple accounts.
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const getSocialAccounts = (): Promise<unknown> => clientFetchAPI("/customer/social-accounts", "GET");
export const linkSocialAccount = (provider: string | number, body: unknown): Promise<unknown> => clientFetchAPI(`/customer/social-accounts/${provider}`, "POST", body);
export const unlinkSocialAccount = (provider: string | number): Promise<unknown> => clientFetchAPI(`/customer/social-accounts/${provider}`, "DELETE", {});
