"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

export default function MaskedAbout() {
  const container = useRef(null);
  const stickyMask = useRef(null);
  const backdropOverlay = useRef(null);
  const contentDiv = useRef(null);
  const paragraph1 = useRef(null);
  const paragraph2 = useRef(null);
  const paragraph3 = useRef(null);
  const paragraph4 = useRef(null);
  const paragraph5 = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const maskEl = stickyMask.current;
    const containerEl = container.current;
    if (!maskEl || !containerEl) return;

    const applyMaskSize = (size) => {
      const sizeVal = `${size}%`;
      // Smoothly shift the T-stem anchor from 59.88vw (centered wordmark) to 50vw (symmetric zoom)
      const shiftProgress = Math.max(0, Math.min(1, (size - 80) / 720));
      const targetScreenX = 59.88 - (59.88 - 50) * shiftProgress;
      const offsetLeftVw = targetScreenX - 0.5988 * size;
      const posVal = `${offsetLeftVw}vw center`;

      maskEl.style.maskSize = sizeVal;
      maskEl.style.webkitMaskSize = sizeVal;
      maskEl.style.maskPosition = posVal;
      maskEl.style.webkitMaskPosition = posVal;
    };

    const ctx = gsap.context(() => {
      const paragraphs = [
        paragraph1.current,
        paragraph2.current,
        paragraph3.current,
        paragraph4.current,
        paragraph5.current,
      ].filter(Boolean);

      const maskState = { size: 80 };
      applyMaskSize(80);

      gsap.set(contentDiv.current, { opacity: 1 });
      gsap.set(paragraphs, { opacity: 0, y: 28 });
      if (backdropOverlay.current) {
        gsap.set(backdropOverlay.current, { opacity: 0 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerEl,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          pin: maskEl,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Zoom the "ABOUT ME" mask from 80% screen width until it fills the entire viewport
      tl.fromTo(
        maskState,
        { size: 80 },
        {
          size: 9200,
          duration: 0.55,
          ease: "power3.in",
          onUpdate: () => applyMaskSize(maskState.size),
        },
        0
      );

      // Fade in a subtle dark scrim right before text reveals to preserve readability
      if (backdropOverlay.current) {
        tl.to(
          backdropOverlay.current,
          {
            opacity: 0.35,
            duration: 0.14,
            ease: "none",
          },
          0.48
        );
      }

      // Reveal paragraphs sequentially once the mask has zoomed past the viewport edges
      const revealStart = 0.54;
      const revealSpan = 0.34;
      const step = revealSpan / paragraphs.length;

      paragraphs.forEach((paragraph, index) => {
        tl.to(
          paragraph,
          {
            opacity: 1,
            y: 0,
            duration: step * 1.15,
            ease: "power2.out",
          },
          revealStart + index * step
        );
      });

      // Brief hold at full opacity before unpinning into the next section
      tl.to({}, { duration: 0.12 }, 0.88);
    }, container);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div className="masked-about" id="aboutme">
      <main className="maskmain">
        <div ref={container} className="maskcontainer">
          <div ref={stickyMask} className="stickyMask relative">
            <video
              src="/assets/about-video.mp4"
              autoPlay
              loop
              muted
              playsInline
              draggable={false}
              preload="metadata"
              poster="/assets/about-bg.png"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              ref={backdropOverlay}
              className="pointer-events-none absolute inset-0 bg-black"
            />
            <div
              ref={contentDiv}
              className="z-10 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] flex w-full md:w-[80%] lg:w-[70%] gap-[10px] md:gap-[20px] items-center flex-col font-roboto px-4 md:px-0 text-white"
            >
              <p ref={paragraph1} className="w-full text-lg md:text-xl lg:text-2xl font-roboto">
                I&apos;m a <span className="font-orisis">Full-Stack Developer</span> &amp; <span className="font-orisis">IT undergrad</span> at <span className="font-orisis">M.G.M College of Engineering</span>, shipping production web work since <span className="font-orisis">2020</span>.
              </p>
              <p ref={paragraph2} className="w-full text-lg md:text-xl lg:text-2xl font-roboto">
                From <span className="font-orisis">Next.js</span> applications to <span className="font-orisis">n8n AI automations</span>, I build scalable systems that save hours and move businesses faster.
              </p>
              <p ref={paragraph3} className="w-full text-lg md:text-xl lg:text-2xl font-roboto">
                Along the way: published <span className="font-orisis">n8n Creator</span>, <span className="font-orisis">50+ automations</span> delivered for real clients, and <span className="font-orisis">260+ learners</span> mentored through hands-on workshops.
              </p>
              <p ref={paragraph4} className="w-full text-lg md:text-xl lg:text-2xl font-roboto">
                Off the keyboard, you&apos;ll find me on the <span className="font-orisis">football field</span> or refining the next big build.
              </p>
              <p ref={paragraph5} className="w-full text-xl md:text-2xl lg:text-3xl">
                Got an idea worth shipping?{" "}
                <a
                  href="mailto:contact@aryanshinde.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-orisis underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors"
                >
                  contact@aryanshinde.in
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
