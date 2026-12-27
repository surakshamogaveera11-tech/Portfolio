import { ArrowUpIcon } from "./BrandIcons";

export default function BackToTop({ show }) {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      className={`back-to-top ${show ? "is-shown" : ""}`}
      onClick={scrollTop}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
    >
      <ArrowUpIcon size={16} />
    </button>
  );
}
