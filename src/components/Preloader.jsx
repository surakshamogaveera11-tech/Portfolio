import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Preloader({ visible, onComplete }) {
  useEffect(() => {
    if (!visible) return undefined;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const timer = setTimeout(onComplete, reduced ? 120 : 1050);
    return () => clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="preloader-core"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 12, color: "var(--accent2)" }}>
              <Sparkles size={18} />
              <span className="mono" style={{ fontSize: "0.75rem", letterSpacing: "0.18em" }}>
                PORTFOLIO // V2.0
              </span>
            </div>
            <div className="preloader-logo grad">SURAKSHA</div>
            <div className="preloader-sub">Initializing Digital Universe</div>
            <div className="preloader-bar">
              <motion.div
                className="preloader-fill"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <button type="button" className="preloader-skip" onClick={onComplete}>
              Enter Space →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
