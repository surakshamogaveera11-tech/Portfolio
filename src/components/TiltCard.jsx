import { useRef, useState } from "react";

export default function TiltCard({
  as: Tag = "div",
  className = "",
  maxTilt = 7,
  children,
  style,
  ...rest
}) {
  const ref = useRef(null);
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");

  const handleMove = (e) => {
    const canTilt =
      window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches &&
      !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!canTilt) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * maxTilt).toFixed(2);
    const ry = (px * maxTilt).toFixed(2);
    setTransform(`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`);
  };

  const handleLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
  };

  return (
    <Tag
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform,
        transition: "transform 0.25s ease, border-color 0.3s ease, box-shadow 0.3s ease",
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
