"use client";

import { useConnectedAccounts } from "@/Components/Dashboard/Profile/ConnectedAccounts/hooks/useConnectedAccounts";

export default function ConnectedAccounts() {
  const { loaded, rows, message, disconnect, busy, connect } = useConnectedAccounts();

  if (loaded && rows.length === 0 && !message) return null;

  return (
    <section className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs p-6 lg:p-8">
      <div className="mb-5 pb-3 border-b border-slate-100 dark:border-white/[0.06]">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Connected accounts</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">Sign in faster with an account you already use</p>
      </div>
      {message && <p className="mb-4 text-xs text-rose-500 font-medium">{message}</p>}
      {!loaded ? (
        <p className="text-xs text-slate-400">Loading…</p>
      ) : (
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.provider} className="flex items-center justify-between px-4 py-3 rounded-2xl border border-slate-200/70 dark:border-white/[0.06] bg-slate-50/70 dark:bg-white/[0.02]">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{row.label}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{row.connected ? "Connected" : "Not connected"}</p>
              </div>
              {row.connected ? (
                <button type="button" onClick={() => disconnect(row.provider)} disabled={busy !== null} className="text-[11px] font-bold uppercase tracking-wider text-rose-500 hover:text-rose-600 disabled:opacity-50 cursor-pointer">
                  {busy === row.provider ? "…" : "Disconnect"}
                </button>
              ) : (
                <button type="button" onClick={() => connect(row.provider)} disabled={busy !== null} className="text-[11px] font-bold uppercase tracking-wider text-dash-accent-strong hover:underline disabled:opacity-50 cursor-pointer">
                  {busy === row.provider ? "…" : "Connect"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
