import type { ProfileWorkflowProps } from "@/types/props/dashboard";
import { nodeOf } from "@/lib/render";
import { FiCheckCircle } from "react-icons/fi";
import { usePasswordWorkflow } from "@/Components/Dashboard/Profile/PasswordWorkflow/hooks/usePasswordWorkflow";

export function PasswordWorkflow({ user, step, setStep }: ProfileWorkflowProps) {
  const { form, handleChange, error, handleSubmit, loading } = usePasswordWorkflow({ user, setStep });

  return (
    <div className="space-y-4">
      {step === 1 ? (
        <div className="space-y-3">
          <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            Identity Verification
          </p>
          <input
            type="password"
            placeholder="Current Password"
            value={form.current_password}
            onChange={handleChange("current_password")}
            className="w-full bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#02a98e]/20 focus:border-[#02a98e] transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          <input
            type="password"
            placeholder="New Password"
            value={form.password}
            onChange={handleChange("password")}
            className="w-full bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#02a98e]/20 focus:border-[#02a98e] transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            value={form.password_confirmation}
            onChange={handleChange("password_confirmation")}
            className="w-full bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#02a98e]/20 focus:border-[#02a98e] transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          {nodeOf(error && (
            <p className="text-xs text-rose-500 font-medium">{nodeOf(error)}</p>
          ))}
          <button
            onClick={handleSubmit}
            disabled={
              loading ||
              !form.current_password ||
              !form.password ||
              !form.password_confirmation
            }
            className="dash-btn dash-btn-primary w-full py-3 text-xs"
          >
            {loading ? "Updating…" : "Update Password"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center py-4 text-center animate-in zoom-in">
          <FiCheckCircle size={36} className="text-emerald-500 mb-2" />
          <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Security Credentials Updated!
          </p>
        </div>
      )}
    </div>
  );
}
