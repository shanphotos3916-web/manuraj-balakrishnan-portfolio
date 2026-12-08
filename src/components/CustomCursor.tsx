"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 32, stiffness: 420, mass: 0.45 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        setLabel(cursorEl.getAttribute("data-cursor"));
        setIsInteractive(true);
        return;
      }

      const clickable = target.closest("a, button, input, textarea, [role='button']");
      setLabel(null);
      setIsInteractive(Boolean(clickable));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  const size = label ? 64 : isInteractive ? 34 : 14;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:flex items-center justify-center rounded-full"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor: label
          ? "rgba(229, 9, 20, 0.94)"
          : isInteractive
            ? "rgba(229, 9, 20, 0.14)"
            : "rgba(229, 9, 20, 0.85)",
        borderColor: isInteractive || label ? "rgba(229, 9, 20, 1)" : "rgba(229, 9, 20, 0)",
        borderWidth: isInteractive && !label ? 1.5 : 0,
      }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      {label ? (
        <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
          {label}
        </span>
      ) : null}
    </motion.div>
  );
}
