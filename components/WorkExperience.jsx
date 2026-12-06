"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { experience } from "@/constants";
import { useResponsiveJSX } from "@/hooks/useResponsiveJSX";

gsap.registerPlugin(ScrollTrigger);

// Floating custom "DRAG" cursor for the Work Experience horizontal timeline
const DragCursor = ({ visible, isDragging, cursorX, cursorY }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          key="workexp-drag-cursor"
          style={{
            x: cursorX,
            y: cursorY,
            marginLeft: -36,
            marginTop: -36,
          }}
          initial={{ scale: 0.35, opacity: 0 }}
          animate={{ scale: isDragging ? 0.86 : 1, opacity: 1 }}
          exit={{ scale: 0.35, opacity: 0 }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          className="pointer-events-none fixed top-0 left-0 z-[9999]"
        >
          <div
            className={`w-[72px] h-[72px] rounded-full flex flex-col items-center justify-center gap-0.5 border-2 shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-colors duration-200 ${
              isDragging
                ? "bg-black border-white text-white"
                : "bg-[#121214]/95 border-white/90 text-white backdrop-blur-md"
            }`}
          >
            <MoveHorizontal className="w-4 h-4 text-white/85" />
            <span
              style={{ fontFamily: "var(--font-roboto), sans-serif" }}
              className="text-[10px] font-bold tracking-[0.2em] uppercase leading-none"
            >
              Drag
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

const getCategoryBadgeStyle = (category) => {
  switch (category) {
    case "Work":
      return "bg-emerald-400/15 text-emerald-300 border-emerald-400/25";
    case "Internship":
      return "bg-sky-400/15 text-sky-300 border-sky-400/25";
    case "Achievement":
      return "bg-amber-400/15 text-amber-300 border-amber-400/25";
    case "Volunteering":
      return "bg-violet-400/15 text-violet-300 border-violet-400/25";
    default:
      return "bg-white/10 text-neutral-200 border-white/15";
  }
};

const WorkExperience = () => {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const dragAreaRef = useRef(null);
  const cardsRef = useRef(null);
  const lineRef = useRef(null);
  const progressRailRef = useRef(null);
  const counterRef = useRef(null);
  const stRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHoveringTrack, setIsHoveringTrack] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const breakpoint = useResponsiveJSX([640]);
  const isMobile = breakpoint === 0;

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const cursorX = useSpring(rawX, { stiffness: 750, damping: 42, mass: 0.3 });
  const cursorY = useSpring(rawY, { stiffness: 750, damping: 42, mass: 0.3 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsFinePointer(mq.matches);
    const onChange = (e) => {
      setIsFinePointer(e.matches);
      if (!e.matches) setIsHoveringTrack(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !triggerRef.current || !cardsRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".timeline_card", cardsRef.current);
      let lastIndex = -1;

      const updateMeasurements = () => {
        const marginLeft = sectionRef.current
          ? parseFloat(getComputedStyle(sectionRef.current).marginLeft) || 0
          : 0;
        const firstCard = cardsRef.current?.firstElementChild;
        const lastCard = cardsRef.current?.lastElementChild;
        const firstCardWidth = firstCard?.offsetWidth || (isMobile ? 340 : 460);
        const lastCardWidth = lastCard?.offsetWidth || (isMobile ? 340 : 460);
        const firstCardOffset = firstCard?.offsetLeft || 0;
        const lastCardOffset = lastCard?.offsetLeft || 0;
        const viewportWidth = triggerRef.current?.offsetWidth || window.innerWidth;

        const startX = Math.max(
          0,
          firstCardOffset + firstCardWidth / 2 + marginLeft - viewportWidth / 2
        );
        const endX = Math.max(
          startX + 1,
          lastCardOffset + lastCardWidth / 2 + marginLeft - viewportWidth / 2
        );

        if (lineRef.current) {
          const firstCenter = firstCardOffset + firstCardWidth / 2;
          const lastCenter = lastCardOffset + lastCardWidth / 2;
          lineRef.current.style.left = `${firstCenter}px`;
          lineRef.current.style.width = `${Math.max(lastCenter - firstCenter, 0)}px`;
        }

        return { startX, endX };
      };

      const updateActiveState = (scrollProgress = 0) => {
        if (progressRailRef.current) {
          progressRailRef.current.style.transform = `scaleX(${Math.max(0.04, scrollProgress)})`;
        }

        if (!counterRef.current || cards.length === 0) return;
        const viewportCenter = window.innerWidth / 2;
        let closestIndex = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        cards.forEach((card, index) => {
          const rect = card.getBoundingClientRect();
          const center = rect.left + rect.width / 2;
          const distance = Math.abs(center - viewportCenter);

          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });

        if (closestIndex !== lastIndex) {
          lastIndex = closestIndex;
          const current = String(closestIndex + 1).padStart(2, "0");
          const total = String(cards.length).padStart(2, "0");
          counterRef.current.textContent = `${current} / ${total}`;

          cards.forEach((card, idx) => {
            const node = card.querySelector(".timeline_node");
            if (idx === closestIndex) {
              card.classList.add("ring-1", "ring-black/20");
              if (node) node.classList.add("bg-black", "scale-125");
            } else {
              card.classList.remove("ring-1", "ring-black/20");
              if (node) node.classList.remove("bg-black", "scale-125");
            }
          });
        }
      };

      const initialMeasurements = updateMeasurements();
      gsap.set(sectionRef.current, { x: -initialMeasurements.startX });

      const horizontalTween = gsap.fromTo(
        sectionRef.current,
        { x: () => -updateMeasurements().startX },
        {
          x: () => -updateMeasurements().endX,
          ease: "none",
          scrollTrigger: {
            trigger: triggerRef.current,
            start: "top top",
            end: () => `+=${updateMeasurements().endX - updateMeasurements().startX}`,
            scrub: 0.25,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateActiveState(self.progress),
            onLeave: () => setIsHoveringTrack(false),
            onLeaveBack: () => setIsHoveringTrack(false),
            onRefresh: () => {
              const { startX } = updateMeasurements();
              gsap.set(sectionRef.current, { x: -startX });
              updateActiveState(0);
            },
          },
        }
      );

      stRef.current = horizontalTween.scrollTrigger;

      // Subtle depth emphasis as each card passes the viewport center
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { scale: 0.94, opacity: 0.72, transformOrigin: "center center" },
          {
            scale: 1,
            opacity: 1,
            ease: "power1.inOut",
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left 85%",
              end: "center center",
              scrub: true,
            },
          }
        );
      });

      if (counterRef.current && cards.length > 0) {
        const total = String(cards.length).padStart(2, "0");
        counterRef.current.textContent = `01 / ${total}`;
      }
      updateActiveState(0);
      ScrollTrigger.refresh();
    }, triggerRef);

    return () => {
      stRef.current = null;
      ctx.revert();
    };
  }, [isMobile]);

  // Smooth mouse drag + mobile horizontal touch swipe synced to ScrollTrigger
  useEffect(() => {
    const dragEl = dragAreaRef.current;
    if (!dragEl) return;

    let mouseActive = false;
    let touchIntent = "undecided"; // 'undecided' | 'horizontal' | 'vertical'
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocityPxPerMs = 0; // horizontal px/ms
    let virtualScrollY = 0;
    let inertiaRaf = 0;

    const stopInertia = () => {
      if (inertiaRaf) {
        cancelAnimationFrame(inertiaRaf);
        inertiaRaf = 0;
      }
    };

    const applyClampedScroll = (nextY) => {
      const st = stRef.current;
      if (!st) return;
      const clampedY = Math.min(st.end, Math.max(st.start, nextY));
      virtualScrollY = clampedY;

      if (window.__lenis) {
        window.__lenis.scrollTo(clampedY, { immediate: true, force: true });
      } else {
        window.scrollTo(0, clampedY);
      }
      ScrollTrigger.update();
    };

    const startInertia = () => {
      stopInertia();
      const st = stRef.current;
      if (!st || Math.abs(velocityPxPerMs) < 0.05) return;

      let v = velocityPxPerMs;
      let prevTime = performance.now();

      const step = (now) => {
        const dt = Math.min(now - prevTime, 32);
        prevTime = now;

        // Dragging left (v < 0) advances scrollY forward
        const nextY = virtualScrollY - v * dt * 1.15;
        if (nextY <= st.start || nextY >= st.end) {
          applyClampedScroll(nextY);
          stopInertia();
          return;
        }

        applyClampedScroll(nextY);
        v *= Math.exp(-0.0045 * dt);

        if (Math.abs(v) > 0.025) {
          inertiaRaf = requestAnimationFrame(step);
        } else {
          stopInertia();
        }
      };

      inertiaRaf = requestAnimationFrame(step);
    };

    const beginDrag = (clientX) => {
      const st = stRef.current;
      if (!st) return false;
      stopInertia();
      lastX = clientX;
      lastTime = performance.now();
      velocityPxPerMs = 0;
      virtualScrollY = Math.min(st.end, Math.max(st.start, window.scrollY));
      return true;
    };

    const moveDrag = (clientX) => {
      const now = performance.now();
      const dt = Math.max(now - lastTime, 1);
      const dx = clientX - lastX;
      const instV = dx / dt;
      velocityPxPerMs = velocityPxPerMs * 0.45 + instV * 0.55;

      // 1:1 horizontal drag-to-scroll mapping (dragging left moves cards left -> scrollY increases)
      applyClampedScroll(virtualScrollY - dx * 1.15);

      lastX = clientX;
      lastTime = now;
    };

    // Desktop Mouse Drag
    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      if (!beginDrag(e.clientX)) return;
      mouseActive = true;
      setIsDragging(true);
    };

    const onMouseMove = (e) => {
      if (!mouseActive) return;
      e.preventDefault();
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      moveDrag(e.clientX);
    };

    const onMouseUp = () => {
      if (!mouseActive) return;
      mouseActive = false;
      setIsDragging(false);
      startInertia();
    };

    // Mobile Touch Swipe with horizontal/vertical intent lock
    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      stopInertia();
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      lastX = t.clientX;
      lastTime = performance.now();
      velocityPxPerMs = 0;
      touchIntent = "undecided";
    };

    const onTouchMove = (e) => {
      if (e.touches.length !== 1 || touchIntent === "vertical") return;
      const t = e.touches[0];

      if (touchIntent === "undecided") {
        const dxStart = t.clientX - startX;
        const dyStart = t.clientY - startY;
        if (Math.hypot(dxStart, dyStart) < 6) return;

        if (Math.abs(dxStart) > Math.abs(dyStart)) {
          touchIntent = "horizontal";
          if (!beginDrag(t.clientX)) {
            touchIntent = "vertical";
            return;
          }
          setIsDragging(true);
        } else {
          touchIntent = "vertical";
          return;
        }
      }

      if (touchIntent === "horizontal") {
        e.preventDefault();
        moveDrag(t.clientX);
      }
    };

    const onTouchEnd = () => {
      if (touchIntent === "horizontal") {
        setIsDragging(false);
        startInertia();
      }
      touchIntent = "undecided";
    };

    // Cancel inertia immediately if user scrolls via wheel
    const onWheel = () => stopInertia();

    dragEl.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("blur", onMouseUp);
    dragEl.addEventListener("touchstart", onTouchStart, { passive: true });
    dragEl.addEventListener("touchmove", onTouchMove, { passive: false });
    dragEl.addEventListener("touchend", onTouchEnd);
    dragEl.addEventListener("touchcancel", onTouchEnd);
    window.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      stopInertia();
      dragEl.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("blur", onMouseUp);
      dragEl.removeEventListener("touchstart", onTouchStart);
      dragEl.removeEventListener("touchmove", onTouchMove);
      dragEl.removeEventListener("touchend", onTouchEnd);
      dragEl.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  const totalFormatted = String(experience.length).padStart(2, "0");

  return (
    <section
      className="scroll-section-outer relative select-none"
      id="workexperience"
    >
      {/* Subtle architectural dot background matching IKnow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage: "radial-gradient(#000000 0.75px, transparent 0.75px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div
        ref={triggerRef}
        className={`relative z-10 h-[100svh] w-full overflow-hidden ${
          isFinePointer && isDragging ? "cursor-none" : ""
        }`}
      >
        <div className="h-full w-full flex flex-col justify-between py-16 sm:py-20">
          {/* Header Row */}
          <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-10 pt-4 sm:pt-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="header-h text-black mb-1">Work Experience</h1>
                <p
                  style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                  className="text-sm sm:text-base md:text-lg text-neutral-600 max-w-xl leading-relaxed"
                >
                  Milestones across full-stack engineering, client delivery, and hands-on teaching.
                </p>
              </div>

              {/* Counter + Scroll Progress Indicator */}
              <div className="flex items-center gap-4 self-start md:self-end">
                <div className="flex items-center gap-3 bg-white border-2 border-black/15 rounded-xl px-4 py-2 shadow-xs">
                  <span
                    ref={counterRef}
                    style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                    className="text-xs sm:text-sm font-bold tracking-widest tabular-nums text-neutral-900"
                  >
                    01 / {totalFormatted}
                  </span>
                  <div className="w-16 sm:w-24 h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                    <div
                      ref={progressRailRef}
                      className="h-full w-full bg-black rounded-full origin-left transition-transform duration-75"
                      style={{ transform: "scaleX(0.04)" }}
                    />
                  </div>
                </div>

                <span
                  style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-neutral-500"
                >
                  Scroll or Drag
                  <MoveHorizontal className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Horizontal Timeline Track (Supports vertical scroll + left/right drag & touch swipe) */}
          <div
            ref={dragAreaRef}
            style={{ touchAction: "pan-y" }}
            onPointerEnter={(e) => {
              if (!isFinePointer || e.pointerType !== "mouse") return;
              rawX.jump(e.clientX);
              rawY.jump(e.clientY);
              cursorX.jump(e.clientX);
              cursorY.jump(e.clientY);
              setIsHoveringTrack(true);
            }}
            onPointerMove={(e) => {
              if (!isFinePointer || e.pointerType !== "mouse") return;
              rawX.set(e.clientX);
              rawY.set(e.clientY);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType !== "mouse") return;
              setIsHoveringTrack(false);
            }}
            className={`flex-1 flex items-center w-full overflow-visible ${
              isFinePointer ? "cursor-none" : "cursor-grab"
            }`}
          >
            <div
              ref={sectionRef}
              className="experience_timeline relative ml-[50vw] md:ml-[45vw] pt-10"
            >
              {/* Precision 2px Timeline Rail spanning first to last node */}
              <div
                ref={lineRef}
                className="timeline_line absolute top-[6px] h-[2px] bg-black/20 rounded-full"
              />

              <div ref={cardsRef} className="timeline_cards flex items-stretch gap-5 sm:gap-7 md:gap-9">
                {experience.map((item, index) => {
                  const stepNum = String(index + 1).padStart(2, "0");
                  return (
                    <article
                      key={index}
                      className="timeline_card group relative flex-shrink-0 w-[84vw] max-w-[360px] sm:w-[410px] sm:max-w-none md:w-[460px] min-h-[260px] sm:min-h-[280px] bg-[#121214] text-white rounded-2xl border border-white/10 shadow-[0_22px_50px_-15px_rgba(0,0,0,0.28)] p-6 sm:p-7 flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.4)]"
                    >
                      {/* Vertical Hairline Stem + Circular Milestone Node */}
                      <div
                        className="pointer-events-none absolute left-1/2 -top-10 -translate-x-1/2 flex flex-col items-center"
                        aria-hidden="true"
                      >
                        <span className="timeline_node w-3.5 h-3.5 rounded-full bg-white border-2 border-black transition-all duration-300 shadow-xs" />
                        <span className="w-[1.5px] h-[27px] bg-black/25" />
                      </div>

                      {/* Card Header: Step Index, Date, and Category Pill */}
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div
                            style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                            className="flex items-center gap-2 text-xs font-medium tracking-wider text-neutral-400 tabular-nums"
                          >
                            <span className="text-white/90 font-semibold">{stepNum}</span>
                            <span className="text-neutral-600">/</span>
                            <span className="uppercase">{item.date}</span>
                          </div>

                          <span
                            style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                            className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${getCategoryBadgeStyle(
                              item.category
                            )}`}
                          >
                            {item.category}
                          </span>
                        </div>

                        <h2 className="text-xl sm:text-2xl tracking-wide text-white leading-snug">
                          {item.title}
                        </h2>
                        <h3
                          style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                          className="mt-1 text-xs sm:text-sm font-medium text-neutral-400 tracking-wide"
                        >
                          {item.subtitle}
                        </h3>
                      </div>

                      {/* Card Body: Readable Roboto Description */}
                      <div className="mt-5 pt-4 border-t border-white/10">
                        <p
                          style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                          className="text-sm sm:text-[15px] leading-relaxed text-neutral-300"
                        >
                          {item.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {isFinePointer && (
        <DragCursor
          visible={isHoveringTrack || isDragging}
          isDragging={isDragging}
          cursorX={cursorX}
          cursorY={cursorY}
        />
      )}
    </section>
  );
};

export default WorkExperience;
