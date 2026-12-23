import { useEffect } from "react";

export function useLogError(error: unknown): void {
  useEffect(() => {
    // Server Component errors arrive with a generic message plus a digest
    // that matches the server log entry; client errors may not be Errors.
    console.error(error);
  }, [error]);
}
