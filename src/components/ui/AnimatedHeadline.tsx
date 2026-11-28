"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

type Tag = "h1" | "h2" | "h3" | "p" | "span";

const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const;

type AnimatedHeadlineProps = {
  text: string;
  as?: Tag;
  className?: string;
  wordClassName?: string;
  delay?: number;
  /** Rendered after the animated words (e.g. an inline accent span). */
  trailing?: ReactNode;
};

/**
 * Letter-by-letter animated headline. Falls back to plain text when the
 * visitor prefers reduced motion.
 */
export function AnimatedHeadline({
  text,
  as = "h1",
  className = "",
  wordClassName = "",
  delay = 0,
  trailing,
}: AnimatedHeadlineProps) {
  const reduceMotion = useHydratedReducedMotion();
  const words = text.split(" ");

  if (reduceMotion) {
    const Plain = MOTION_TAGS[as];
    return (
      <Plain className={className}>
        {text}
        {trailing}
      </Plain>
    );
  }

  const Component = MOTION_TAGS[as];

  return (
    <Component className={className} initial="hidden" animate="visible">
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="inline-block overflow-hidden pb-[0.08em]">
          {word.split("").map((letter, letterIndex) => (
            <motion.span
              key={`${letter}-${letterIndex}`}
              data-headline-letter
              className={`inline-block ${wordClassName}`}
              variants={{
                hidden: { y: "110%", opacity: 0 },
                visible: {
                  y: "0%",
                  opacity: 1,
                  transition: {
                    duration: 0.7,
                    delay: delay + (wordIndex * words.length * 0.045 + letterIndex * 0.045),
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            >
              {letter}
            </motion.span>
          ))}
          {wordIndex < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
      {trailing}
    </Component>
  );
}
