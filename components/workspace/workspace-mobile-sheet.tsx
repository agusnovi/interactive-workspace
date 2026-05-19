'use client';

import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { WorkspaceSidebar } from './workspace-sidebar';

interface WorkspaceMobileSheetProps {
  open: boolean;
  onClose: () => void;
}

export function WorkspaceMobileSheet({
  open,
  onClose,
}: WorkspaceMobileSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="
            fixed
            inset-0
            z-[100]
            bg-black/70
            backdrop-blur-sm
            lg:hidden
          "
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 24,
            }}
            className="
              absolute
              bottom-0
              flex
              h-[84vh]
              w-full
              flex-col
              rounded-t-[36px]
              border
              border-white/10
              bg-[#081120]
              p-4
            "
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Customize Workspace</h2>
                <p className="text-sm text-white/50">
                  Choose desk, chair and accessories
                </p>
              </div>

              <button
                onClick={onClose}
                className="
                  rounded-full
                  bg-white/10
                  p-3
                  text-white/80
                  transition
                  hover:bg-white/20
                "
              >
                <X size={18} />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-hidden">
              <WorkspaceSidebar variant="mobile" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
