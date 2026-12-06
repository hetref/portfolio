"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

const ComputersCanvas = dynamic(() => import("./Computers"), {
  ssr: false,
  loading: () => null,
});

export default function ScrollComputerStage() {
  const stageRef = useRef(null);
  const motionRef = useRef({
    heroToAbout: 0,
    aboutZoom: 0,
  });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const stageEl = stageRef.current;
    if (!stageEl) return;

    const updateVisibility = () => {
      const p2 = motionRef.current.aboutZoom;

      // Keep full opacity in Hero and behind "ABOUT ME", then fade cleanly to 0 before paragraphs reveal
      const fadeStart = 0.16;
      const fadeEnd = 0.48;
      let opacity = 1;

      if (p2 >= fadeEnd) {
        opacity = 0;
      } else if (p2 > fadeStart) {
        const t = (p2 - fadeStart) / (fadeEnd - fadeStart);
        opacity = 1 - t * t;
      }

      stageEl.style.opacity = String(opacity);
      stageEl.style.visibility = opacity <= 0.005 ? "hidden" : "visible";
    };

    const ctx = gsap.context(() => {
      const headerEl = document.querySelector("#header");
      const aboutContainerEl = document.querySelector("#aboutme .maskcontainer");

      if (headerEl) {
        ScrollTrigger.create({
          trigger: headerEl,
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            motionRef.current.heroToAbout = self.progress;
            updateVisibility();
          },
        });
      }

      if (aboutContainerEl) {
        ScrollTrigger.create({
          trigger: aboutContainerEl,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            motionRef.current.aboutZoom = self.progress;
            updateVisibility();
          },
        });
      }
    });

    updateVisibility();
    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-[100svh] z-10 pointer-events-none"
    >
      <ComputersCanvas motionRef={motionRef} />
    </div>
  );
}
