"use client";

import { useState } from "react";
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

interface SlidePlaceOrderProps {
  onComplete?: () => void;
}

export default function SlidePlaceOrder({
  onComplete,
}: SlidePlaceOrderProps) {
  const [completed, setCompleted] = useState(false);

  const x = useMotionValue(0);

  const fillWidth = useTransform(x, [0, 280], ["60px", "100%"]);

  const textOpacity = useTransform(x, [0, 170], [1, 0]);

  const scale = useTransform(x, [0, 280], [1, 1.08]);

  const handleDragEnd = () => {
    if (x.get() > 240) {
      animate(x, 280, {
        duration: 0.2,
      });

      setCompleted(true);

      setTimeout(() => {
        onComplete?.();
      }, 800);
    } else {
      animate(x, 0, {
        type: "spring",
        stiffness: 300,
        damping: 30,
      });
    }
  };

  return (
    <div className="relative h-16 w-full overflow-hidden rounded-full bg-neutral-200">
      {/* Fill */}
      <motion.div
        style={{ width: fillWidth }}
        className="absolute inset-y-0 left-0 rounded-full bg-black"
      />

      {/* Text */}
      {!completed && (
        <motion.div
          style={{ opacity: textOpacity }}
          className="absolute inset-0 flex items-center justify-center font-semibold tracking-wide text-neutral-600"
        >
          Slide to Place Order →
        </motion.div>
      )}

      {/* Success */}
      {completed && (
        <div className="absolute inset-0 flex items-center justify-center font-semibold text-white">
          <Check className="mr-2" size={22} />
          Order Confirmed
        </div>
      )}

      {/* Slider */}
      <motion.div
        drag="x"
        dragElastic={0}
        dragConstraints={{ left: 0, right: 280 }}
        style={{ x, scale }}
        whileDrag={{ cursor: "grabbing" }}
        onDragEnd={handleDragEnd}
        className="absolute left-1 top-1 flex h-14 w-14 cursor-grab items-center justify-center rounded-full bg-white shadow-xl"
      >
        <ArrowRight size={22} />
      </motion.div>
    </div>
  );
}