import useInView from "../hooks/useInView";

export default function Reveal({
  as: Tag = "div",
  direction = "left",
  className = "",
  delay = 0,
  children,
  style,
  ...rest
}) {
  const [ref, inView] = useInView(0.12);
  const dirClass =
    direction === "right" ? "from-right" : direction === "up" ? "from-up" : "from-left";

  return (
    <Tag
      ref={ref}
      className={`slide-reveal ${dirClass} ${inView ? "is-visible" : ""} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}s`, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
