import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const phrases = ["Frontend-разработчик", "React-разработчик", "UI-энтузиаст"];

export default function Typewriter() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    const phrase = phrases[index];
    const timeout = setTimeout(
      () => {
        if (!reverse) {
          if (subIndex < phrase.length) {
            setSubIndex((s) => s + 1);
          } else {
            setReverse(true);
            setTimeout(() => setReverse(false), 1500);
          }
        } else {
          if (subIndex > 0) {
            setSubIndex((s) => s - 1);
          } else {
            setReverse(false);
            setIndex((i) => (i + 1) % phrases.length);
          }
        }
      },
      reverse ? 50 : subIndex === phrase.length ? 1500 : 80
    );
    return () => clearTimeout(timeout);
  }, [index, subIndex, reverse]);

  const displayText = phrases[index].slice(0, subIndex);

  return (
    <span className="min-h-[1.5em] inline-block">
      <motion.span
        key={`${index}-${subIndex}`}
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        className="text-[#4f46e5]"
      >
        {displayText}
      </motion.span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="ml-0.5 inline-block w-0.5 bg-[#4f46e5] align-middle"
        style={{ height: "1em" }}
      />
    </span>
  );
}
