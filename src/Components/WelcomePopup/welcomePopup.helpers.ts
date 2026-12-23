// The popup is optional: if the API is down or unreachable it simply stays off,
// so fetch it quietly instead of through fetchPublicAPI (which logs every failure).
export const fetchPopupQuietly = async (): Promise<unknown> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/popup-dialogs`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
};
