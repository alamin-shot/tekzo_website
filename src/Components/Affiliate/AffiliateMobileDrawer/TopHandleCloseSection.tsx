import { motion } from "framer-motion";
import { ThemeToggleIcon } from "@/Components/Affiliate/AffiliateTopNavbar";
import { X } from "lucide-react";
import type { useAffiliateMobileDrawer } from "@/Components/Affiliate/AffiliateMobileDrawer/hooks/useAffiliateMobileDrawer";

type TopHandleCloseSectionProps = Pick<
  ReturnType<typeof useAffiliateMobileDrawer>,
  | "isLight" | "profile" | "toggleTheme" | "theme"
> & {
  onClose: () => void;
};

export default function TopHandleCloseSection({ isLight, profile, toggleTheme, theme, onClose }: TopHandleCloseSectionProps) {
  return (
    <div className={`flex items-center justify-between p-4 border-b ${
          isLight ? "border-slate-100 bg-slate-50/70" : "border-dash-border bg-dash-surface"
        }`}>
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-xs">
          {profile?.name
            ? profile.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
            : "AP"}
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className={`text-xs font-bold truncate max-w-[160px] ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}>
              {profile?.name}
            </span>
            <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-full border ${
                  isLight
                    ? "bg-sky-50 text-sky-700 border-sky-200"
                    : "bg-sky-500/10 text-sky-400 border-sky-500/20"
                }`}>
              {profile?.tier}
            </span>
          </div>
          <span className={`text-[10px] block ${
                isLight ? "text-slate-500" : "text-dash-text-muted"
              }`}>
            ID: {profile?.id}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Theme Switcher Button */}
        <motion.button
          type="button"
          onClick={(e) => toggleTheme(e)}
          whileTap={{ scale: 0.88 }}
          className={`w-9 h-9 rounded-xl border flex items-center justify-center cursor-pointer overflow-hidden ${
                isLight
                  ? "bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
                  : "bg-dash-surface border-dash-border text-slate-300 hover:text-white"
              }`}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          <ThemeToggleIcon isLight={isLight} className="w-4 h-4" />
        </motion.button>
        {/* Close Drawer Button */}
        <button
          type="button"
          onClick={onClose}
          className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isLight
                  ? "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                  : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
              }`}
          aria-label="Close menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
