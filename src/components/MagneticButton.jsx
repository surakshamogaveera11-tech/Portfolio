import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function MagneticButton({
  as: Tag = "button",
  className = "",
  strength = 0.28,
  children,
  onMouseEnter,
  ...rest
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const canHover = window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches;
    if (!canHover) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const MotionTag = Tag === "a" ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      className={className}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      whileTap={{ scale: 0.97 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={onMouseEnter}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
