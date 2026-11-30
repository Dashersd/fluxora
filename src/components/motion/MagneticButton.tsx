import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  showIcon?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  variant = "primary",
  showIcon = true,
  type = "button",
  disabled = false,
  className = "",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 20, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 220, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (reduce || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.16);
    rawY.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseStyles =
    "group relative inline-flex items-center justify-center whitespace-nowrap rounded-full font-sans text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer select-none active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed";

  const variantStyles = {
    primary:
      "bg-ivory-50 text-obsidian-950 hover:bg-champagne-300 shadow-[0_12px_32px_-12px_rgba(212,163,102,0.35)]",
    secondary:
      "bg-obsidian-850/90 text-ivory-50 border border-ivory-50/15 hover:border-champagne-400/60 hover:bg-obsidian-800",
    ghost:
      "bg-transparent text-ivory-200 border border-ivory-50/12 hover:border-ivory-50/35 hover:text-ivory-50 hover:bg-ivory-50/[0.04]",
  }[variant];

  const iconWrapperStyles = {
    primary:
      "bg-obsidian-950/10 text-obsidian-950 group-hover:bg-obsidian-950/15",
    secondary:
      "bg-ivory-50/[0.08] text-champagne-300 group-hover:bg-champagne-400/20 group-hover:text-champagne-300",
    ghost:
      "bg-ivory-50/[0.06] text-ivory-200 group-hover:bg-ivory-50/[0.12] group-hover:text-ivory-50",
  }[variant];

  const paddingStyles = showIcon
    ? "pl-6 pr-2 py-2 gap-4"
    : "px-7 py-3.5 gap-2.5";

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={reduce ? undefined : { x, y }}
      className={`${baseStyles} ${variantStyles} ${paddingStyles} ${className}`}
    >
      <span>{children}</span>
      {showIcon && (
        <span
          aria-hidden="true"
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105 ${iconWrapperStyles}`}
        >
          <ArrowUpRight
            weight="light"
            className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]"
          />
        </span>
      )}
    </motion.button>
  );
}
