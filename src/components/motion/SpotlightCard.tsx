import { useRef, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  tilt?: boolean;
  onClick?: () => void;
  asButton?: boolean;
  ariaLabel?: string;
}

export function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
  tilt = false,
  onClick,
  asButton = false,
  ariaLabel,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const normX = useMotionValue(0.5);
  const normY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(normY, [0, 1], [3.5, -3.5]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(normX, [0, 1], [-3.5, 3.5]), {
    stiffness: 180,
    damping: 24,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(212, 163, 102, 0.14), transparent 72%)`;
  const borderGlow = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(212, 163, 102, 0.36), transparent 68%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    if (tilt) {
      normX.set(x / rect.width);
      normY.set(y / rect.height);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    normX.set(0.5);
    normY.set(0.5);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (asButton && onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <motion.div
      ref={ref}
      role={asButton ? "button" : undefined}
      tabIndex={asButton ? 0 : undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !reduce
          ? { rotateX, rotateY, transformPerspective: 1100 }
          : undefined
      }
      className={`group relative rounded-[24px] p-1.5 bezel-outer transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        asButton ? "cursor-pointer active:scale-[0.99]" : ""
      } ${className}`}
    >
      {/* Dynamic Cursor Border Highlight */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: borderGlow }}
          className="pointer-events-none absolute -inset-[1px] rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
      )}

      {/* Concentric Inner Core */}
      <div
        className={`relative w-full h-full rounded-[18px] bezel-inner overflow-hidden ${innerClassName}`}
      >
        {!reduce && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
          />
        )}
        <div className="relative z-20 w-full h-full">{children}</div>
      </div>
    </motion.div>
  );
}
