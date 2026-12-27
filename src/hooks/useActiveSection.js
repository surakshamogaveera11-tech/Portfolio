import { useEffect, useState } from "react";

export default function useActiveSection(ids, topOffset = 400) {
  const [active, setActive] = useState(ids[0] || "");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 180;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (atBottom && ids.length) {
        setActive(ids[ids.length - 1]);
      } else {
        let cur = "";
        ids.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= y) cur = id;
        });
        setActive(cur);
      }

      setScrolled(window.scrollY > topOffset);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids, topOffset]);

  return { active, scrolled };
}
