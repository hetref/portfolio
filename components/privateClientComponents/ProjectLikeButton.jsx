"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

const STORAGE_KEY = "portfolio_liked_projects";

// Radial mini-heart burst coordinates tightly anchored to the button
const HEART_SPARKLES = [
  { id: 1, x: -18, y: -20, scale: 0.72, rotate: -22, delay: 0 },
  { id: 2, x: 0, y: -24, scale: 0.85, rotate: 4, delay: 0.03 },
  { id: 3, x: 18, y: -19, scale: 0.7, rotate: 24, delay: 0.05 },
  { id: 4, x: -24, y: -4, scale: 0.62, rotate: -30, delay: 0.04 },
  { id: 5, x: 24, y: -3, scale: 0.65, rotate: 28, delay: 0.02 },
  { id: 6, x: -14, y: 18, scale: 0.58, rotate: -15, delay: 0.06 },
  { id: 7, x: 15, y: 17, scale: 0.6, rotate: 18, delay: 0.05 },
];

const ProjectLikeButton = ({ projectName }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed[projectName]) {
          setIsLiked(true);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, [projectName]);

  const handleToggle = (e) => {
    e.stopPropagation();
    const nextLiked = !isLiked;
    setIsLiked(nextLiked);

    if (nextLiked) {
      setBurstKey((prev) => prev + 1);
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};
      const updated = { ...parsed, [projectName]: nextLiked };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      aria-pressed={isLiked}
      aria-label={isLiked ? `Unlike ${projectName}` : `Like ${projectName}`}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 450, damping: 25 }}
      style={{ fontFamily: "var(--font-roboto), sans-serif" }}
      className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium select-none cursor-pointer transition-colors duration-200 border shadow-sm overflow-visible ${
        isLiked
          ? "bg-[#1b1416] border-rose-500/45 text-white"
          : "bg-[#161618] border-white/10 text-white/90 hover:bg-[#202024] hover:border-white/20"
      }`}
    >
      {/* Heart Icon + Localized Sparkle Burst */}
      <span className="relative inline-flex items-center justify-center w-4 h-4">
        <AnimatePresence>
          {burstKey > 0 && isLiked && (
            <motion.span
              key={`ring-${burstKey}`}
              initial={{ scale: 0.5, opacity: 0.7 }}
              animate={{ scale: 2.1, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 rounded-full border border-rose-400/70"
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {burstKey > 0 &&
            isLiked &&
            HEART_SPARKLES.map((sparkle) => (
              <motion.span
                key={`${burstKey}-${sparkle.id}`}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                animate={{
                  x: sparkle.x,
                  y: sparkle.y,
                  scale: [0, sparkle.scale, 0],
                  opacity: [1, 1, 0],
                  rotate: sparkle.rotate,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.55,
                  delay: sparkle.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pointer-events-none absolute text-rose-400"
              >
                <Heart className="w-2.5 h-2.5 fill-rose-400 stroke-rose-300" />
              </motion.span>
            ))}
        </AnimatePresence>

        <motion.span
          animate={
            isLiked
              ? { scale: [1, 1.38, 0.9, 1.08, 1] }
              : { scale: 1 }
          }
          transition={{ duration: 0.38, ease: "easeOut" }}
          className="relative z-10 inline-flex items-center justify-center"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${
              isLiked
                ? "text-rose-500 fill-rose-500 drop-shadow-[0_0_6px_rgba(244,63,94,0.45)]"
                : "text-neutral-500 fill-neutral-500"
            }`}
          />
        </motion.span>
      </span>

      <span
        style={{ fontFamily: "var(--font-roboto), sans-serif" }}
        className="leading-none tracking-normal"
      >
        {isLiked ? "Liked" : "Like"}
      </span>
    </motion.button>
  );
};

export default ProjectLikeButton;
