"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { LinkPreview } from "./ui/link-preview";
import { projects } from "@/constants";
import ProjectLikeButton from "./privateClientComponents/ProjectLikeButton";

const MyProjects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Header subtle entrance
      gsap.from(".projects-header-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-header",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".projects-divider", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-header",
          start: "top 82%",
          once: true,
        },
      });

      // Scrubbed split-convergence animation: halves slide & lock cleanly into place by mid-screen
      const rows = gsap.utils.toArray(".project-showcase-row", root);
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
        },
        (context) => {
          const { isDesktop } = context.conditions;
          const travel = isDesktop ? 90 : 36;

          rows.forEach((row, index) => {
            const media = row.querySelector(".project-media-wrap");
            const details = row.querySelector(".project-details-wrap");
            const isEven = index % 2 === 1;
            const mediaFromX = isEven ? travel : -travel;
            const detailsFromX = isEven ? -travel : travel;

            const rowTl = gsap.timeline({
              scrollTrigger: {
                trigger: row,
                start: "top 95%",
                end: "center 54%",
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            });

            if (media) {
              rowTl.fromTo(
                media,
                {
                  x: mediaFromX,
                  scale: 0.94,
                  opacity: 0.15,
                  clipPath: isEven
                    ? "inset(0 0% 0 14% round 16px)"
                    : "inset(0 14% 0 0% round 16px)",
                },
                {
                  x: 0,
                  scale: 1,
                  opacity: 1,
                  clipPath: "inset(0 0% 0 0% round 16px)",
                  ease: "power2.out",
                },
                0
              );
            }

            if (details) {
              rowTl.fromTo(
                details,
                {
                  x: detailsFromX,
                  opacity: 0.15,
                },
                {
                  x: 0,
                  opacity: 1,
                  ease: "power2.out",
                },
                0.04
              );
            }
          });
        }
      );

      // Bottom CTA reveal
      gsap.from(".projects-cta", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".projects-cta",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  const totalCount = String(projects.length).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="myprojects_wrapper"
      className="bg-white text-black py-24 sm:py-32 px-5 sm:px-8 lg:px-10 overflow-x-hidden"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Editorial Section Header */}
        <div className="projects-header mb-14 sm:mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="projects-header-reveal header-h text-black mb-2">
                My Works
              </h1>
              <p
                style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                className="projects-header-reveal text-sm sm:text-base md:text-lg text-neutral-600 max-w-xl leading-relaxed"
              >
                Selected builds where design, full-stack engineering, and AI automation solve real business problems.
              </p>
            </div>

            <span
              style={{ fontFamily: "var(--font-roboto), sans-serif" }}
              className="projects-header-reveal text-xs sm:text-sm font-semibold tracking-widest uppercase text-neutral-500 tabular-nums"
            >
              {totalCount} Featured Projects
            </span>
          </div>

          <div className="projects-divider mt-8 h-[1px] w-full bg-black/15" />
        </div>

        {/* Alternating Split-Row Editorial Showcase */}
        <div className="flex flex-col gap-16 sm:gap-24">
          {projects.map((item, index) => {
            const isEven = index % 2 === 1;
            const indexLabel = String(index + 1).padStart(2, "0");

            return (
              <article
                key={item.name}
                className="project-showcase-row group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 sm:pb-20 border-b border-black/10 last:border-b-0 last:pb-0"
              >
                {/* Screenshot Showcase Frame */}
                <div
                  className={`project-media-wrap lg:col-span-7 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div
                    style={{ aspectRatio: "16 / 9" }}
                    className="relative aspect-video w-full rounded-2xl overflow-hidden bg-neutral-100 border border-black/10 shadow-[0_22px_55px_-24px_rgba(0,0,0,0.18)] transition-all duration-300 group-hover:border-black/25 group-hover:shadow-[0_28px_65px_-22px_rgba(0,0,0,0.24)]"
                  >
                    <Image
                      src={item.image}
                      alt={`${item.name} preview`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      loading="lazy"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {/* Project Details Column */}
                <div
                  className={`project-details-wrap lg:col-span-5 flex flex-col justify-center ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div
                    style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                    className="flex items-center gap-3 text-xs font-semibold tracking-widest uppercase text-neutral-400 mb-3 tabular-nums"
                  >
                    <span className="text-black">{indexLabel}</span>
                    <span className="w-6 h-[1px] bg-black/25" />
                    <span>Featured Build</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl tracking-tight text-black mb-4">
                    {item.name}
                  </h2>

                  <p
                    style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                    className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-6"
                  >
                    {item.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-7">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-800 border border-black/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.inspiration && (
                    <span
                      style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                      className="text-xs text-neutral-500 mb-5 block"
                    >
                      Inspired by {item.inspiration}
                    </span>
                  )}

                  {/* Actions Row */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <ProjectLikeButton projectName={item.name} />

                    <LinkPreview
                      url={item.url}
                      className="group/btn inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-black text-white hover:bg-neutral-800 transition-colors duration-200 text-xs sm:text-sm font-medium"
                    >
                      <span style={{ fontFamily: "var(--font-roboto), sans-serif" }}>
                        Visit Project
                      </span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </LinkPreview>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="projects-cta mt-16 sm:mt-24 flex justify-center">
          <a
            href="https://projects.aryanshinde.in"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: "var(--font-roboto), sans-serif" }}
            className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-medium border-2 border-black text-black hover:text-white hover:bg-black transition-all duration-300 px-8 py-3.5 rounded-full"
          >
            <span>See All Projects</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default MyProjects;
