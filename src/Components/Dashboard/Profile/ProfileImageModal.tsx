import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiEdit3 } from "react-icons/fi";
import { AvatarDisplay } from "@/Components/Dashboard/Profile/AvatarDisplay";
import { nodeOf } from "@/lib/render";
import { rec } from "@/lib/json";
import Link from "next/link";
import type { useProfileView } from "@/Components/Dashboard/Profile/hooks/useProfileView";

interface ProfileImageModalProps {
  profileView: ReturnType<typeof useProfileView>;
}

export default function ProfileImageModal({ profileView }: ProfileImageModalProps) {
  const {
    isModalOpen, setIsModalOpen, sharedAvatarProps, user, fileInputRef,
  } = profileView;

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white dark:bg-[#0f182c] border border-slate-200/80 dark:border-white/10 rounded-3xl p-8 max-w-sm w-full text-center relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-full hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <FiX size={20} />
            </button>
            <div className="mx-auto mb-5 flex justify-center">
              <AvatarDisplay
                sizeClass="w-44 h-44 rounded-2xl ring-4 ring-[#02a98e]/20"
                iconSize={60}
                {...sharedAvatarProps}
              />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {nodeOf(rec(user)?.name)}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              {nodeOf(rec(user)?.email)}
            </p>
            <Link
              href="/dashboard/edit-profile"
              className="dash-btn dash-btn-primary w-full py-3 text-xs flex items-center justify-center gap-2"
            >
              <FiEdit3 size={14} />
              Edit Profile
            </Link>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
