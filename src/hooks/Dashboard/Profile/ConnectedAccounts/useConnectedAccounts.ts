import { useState, useCallback, useEffect } from "react";
import type { SocialProvider, ConnectedAccountRow } from "@/types/social";
import {
  enabledSocialProviders,
  SOCIAL_PROVIDERS,
  getSocialToken,
} from "@/lib/socialAuth";
import { getSocialAccounts, linkSocialAccount, unlinkSocialAccount } from "@/services/customer/socialAccount.service";
import { linkedProviders } from "@/helpers/Dashboard/Profile/ConnectedAccounts/connectedAccounts.helpers";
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
      const res = await getSocialAccounts();
      setLinked(linkedProviders(res));
    } catch (err) {
      setMessage(apiErrorMessage(err, "Couldn't load connected accounts."));
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getSocialAccounts()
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
      await linkSocialAccount(provider, name ? { token, name } : { token });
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
      await unlinkSocialAccount(provider);
      await load();
    } catch (err) {
      setMessage(socialErrorMessage(err, provider));
    } finally {
      setBusy(null);
    }
  };

  return { loaded, rows, message, disconnect, busy, connect };
}
