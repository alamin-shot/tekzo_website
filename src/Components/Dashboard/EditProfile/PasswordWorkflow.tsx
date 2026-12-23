import type { PasswordWorkflowProps } from "@/types/props/dashboard";
import { nodeOf } from "@/lib/render";
import { FiCheckCircle } from "react-icons/fi";
import { usePasswordWorkflow } from "@/Components/Dashboard/EditProfile/PasswordWorkflow/hooks/usePasswordWorkflow";

// ✅ PasswordWorkflow
export function PasswordWorkflow({ step, setStep }: PasswordWorkflowProps) {
  const {
    error, currentPassword, setCurrentPassword, newPassword, setNewPassword,
    confirmPassword, setConfirmPassword, handleUpdatePassword, loading,
  } = usePasswordWorkflow({ setStep });

  return (
    <div className="space-y-4" onClick={(e) => e.stopPropagation()}>
      {nodeOf(error && (
        <p className="text-xs text-rose-500 font-medium bg-rose-50 dark:bg-rose-500/10 px-3 py-2 rounded-lg border border-rose-200 dark:border-rose-500/20">
          {nodeOf(error)}
        </p>
      ))}
      {step === 1 ? (
        <div className="space-y-3">
          <input
            type="password"
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#02a98e]/20 focus:border-[#02a98e] transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#02a98e]/20 focus:border-[#02a98e] transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#02a98e]/20 focus:border-[#02a98e] transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          <button
            onClick={handleUpdatePassword}
            disabled={loading}
            className="dash-btn dash-btn-primary w-full py-3 text-xs"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center py-4 text-center animate-in zoom-in">
          <FiCheckCircle size={36} className="text-emerald-500 mb-2" />
          <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Password Secured!
          </p>
        </div>
      )}
    </div>
  );
}
