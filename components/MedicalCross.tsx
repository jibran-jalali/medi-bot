"use client";

import { motion } from "framer-motion";

interface MedicalCrossProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

export function MedicalCross({ size = 42, animated = false, className = "" }: MedicalCrossProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      animate={animated ? { rotate: [0, 2, -2, 0], scale: [1, 1.05, 1] } : undefined}
      transition={animated ? { duration: 3, repeat: Infinity, ease: "easeInOut" } : undefined}
      aria-hidden="true"
    >
      <rect x="10" y="10" width="44" height="44" rx="10" fill="white" />
      <path
        d="M32 16V48M16 32H48"
        stroke="#1D6AE5"
        strokeWidth="6"
        strokeLinecap="round"
        className={animated ? "cross-draw" : ""}
      />
    </motion.svg>
  );
}
