"use client";

import React, { useState, useId, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { allSkillsList } from "@/constants";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiJquery,
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiSass,
  SiGraphql,
  SiWordpress,
  SiSolidity,
  SiFirebase,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiN8N,
  SiGit,
  SiFigma,
  SiCanva,
  SiThreedotjs,
} from "react-icons/si";
import { FaJava, FaBolt } from "react-icons/fa6";
import {
  LayoutGrid,
  List,
  Sparkles,
  CheckCircle2,
  Cpu,
  Workflow,
  Code2,
} from "lucide-react";

// Icon mapping dictionary
const iconMap = {
  SiHtml5: SiHtml5,
  SiCss3: SiCss3,
  SiJavascript: SiJavascript,
  SiTypescript: SiTypescript,
  SiJquery: SiJquery,
  FaJava: FaJava,
  SiNextdotjs: SiNextdotjs,
  SiReact: SiReact,
  SiNodedotjs: SiNodedotjs,
  SiTailwindcss: SiTailwindcss,
  SiSass: SiSass,
  SiGraphql: SiGraphql,
  SiWordpress: SiWordpress,
  SiSolidity: SiSolidity,
  SiFirebase: SiFirebase,
  SiPostgresql: SiPostgresql,
  SiMongodb: SiMongodb,
  SiPrisma: SiPrisma,
  SiN8N: SiN8N,
  SiGit: SiGit,
  SiFigma: SiFigma,
  SiCanva: SiCanva,
  SiThreedotjs: SiThreedotjs,
  FaBolt: FaBolt,
};

// Floating custom cursor that smoothly morphs into the hovered tech stack's logo
const TechCursor = ({ activeSkill, cursorX, cursorY }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const IconComponent = activeSkill ? iconMap[activeSkill.icon] || Code2 : null;
  const brandColor =
    activeSkill?.color === "#000000" ? "#111827" : activeSkill?.color || "#111827";

  return createPortal(
    <AnimatePresence>
      {activeSkill && IconComponent && (
        <motion.div
          key="tech-cursor-shell"
          style={{
            x: cursorX,
            y: cursorY,
            marginLeft: -24,
            marginTop: -24,
          }}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          className="pointer-events-none fixed top-0 left-0 z-[9999]"
        >
          <div
            className="w-12 h-12 rounded-2xl bg-white/95 backdrop-blur-md border-2 flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.18)] overflow-hidden"
            style={{
              borderColor: `${brandColor}55`,
            }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={activeSkill.name}
                initial={{ scale: 0.45, opacity: 0, rotate: -14 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.45, opacity: 0, rotate: 14 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="flex items-center justify-center text-2xl"
                style={{ color: brandColor }}
              >
                <IconComponent />
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

// Individual Skill Card Component with Spotlight effect
const SkillCard = ({
  item,
  index,
  viewMode,
  isFinePointer,
  onSkillEnter,
  onSkillLeave,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const IconComponent = iconMap[item.icon] || Code2;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const getLevelColor = (level) => {
    switch (level) {
      case "Mastery":
        return "bg-emerald-500/10 text-emerald-700 border-emerald-500/30";
      case "Advanced":
        return "bg-blue-500/10 text-blue-700 border-blue-500/30";
      case "Proficient":
        return "bg-amber-500/10 text-amber-700 border-amber-500/30";
      default:
        return "bg-neutral-500/10 text-neutral-700 border-neutral-500/30";
    }
  };

  const cursorClass = isFinePointer ? "cursor-none" : "cursor-default";

  if (viewMode === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: Math.min(index * 0.015, 0.25) }}
        whileHover={{ y: -2 }}
        onPointerEnter={(e) => onSkillEnter(item, e)}
        onPointerLeave={onSkillLeave}
        className={`group relative flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-white border-2 border-black/15 hover:border-black transition-all duration-200 shadow-xs hover:shadow-md ${cursorClass} overflow-hidden`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-transform duration-200 group-hover:scale-110 flex-shrink-0"
            style={{
              backgroundColor: `${item.color}18`,
              color: item.color === "#000000" ? "#111827" : item.color,
            }}
          >
            <IconComponent />
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-sm sm:text-base text-neutral-900 truncate">
              {item.name}
            </h3>
            <p className="text-[11px] sm:text-xs text-neutral-500 truncate font-medium">
              {item.tag}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 ml-2">
          <span
            className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-semibold border ${getLevelColor(
              item.level
            )}`}
          >
            {item.level}
          </span>
          <span className="text-xs sm:text-sm font-mono font-bold text-neutral-800">
            {item.percentage}%
          </span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.3) }}
      whileHover={{ y: -4 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onPointerEnter={(e) => onSkillEnter(item, e)}
      onPointerLeave={onSkillLeave}
      className={`group relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white border-2 border-black/15 hover:border-black transition-all duration-200 shadow-xs hover:shadow-lg overflow-hidden ${cursorClass}`}
    >
      {/* Interactive Radial Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{
          background: isHovered
            ? `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${item.color}15, transparent 65%)`
            : "none",
        }}
      />

      {/* Top section: Icon, Name & Level Badge */}
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-transform duration-200 group-hover:scale-110"
            style={{
              backgroundColor: `${item.color}18`,
              color: item.color === "#000000" ? "#111827" : item.color,
            }}
          >
            <IconComponent />
          </div>

          <div className="flex flex-col items-end gap-1">
            <span
              className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold border ${getLevelColor(
                item.level
              )}`}
            >
              {item.level}
            </span>
            <span className="text-[11px] text-neutral-400 font-mono tracking-tight">
              {item.tag}
            </span>
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-2 group-hover:text-black transition-colors">
          {item.name}
        </h3>

        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-2 min-h-[2.5rem]">
          {item.description}
        </p>
      </div>

      {/* Bottom section: Animated Progress & Metric */}
      <div className="relative z-10 mt-5 pt-4 border-t border-neutral-100">
        <div className="flex justify-between items-center text-xs font-semibold text-neutral-700 mb-1.5">
          <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-mono">
            Proficiency
          </span>
          <span className="font-mono text-sm font-bold text-neutral-900">
            {item.percentage}%
          </span>
        </div>

        <div className="w-full h-2 rounded-full bg-neutral-100 overflow-hidden relative">
          <motion.div
            className="h-full rounded-full transition-all"
            style={{
              backgroundColor:
                item.color === "#000000" ? "#18181b" : item.color,
            }}
            initial={{ width: 0 }}
            whileInView={{ width: `${item.percentage}%` }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, delay: 0.08, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
};

const IKnow = () => {
  const [viewMode, setViewMode] = useState("list"); // 'list' | 'grid'
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const leaveTimerRef = useRef(null);
  const viewTabId = useId();

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const cursorX = useSpring(rawX, { stiffness: 750, damping: 42, mass: 0.3 });
  const cursorY = useSpring(rawY, { stiffness: 750, damping: 42, mass: 0.3 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsFinePointer(mq.matches);
    const onChange = (e) => {
      setIsFinePointer(e.matches);
      if (!e.matches) setHoveredSkill(null);
    };
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const handleSkillEnter = (skill, e) => {
    if (!isFinePointer) return;
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    if (e) {
      if (!hoveredSkill) {
        // Snap immediately on first entry so cursor never flies in from offscreen
        rawX.jump(e.clientX);
        rawY.jump(e.clientY);
        cursorX.jump(e.clientX);
        cursorY.jump(e.clientY);
      } else {
        rawX.set(e.clientX);
        rawY.set(e.clientY);
      }
    }
    setHoveredSkill(skill);
  };

  const handleSkillLeave = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    // Tiny grace window avoids flicker when gliding across the grid gap between cards
    leaveTimerRef.current = setTimeout(() => {
      setHoveredSkill(null);
    }, 55);
  };

  const handleGridPointerMove = (e) => {
    if (!isFinePointer || !hoveredSkill) return;
    rawX.set(e.clientX);
    rawY.set(e.clientY);
  };

  const handleGridPointerLeave = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    setHoveredSkill(null);
  };

  // Skill statistics
  const stats = [
    { label: "Core Skills", value: "24+", icon: Sparkles },
    { label: "Fullstack & Cloud", value: "100%", icon: Cpu },
    { label: "Automations Delivered", value: "50+", icon: Workflow },
    { label: "Production Experience", value: "5+ Yrs", icon: CheckCircle2 },
  ];

  const viewOptions = [
    { id: "list", label: "List", icon: List },
    { id: "grid", label: "Grid", icon: LayoutGrid },
  ];

  return (
    <section className="whatiknow_wrapper relative w-full overflow-hidden" id="iknow">
      {/* Background Decorative Grid Accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `radial-gradient(#000000 0.75px, transparent 0.75px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-7xl w-full px-4 sm:px-6 lg:px-8 mx-auto flex flex-col items-center">
        {/* Section Header */}
        <div className="whatiknow_heading text-center max-w-4xl mx-auto mb-10 md:mb-14">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="header-h text-black"
          >
            What I Know &amp; Master
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-sm sm:text-base md:text-xl text-neutral-600 max-w-2xl mx-auto leading-relaxed"
          >
            A battle-tested stack powering production web applications, scalable APIs, AI automation workflows, and high-conversion digital experiences.
          </motion.p>
        </div>

        {/* Quick Highlights Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full mb-8"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white border-2 border-black/15 shadow-xs hover:border-black transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-neutral-900">
                    {stat.value}
                  </div>
                  <div className="text-xs text-neutral-500 font-medium leading-tight">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Display Mode Toggle (List / Grid) */}
        <div className="w-full flex items-center justify-end mb-6">
          <div className="inline-flex items-center gap-1 bg-white p-1 rounded-xl border-2 border-black/15 shadow-xs">
            {viewOptions.map((option) => {
              const Icon = option.icon;
              const isActive = viewMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    setHoveredSkill(null);
                    setViewMode(option.id);
                  }}
                  aria-pressed={isActive}
                  className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-neutral-600 hover:text-black"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId={`viewModePill-${viewTabId}`}
                      className="absolute inset-0 bg-black rounded-lg z-0"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon className="w-4 h-4" />
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Display */}
        <div
          className={`w-full ${isFinePointer && hoveredSkill ? "cursor-none" : ""}`}
          onPointerMove={handleGridPointerMove}
          onPointerLeave={handleGridPointerLeave}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={viewMode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 w-full"
                  : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full"
              }
            >
              {allSkillsList.map((skill, index) => (
                <SkillCard
                  key={skill.name}
                  item={skill}
                  index={index}
                  viewMode={viewMode}
                  isFinePointer={isFinePointer}
                  onSkillEnter={handleSkillEnter}
                  onSkillLeave={handleSkillLeave}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {isFinePointer && (
        <TechCursor
          activeSkill={hoveredSkill}
          cursorX={cursorX}
          cursorY={cursorY}
        />
      )}
    </section>
  );
};

export default IKnow;
