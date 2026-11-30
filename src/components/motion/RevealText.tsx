import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealMaskProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  inView?: boolean;
}

export function RevealMask({
  children,
  delay = 0,
  duration = 0.85,
  className = "",
  inView = false,
}: RevealMaskProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "104%", opacity: 0 }}
        {...(inView
          ? {
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: 0.25 },
            }
          : {
              animate: { y: "0%", opacity: 1 },
            })}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export function RevealBlock({
  children,
  delay = 0,
  duration = 0.75,
  y = 28,
  className = "",
}: RevealBlockProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
