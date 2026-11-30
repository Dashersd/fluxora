import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "@phosphor-icons/react";

export type LegalTopic = "privacy" | "terms" | null;

interface LegalDrawerProps {
  topic: LegalTopic;
  onClose: () => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LegalDrawer({ topic, onClose }: LegalDrawerProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [topic, onClose]);

  return (
    <AnimatePresence>
      {topic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-title"
          className="fixed inset-0 z-[60] flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian-950/80 backdrop-blur-md"
          />

          <motion.div
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-xl h-[100dvh] bg-obsidian-900 border-l border-ivory-50/[0.09] flex flex-col overflow-hidden"
          >
            <div className="px-6 sm:px-8 py-5 border-b border-ivory-50/[0.08] flex items-center justify-between">
              <h2 id="legal-title" className="font-display text-3xl text-ivory-50 font-normal">
                {topic === "privacy" ? "Privacy Policy" : "Terms of Service"}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close legal notice"
                className="w-9 h-9 rounded-full border border-ivory-50/15 bg-ivory-50/[0.04] flex items-center justify-center text-ivory-200 hover:text-ivory-50 transition-colors cursor-pointer"
              >
                <X weight="light" className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-8 space-y-6 text-sm text-ivory-200/90 font-light leading-relaxed">
              {topic === "privacy" ? (
                <>
                  <p>
                    Fluxora Parfumerie collects only the contact details you intentionally submit when requesting fragrance samples or joining private release dispatches.
                  </p>
                  <p>
                    We do not sell, lease, or trade client records to third-party brokers. Dispatch lists are maintained solely for seasonal batch releases and private allocation notices from our Grasse atelier.
                  </p>
                  <p>
                    You may request correction or complete removal of your contact details at any time by writing to concierge@fluxora-parfums.example.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All Fluxora fragrances are blended from natural botanical absolutes in numbered small batches. Subtle shifts in color or olfactory nuance between harvests reflect authentic raw materials.
                  </p>
                  <p>
                    Sample allocations and full flacon reservations are fulfilled subject to current oak-maceration batch availability.
                  </p>
                  <p>
                    All photography, editorial writing, and brand marks presented on this website belong to Fluxora Haute Parfumerie.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
