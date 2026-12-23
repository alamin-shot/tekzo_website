import type { SocialProvider } from "@/types/social";
import { rec, isList, fieldsOf } from "@/lib/json";
import { isSocialProvider } from "@/lib/socialAuth";

// "Connected accounts" on My Profile (UPD-003):
// GET    /customer/social-accounts            → which providers are linked
// POST   /customer/social-accounts/{provider} → link (provider token), 409 when taken
// DELETE /customer/social-accounts/{provider} → unlink
export const linkedProviders = (res: unknown): SocialProvider[] => {
  const data = rec(res)?.data ?? res;
  const list = isList(data) ? data : rec(data)?.accounts ?? rec(data)?.social_accounts ?? [];
  if (!isList(list)) return [];
  return list.map((entry) => (typeof entry === "string" ? entry : fieldsOf(entry).provider)).filter(isSocialProvider);
};
