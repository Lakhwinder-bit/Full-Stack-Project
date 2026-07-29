"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useEffect } from "react";

interface SuccessModalProps {
  open: boolean;
   onClose: () => void;
}

export default function SuccessModal({
  open,
  onClose,
}: SuccessModalProps) {
  useEffect(() => {
  if (!open) return;

  const timer = setTimeout(() => {
    onClose();
  }, 3000);

  return () => clearTimeout(timer);
}, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        >
          <motion.div
            initial={{
              scale: 0.8,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.8,
              opacity: 0,
            }}
            transition={{
              duration: 0.3,
            }}
            className="w-[360px] rounded-3xl bg-white p-8 text-center shadow-2xl"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 250,
              }}
              className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100"
            >
              <CheckCircle2
                size={60}
                className="text-green-600"
              />
            </motion.div>

            {/* Title */}
            <h2 className="mt-6 text-2xl font-bold">
              Order Placed!
            </h2>

            <p className="mt-2 text-gray-500">
              Thank you for your purchase.
            </p>

            {/* Loader */}
            <div className="mt-8 h-2 overflow-hidden rounded-full bg-gray-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 1.8,
                }}
                className="h-full rounded-full bg-green-500"
              />
            </div>

            <p className="mt-4 text-sm text-gray-400">
              Redirecting...
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}