import { useState, useCallback, useEffect } from "react";
import type { SocialProvider, ConnectedAccountRow } from "@/types/social";
import {
  enabledSocialProviders,
  SOCIAL_PROVIDERS,
  getSocialToken,
} from "@/lib/socialAuth";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { linkedProviders } from "@/Components/Dashboard/Profile/ConnectedAccounts/connectedAccounts.helpers";
import {
  apiErrorMessage,
  SOCIAL_LABELS,
  socialErrorMessage,
} from "@/lib/http/apiErrorMessage";
import { rec } from "@/lib/json";

export function useConnectedAccounts() {
  const [linked, setLinked] = useState<SocialProvider[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState<SocialProvider | null>(null);
  const [message, setMessage] = useState("");
  const enabled = enabledSocialProviders();

  const load = useCallback(async () => {
    try {
      const res = await clientFetchAPI("/customer/social-accounts", "GET");
      setLinked(linkedProviders(res));
    } catch (err) {
      setMessage(apiErrorMessage(err, "Couldn't load connected accounts."));
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    let active = true;
    clientFetchAPI("/customer/social-accounts", "GET")
      .then((res) => {
        if (active) setLinked(linkedProviders(res));
      })
      .catch((err: unknown) => {
        if (active) setMessage(apiErrorMessage(err, "Couldn't load connected accounts."));
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const rows: ConnectedAccountRow[] = SOCIAL_PROVIDERS.map((provider) => ({
    provider,
    label: SOCIAL_LABELS[provider],
    connected: linked.includes(provider),
    available: enabled.includes(provider),
  })).filter((row) => row.connected || row.available);

  const connect = async (provider: SocialProvider) => {
    setBusy(provider);
    setMessage("");
    try {
      const { token, name } = await getSocialToken(provider);
      await clientFetchAPI(`/customer/social-accounts/${provider}`, "POST", name ? { token, name } : { token });
      await load();
    } catch (err) {
      setMessage(rec(err)?.status !== undefined ? socialErrorMessage(err, provider) : err instanceof Error ? err.message : `${SOCIAL_LABELS[provider]} connection failed.`);
    } finally {
      setBusy(null);
    }
  };

  const disconnect = async (provider: SocialProvider) => {
    setBusy(provider);
    setMessage("");
    try {
      await clientFetchAPI(`/customer/social-accounts/${provider}`, "DELETE", {});
      await load();
    } catch (err) {
      setMessage(socialErrorMessage(err, provider));
    } finally {
      setBusy(null);
    }
  };

  return { loaded, rows, message, disconnect, busy, connect };
}
