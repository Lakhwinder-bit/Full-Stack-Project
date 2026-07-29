"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useAnimation,
} from "framer-motion";
import { ChevronRight, Check } from "lucide-react";
import Link from "next/link";

interface SlideToCheckoutProps {
  onCheckout: () => void;
  disabled?: boolean;
  label?: string;
}

export default function SlideToCheckout({
  onCheckout,
  disabled = false,
  label = "Slide to Checkout",
}: SlideToCheckoutProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [completed, setCompleted] = useState(false);
  const [maxDrag, setMaxDrag] = useState(0);

  const knobSize = 64;
  const padding = 4;

  const x = useMotionValue(0);
  const controls = useAnimation();

  // Derived visual values driven by drag position
  const fillWidth = useTransform(x, (v) => v + knobSize);
  const labelOpacity = useTransform(x, [0, maxDrag * 0.6], [1, 0]);
  const knobScale = useTransform(x, [0, 20], [1, 1.06], { clamp: true });
  const trackGlow = useTransform(
    x,
    [0, maxDrag],
    [
      "0 0 0px rgba(34,197,94,0)",
      "0 0 24px rgba(34,197,94,0.55)",
    ]
  );

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        setMaxDrag(trackRef.current.offsetWidth - knobSize - padding * 2);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const handleDragEnd = useCallback(() => {
    if (completed) return;
    const current = x.get();

    if (current > maxDrag * 0.82) {
      // Success: snap to end with a little overshoot, then settle
      animate(x, maxDrag, {
        type: "spring",
        stiffness: 500,
        damping: 30,
        onComplete: () => {
          setCompleted(true);
          onCheckout();
          controls.start({
            scale: [1, 1.08, 1],
            transition: { duration: 0.4, ease: "easeOut" },
          });
        },
      });
    } else {
      // Snap back with bouncy spring
      animate(x, 0, {
        type: "spring",
        stiffness: 400,
        damping: 26,
      });
    }
  }, [completed, maxDrag, onCheckout, x, controls]);

  return (
    <motion.div
      ref={trackRef}
      animate={controls}
      style={{ boxShadow: trackGlow }}
      className={`relative h-16 w-full select-none overflow-hidden rounded-full p-2 transition-colors duration-500 ${
        completed ? "bg-green-600" : "bg-[#3a3a3a]"
      } ${disabled ? "pointer-events-none opacity-50" : ""}`}
    >
      {/* Shimmer sweep — subtle diagonal glare, loops while idle */}
      {!completed && (
        <motion.div
          className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          initial={{ left: "-20%" }}
          animate={{ left: "120%" }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            repeatDelay: 1,
            ease: "easeInOut",
          }}
        />
      )}

      {/* Progress fill trail */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-white/5 to-white/20"
        style={{ width: fillWidth }}
      />

      {/* Label */}
      <motion.div
        style={{ opacity: completed ? 0 : labelOpacity }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center gap-5 text-base font-semibold tracking-wide text-white"
      >
        {label}
        <motion.span
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
        >
            <div className="flex items-center ">
          <ChevronRight size={18} />
          <ChevronRight size={18} />
          <ChevronRight size={18} />
          </div>
        </motion.span>
      </motion.div>

      {/* Success text */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={completed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 text-base font-semibold text-white"
      >
        Order Placed
      </motion.div>

      {/* Draggable knob */}
      <motion.div
        drag={completed ? false : "x"}
        dragConstraints={{ left: 0, right: maxDrag }}
        dragElastic={0.04}
        dragMomentum={false}
        onDragEnd={handleDragEnd}
        style={{ x, scale: knobScale, touchAction: "none" }}
        whileTap={{ scale: 1.1 }}
        className="absolute left-1 top-1 z-10 flex h-14 w-14 cursor-grab items-center justify-center rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.35)] active:cursor-grabbing"
      >
        <motion.div
          animate={
            completed
              ? { rotate: 0, scale: 1 }
              : { rotate: [0, 0], scale: 1 }
          }
        >
          {completed ? (
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 20 }}
            >
              <Check size={22} className="text-green-600" strokeWidth={3} />
            
            </motion.div>
          ) : (
            <ChevronRight size={22} className="text-[#3a3a3a]" />
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}