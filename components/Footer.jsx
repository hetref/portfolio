"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { SiN8N } from "react-icons/si";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shindearyan/",
    icon: FaLinkedinIn,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@aryancodelab/",
    icon: FaYoutube,
  },
  {
    label: "n8n",
    href: "https://n8n.io/creators/shindearyan/",
    icon: SiN8N,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/coder_aryu/",
    icon: FaInstagram,
  },
  {
    label: "X",
    href: "https://twitter.com/aryudev",
    icon: BsTwitterX,
  },
];

const sectionLinks = [
  { index: "01", label: "Home", target: "#header" },
  { index: "02", label: "About", target: "#aboutme" },
  { index: "03", label: "Skills", target: "#iknow" },
  { index: "04", label: "Experience", target: "#workexperience" },
  { index: "05", label: "Works", target: "#myprojects_wrapper" },
];

const robotoStyle = { fontFamily: "var(--font-roboto), sans-serif" };

const Footer = () => {
  const footerRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");
  const year = new Date().getFullYear();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = footerRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from(".footer-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".footer-wordmark", {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-wordmark",
          start: "top 95%",
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("contact@aryanshinde.in");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:contact@aryanshinde.in";
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#0d0d0f] border-t border-white/10 text-white pt-14 sm:pt-20 pb-8 px-5 sm:px-8 lg:px-10 w-full overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Top Status Strip: Location + Live IST Time + Back to Top */}
        <div className="footer-stagger flex flex-wrap items-center justify-between gap-4 pb-10 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs text-neutral-400">
            <a
              href="https://maps.app.goo.gl/78J2yRhk5JMYbAD5A"
              target="_blank"
              rel="noopener noreferrer"
              style={robotoStyle}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-neutral-500" />
              <span style={robotoStyle}>Navi Mumbai, IN</span>
            </a>

            {istTime && (
              <>
                <span style={robotoStyle} className="text-neutral-700">/</span>
                <span style={robotoStyle} className="tabular-nums text-neutral-300">
                  {istTime} IST
                </span>
              </>
            )}

            <span style={robotoStyle} className="text-neutral-700 hidden sm:inline">/</span>
            <span style={robotoStyle} className="inline-flex items-center gap-1.5 text-neutral-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Open for select builds
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleScrollTo("#header")}
            style={robotoStyle}
            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 hover:bg-white hover:text-black text-xs font-medium text-neutral-300 transition-all duration-200 cursor-pointer"
          >
            <span style={robotoStyle}>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Centerpiece: Interactive Action Deck */}
        <div className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start lg:items-end border-b border-white/10">
          {/* Left: Bold Callout + Interactive Copy Email & WhatsApp Pills */}
          <div className="footer-stagger lg:col-span-7">
            <p
              style={robotoStyle}
              className="text-xs uppercase tracking-[0.22em] text-neutral-500 mb-3"
            >
              Start a conversation
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.02] tracking-tight text-white mb-7">
              Let&apos;s ship something people remember.
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                style={robotoStyle}
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white text-black hover:bg-neutral-200 active:scale-[0.98] text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer"
              >
                <span style={robotoStyle}>
                  {copied ? "Copied to clipboard" : "contact@aryanshinde.in"}
                </span>
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black transition-colors" />
                )}
              </button>

              <a
                href="https://wa.me/+918097296453?text=Hii Aryan"
                target="_blank"
                rel="noopener noreferrer"
                style={robotoStyle}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] border border-white/15 hover:border-white/40 hover:bg-white/[0.1] text-xs sm:text-sm font-medium text-white transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span style={robotoStyle}>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </div>

          {/* Right: Balanced 2-Column Architectural Index (5 Navigation + 5 Socials) */}
          <div className="footer-stagger lg:col-span-5 grid grid-cols-2 gap-8 sm:gap-12 lg:pl-6">
            {/* Navigation Index */}
            <div>
              <p
                style={robotoStyle}
                className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 mb-4 pb-2 border-b border-white/10"
              >
                Navigation
              </p>
              <ul className="flex flex-col gap-2.5">
                {sectionLinks.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => handleScrollTo(item.target)}
                      style={robotoStyle}
                      className="group w-full flex items-center gap-2.5 text-sm text-neutral-400 hover:text-white transition-colors duration-150 cursor-pointer text-left"
                    >
                      <span
                        style={robotoStyle}
                        className="text-[11px] text-neutral-600 group-hover:text-neutral-400 tabular-nums transition-colors"
                      >
                        {item.index}
                      </span>
                      <span
                        style={robotoStyle}
                        className="group-hover:translate-x-1 transition-transform duration-150"
                      >
                        {item.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Index */}
            <div>
              <p
                style={robotoStyle}
                className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 mb-4 pb-2 border-b border-white/10"
              >
                Socials
              </p>
              <ul className="flex flex-col gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={robotoStyle}
                        className="group flex items-center justify-between gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-150"
                      >
                        <span
                          style={robotoStyle}
                          className="inline-flex items-center gap-2.5"
                        >
                          <Icon className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors" />
                          <span style={robotoStyle}>{social.label}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 opacity-70 group-hover:opacity-100 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Signature Wordmark */}
        <div className="pt-10 pb-6 overflow-hidden select-none">
          <div
            className="footer-wordmark w-full text-center whitespace-nowrap uppercase tracking-tight leading-[0.88] bg-gradient-to-b from-white via-white/80 to-white/15 bg-clip-text text-transparent"
            style={{ fontSize: "clamp(1.9rem, 8.6vw, 7.6rem)" }}
          >
            Aryan Shinde
          </div>
        </div>

        {/* Razor-thin Legal Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-neutral-500">
          <p style={robotoStyle}>
            © {year} Aryan Shinde · Kamothe, Navi Mumbai, India - 410206
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/terms-and-conditions"
              style={robotoStyle}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/privacy-policy"
              style={robotoStyle}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/refund-policy"
              style={robotoStyle}
              className="hover:text-white transition-colors"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
