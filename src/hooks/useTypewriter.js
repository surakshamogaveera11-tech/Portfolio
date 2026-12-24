import { useEffect, useState } from "react";

export default function useTypewriter(words, typeSpeed = 90, deleteSpeed = 45) {
  const [text, setText] = useState("");

  useEffect(() => {
    let w = 0, c = 0, deleting = false, timer;

    const tick = () => {
      const word = words[w];
      c += deleting ? -1 : 1;
      setText(word.slice(0, c));

      let delay = deleting ? deleteSpeed : typeSpeed;
      if (!deleting && c === word.length) { deleting = true; delay = 1600; }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      timer = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timer);
  }, [words, typeSpeed, deleteSpeed]);

  return text;
}