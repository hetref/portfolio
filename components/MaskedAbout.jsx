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
      const value = `${size}%`;
      maskEl.style.maskSize = value;
      maskEl.style.webkitMaskSize = value;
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
              preload="auto"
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
                I&quot;m a <span className="font-orisis">second-year</span> undergraduate student in <span className="font-orisis">Information Technology</span> at <span className="font-orisis">M.G.M College of Engineering</span>, specializing in web
                development with modern technologies like Next.js, GraphQL, and
                more.
              </p>
              <p ref={paragraph2} className="w-full text-lg md:text-xl lg:text-2xl font-roboto">
                Beyond coding, I&quot;m passionate about <span className="font-orisis">building meaningful</span> digital experiences, <span className="font-orisis">solving real-world problems</span>, and constantly
                learning new tools and technologies. I thrive in collaborative
                environments and bring <span className="font-orisis">strong leadership skills</span> to every project
                I&quot;m part of.
              </p>
              <p ref={paragraph3} className="w-full text-lg md:text-xl lg:text-2xl font-roboto">
                When I&quot;m not coding, you&quot;ll often find me on the <span className="font-orisis">football field</span> or <span className="font-orisis">exploring creative ideas</span> that blend technology
                with everyday life.
              </p>
              <p ref={paragraph4} className="w-full text-lg md:text-xl lg:text-2xl">
                Let&quot;s collaborate and bring ideas to life!
              </p>
              <p ref={paragraph5} className="w-full text-xl md:text-2xl lg:text-3xl">
                Reach me at: <a href="mailto:contact@aryanshinde.in" target="_blank">contact@aryanshinde.in</a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
