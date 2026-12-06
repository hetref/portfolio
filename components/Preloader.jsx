"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const MAX_WAIT_MS = 1200;
const FONT_TIMEOUT_MS = 850;

const Preloader = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [progress, setProgress] = useState(8);
  const [isReady, setIsReady] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    if (!isHome) {
      try {
        document.documentElement.style.overflow = "";
      } catch {}
      setProgress(100);
      setIsReady(true);
      setIsRemoved(true);
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let fadeTimer;
    let removeTimer;
    let targetProgress = 18;
    let currentProgress = 8;

    try {
      document.documentElement.style.overflow = "hidden";
    } catch {}

    const tick = () => {
      if (cancelled) return;
      currentProgress += (targetProgress - currentProgress) * 0.18;
      if (targetProgress === 100 && currentProgress > 99.4) {
        currentProgress = 100;
      }
      setProgress(currentProgress);

      if (currentProgress < 100 || targetProgress < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        fadeTimer = setTimeout(() => {
          if (cancelled) return;
          setIsReady(true);
          try {
            document.documentElement.style.overflow = "";
          } catch {}
          removeTimer = setTimeout(() => {
            if (!cancelled) setIsRemoved(true);
          }, 360);
        }, 90);
      }
    };

    rafId = requestAnimationFrame(tick);

    const complete = () => {
      targetProgress = 100;
    };

    const waitForDom = new Promise((resolve) => {
      if (
        document.readyState === "interactive" ||
        document.readyState === "complete"
      ) {
        targetProgress = Math.max(targetProgress, 48);
        resolve();
      } else {
        window.addEventListener(
          "DOMContentLoaded",
          () => {
            targetProgress = Math.max(targetProgress, 48);
            resolve();
          },
          { once: true }
        );
      }
    });

    const waitForFonts = document.fonts?.ready
      ? Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT_MS)),
        ]).then(() => {
          targetProgress = Math.max(targetProgress, 82);
        })
      : Promise.resolve().then(() => {
          targetProgress = Math.max(targetProgress, 82);
        });

    const waitForFrames = new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });

    const hardCapTimer = setTimeout(complete, MAX_WAIT_MS);

    Promise.all([waitForDom, waitForFonts, waitForFrames]).then(complete);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(hardCapTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (removeTimer) clearTimeout(removeTimer);
      try {
        document.documentElement.style.overflow = "";
      } catch {}
    };
  }, [isHome]);

  if (!isHome || isRemoved) return null;

  const clipRight = Math.max(0, 100 - progress);

  return (
    <div
      aria-hidden={isReady ? "true" : "false"}
      className="fixed inset-0 w-screen h-[100svh] bg-[#151515] flex items-center justify-center z-[9999] px-6 select-none transition-opacity duration-300 ease-out"
      style={{
        opacity: isReady ? 0 : 1,
        pointerEvents: isReady ? "none" : "auto",
      }}
    >
      <div className="relative inline-block">
        {/* Low-opacity base wordmark */}
        <span className="block text-2xl sm:text-4xl md:text-5xl tracking-[0.18em] uppercase text-white/15 whitespace-nowrap">
          Aryan Shinde
        </span>

        {/* Crisp left-to-right filled wordmark */}
        <span
          aria-hidden="true"
          className="block absolute inset-0 text-2xl sm:text-4xl md:text-5xl tracking-[0.18em] uppercase text-white whitespace-nowrap"
          style={{
            clipPath: `inset(0 ${clipRight}% 0 0)`,
            WebkitClipPath: `inset(0 ${clipRight}% 0 0)`,
          }}
        >
          Aryan Shinde
        </span>
      </div>
    </div>
  );
};

export default Preloader;


