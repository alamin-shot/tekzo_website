// Ends the session: our route tells the backend and clears both auth cookies.
export const logoutCustomer = (): Promise<Response> => fetch("/api/logout", { method: "POST" });
