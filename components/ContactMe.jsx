"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Globe } from "lucide-react";
import ContactForm from "./privateClientComponents/ContactForm";

const EarthCanvas = dynamic(() => import("./Earth"), {
  ssr: false,
  loading: () => null,
});

const ContactMe = () => {
  const sectionRef = useRef(null);
  const [shouldLoadGlobe, setShouldLoadGlobe] = useState(false);

  // Defer downloading the Earth GLTF model until the user approaches Contact Me
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (typeof IntersectionObserver === "undefined") {
      setShouldLoadGlobe(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadGlobe(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".contact-divider", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".contact-earth-wrap", {
        scale: 0.94,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-stage",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".contact-form-wrap", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        delay: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-stage",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contactme_wrapper"
      className="relative bg-[#141416] text-white py-24 sm:py-32 px-5 sm:px-8 lg:px-10 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl w-full mx-auto">
        {/* Editorial Section Header */}
        <div className="mb-10 sm:mb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p
                style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                className="contact-reveal text-xs uppercase tracking-[0.22em] text-neutral-500 mb-3"
              >
                Project Inquiry
              </p>
              <h1 className="contact-reveal header-h text-white mb-0">
                Contact Me
              </h1>
            </div>

            <div
              style={{ fontFamily: "var(--font-roboto), sans-serif" }}
              className="contact-reveal flex flex-col sm:items-end gap-1.5 text-xs text-neutral-400"
            >
              <span className="inline-flex items-center gap-2 text-neutral-200 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for freelance &amp; automation builds
              </span>
              <span className="text-neutral-500">Typical reply: under 24 hours</span>
            </div>
          </div>

          <div className="contact-divider mt-8 h-[1px] w-full bg-white/10" />
        </div>

        {/* Architectural Split Canvas: Orbital 3D Globe + Borderless Studio Brief */}
        <div className="contact-stage grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center">
          {/* Left: Concentric Orbital Frame + Interactive 3D Earth */}
          <div className="contact-earth-wrap lg:col-span-5 lg:border-r lg:border-white/10 lg:pr-10 flex flex-col justify-between">
            <div className="relative w-full h-[320px] sm:h-[390px] lg:h-[440px] flex items-center justify-center">
              {/* Subtle architectural orbital rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full border border-white/[0.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] rounded-full border border-dashed border-white/[0.05]"
              />
              <div className="relative z-10 w-full h-full">
                {shouldLoadGlobe ? <EarthCanvas /> : null}
              </div>
            </div>

            {/* Coordinate & Interaction Telemetry Strip */}
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-4 text-[11px] sm:text-xs text-neutral-500">
              <span
                style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                className="tabular-nums tracking-wider uppercase text-neutral-400"
              >
                19.0094424° N · 73.1018725° E
              </span>
              <span
                style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                className="inline-flex items-center gap-1.5 text-neutral-400"
              >
                <Globe className="w-3.5 h-3.5" />
                Drag globe to orbit
              </span>
            </div>
          </div>

          {/* Right: Borderless Studio Brief Form */}
          <div className="contact-form-wrap lg:col-span-7 lg:pl-12 w-full">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMe;
