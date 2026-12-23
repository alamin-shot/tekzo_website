import { AnimatePresence, motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import type { useEditProfile } from "@/Components/Dashboard/EditProfile/hooks/useEditProfile";

interface GenderOptionsProps {
  editProfile: ReturnType<typeof useEditProfile>;
}

export default function GenderOptions({ editProfile }: GenderOptionsProps) {
  const {
    activeTab, setActiveTab, dropdownPosition, setFormData, formData, setFieldErrors,
    fieldErrors,
  } = editProfile;

  return (
    <AnimatePresence>
      {activeTab === "gender" && (
        <>
          <div
            className="fixed inset-0 z-20"
            onClick={() => setActiveTab(null)}
          />
          <motion.div
            initial={{
              opacity: 0,
              y: dropdownPosition === "bottom" ? -10 : 10,
              scale: 0.95,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: dropdownPosition === "bottom" ? -10 : 10,
              scale: 0.95,
            }}
            className={`absolute left-0 w-full bg-white dark:bg-[#0f182c] border border-slate-200 dark:border-white/10 rounded-2xl shadow-xl p-2 z-30 ${
                        dropdownPosition === "bottom" ? "top-full mt-2" : "bottom-full mb-2"
                      }`}
          >
            {["male", "female", "other"].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setFormData({ ...formData, gender: option });
                  setFieldErrors({ ...Object.assign({}, fieldErrors), gender: null });
                  setActiveTab(null);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                            formData.gender === option
                              ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm"
                              : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5"
                          }`}
              >
                <span className="capitalize">{option}</span>
                {formData.gender === option && (
                  <FiCheckCircle size={14} className="text-dash-accent" />
                )}
              </button>
            ))}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
