"use client";

import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const PROJECT_SCOPES = [
  "Web Application",
  "AI & n8n Automation",
  "Full-Stack SaaS",
  "3D / Motion Site",
  "Consulting",
  "Other",
];

const robotoStyle = { fontFamily: "var(--font-roboto), sans-serif" };

const ContactForm = () => {
  const [selectedScopes, setSelectedScopes] = useState([]);
  const [customScope, setCustomScope] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const customInputRef = useRef(null);

  const isOtherSelected = selectedScopes.includes("Other");

  useEffect(() => {
    if (isOtherSelected) {
      const timer = setTimeout(() => customInputRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [isOtherSelected]);

  const toggleScope = (scope) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.filter((item) => item !== scope)
        : [...prev, scope]
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name.trim() || !phone.trim() || !email.trim()) {
      toast.error("Please fill in your name, email, and phone number.", {
        position: "bottom-right",
      });
      return;
    }

    setLoading(true);
    const notification = toast.loading("Sending your brief...", {
      position: "bottom-right",
    });

    const resolvedScopes = selectedScopes.map((scope) =>
      scope === "Other" && customScope.trim()
        ? `Other: ${customScope.trim()}`
        : scope
    );

    const formattedMessage =
      resolvedScopes.length > 0
        ? `[Scope: ${resolvedScopes.join(", ")}]\n\n${message}`
        : message;

    try {
      const emailresponse = await fetch("/api/email", {
        method: "POST",
        body: JSON.stringify({
          u_name: name,
          u_email: email,
          u_phone: phone,
          u_message: formattedMessage,
        }),
      });

      if (emailresponse.status === 200) {
        toast.success(
          "Thank you for reaching out! I'll get back to you soon.",
          { id: notification }
        );
        setSelectedScopes([]);
        setCustomScope("");
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        toast.error("Failed to send message. Please try again later.", {
          id: notification,
        });
      }
    } catch {
      toast.error("Network error. Please try again later.", {
        id: notification,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-8">
      {/* 00: Interactive Project Scope Chips */}
      <div>
        <span
          style={robotoStyle}
          className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400 mb-3"
        >
          00 / What are we building?
        </span>
        <div className="flex flex-wrap gap-2">
          {PROJECT_SCOPES.map((scope) => {
            const active = selectedScopes.includes(scope);
            return (
              <button
                key={scope}
                type="button"
                onClick={() => toggleScope(scope)}
                aria-pressed={active}
                style={robotoStyle}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-white text-black border-white shadow-xs"
                    : "bg-white/[0.03] text-neutral-300 border-white/15 hover:border-white/40 hover:text-white"
                }`}
              >
                {active && <Check className="w-3.5 h-3.5" />}
                <span style={robotoStyle}>{scope}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {isOtherSelected && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -6 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="mt-4 border-b border-white/25 focus-within:border-white transition-colors duration-200 pb-2">
                <input
                  ref={customInputRef}
                  value={customScope}
                  onChange={(e) => setCustomScope(e.target.value)}
                  type="text"
                  placeholder="Specify your project type (e.g. Mobile App, Chrome Extension)..."
                  name="customScope"
                  style={robotoStyle}
                  className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-neutral-500 focus:outline-none py-1"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 01: Name */}
      <div className="group flex flex-col gap-1.5 border-b border-white/15 focus-within:border-white transition-colors duration-200 pb-2.5">
        <label
          htmlFor="contact-name"
          style={robotoStyle}
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400 group-focus-within:text-white transition-colors"
        >
          01 / Your Name
        </label>
        <input
          id="contact-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="John Carter"
          name="name"
          style={robotoStyle}
          className="w-full bg-transparent text-base sm:text-lg text-white placeholder:text-neutral-600 focus:outline-none py-1"
        />
      </div>

      {/* 02 & 03: Email + Phone Split */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="group flex flex-col gap-1.5 border-b border-white/15 focus-within:border-white transition-colors duration-200 pb-2.5">
          <label
            htmlFor="contact-email"
            style={robotoStyle}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400 group-focus-within:text-white transition-colors"
          >
            02 / Email Address
          </label>
          <input
            id="contact-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="you@company.com"
            name="email"
            style={robotoStyle}
            className="w-full bg-transparent text-base sm:text-lg text-white placeholder:text-neutral-600 focus:outline-none py-1"
          />
        </div>

        <div className="group flex flex-col gap-1.5 border-b border-white/15 focus-within:border-white transition-colors duration-200 pb-2.5">
          <label
            htmlFor="contact-phone"
            style={robotoStyle}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400 group-focus-within:text-white transition-colors"
          >
            03 / Phone Number
          </label>
          <input
            id="contact-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="tel"
            placeholder="+91 98765 43210"
            name="phone"
            style={robotoStyle}
            className="w-full bg-transparent text-base sm:text-lg text-white placeholder:text-neutral-600 focus:outline-none py-1"
          />
        </div>
      </div>

      {/* 04: Message */}
      <div className="group flex flex-col gap-1.5 border-b border-white/15 focus-within:border-white transition-colors duration-200 pb-2.5">
        <label
          htmlFor="contact-message"
          style={robotoStyle}
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400 group-focus-within:text-white transition-colors"
        >
          04 / Project Brief
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder="Share your idea, timeline, or goals..."
          name="message"
          style={robotoStyle}
          className="w-full bg-transparent text-base sm:text-lg text-white placeholder:text-neutral-600 focus:outline-none resize-none leading-relaxed py-1"
        />
      </div>

      {/* Action Row */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <button
          type="submit"
          disabled={loading}
          style={robotoStyle}
          className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black hover:bg-neutral-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed font-semibold text-sm transition-all duration-200 cursor-pointer"
        >
          {loading ? (
            <span className="w-5 h-5 rounded-full border-2 border-black/25 border-t-black animate-spin" />
          ) : (
            <>
              <span>Send Inquiry</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>

        <p
          style={robotoStyle}
          className="text-xs text-neutral-400"
        >
          Prefer direct mail?{" "}
          <a
            href="mailto:contact@aryanshinde.in"
            className="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
          >
            contact@aryanshinde.in
          </a>
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
