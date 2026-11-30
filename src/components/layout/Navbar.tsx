import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ShoppingBag, Sparkle } from "@phosphor-icons/react";
import { useAtelierBag } from "../../context/AtelierBagContext";
import { NAV_ITEMS } from "../../data/fragrances";
import type { NavTabId } from "../../types/fluxora";

interface NavbarProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  onOpenSommelier: () => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Navbar({
  activeTab,
  onSelectTab,
  onOpenSommelier,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduce = useReducedMotion();
  const { itemCount, openBag } = useAtelierBag();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavigate = (tab: NavTabId) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Skip to Content Link for Keyboard Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-full focus:bg-ivory-50 focus:text-obsidian-950 focus:text-xs focus:tracking-[0.14em] focus:uppercase"
      >
        Skip to content
      </a>

      <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
        <motion.nav
          aria-label="Primary navigation"
          initial={reduce ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="pointer-events-auto max-w-[1360px] mx-auto h-16 px-4 sm:px-5 rounded-full obsidian-glass border border-ivory-50/[0.09] flex items-center justify-between gap-3"
        >
          {/* Maison Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate("Home")}
            className="flex items-center gap-3 cursor-pointer group shrink-0 rounded-full pr-2 py-1"
            aria-label="Fluxora home"
          >
            <div className="relative w-8 h-8 flex items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-champagne-400/15 blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500"
              />
              <img
                src="/fluxora-logo.png"
                alt="Fluxora emblem"
                className="w-full h-full object-contain relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
              />
            </div>
            <span className="text-base sm:text-lg font-light tracking-[0.24em] uppercase text-ivory-50">
              Fluxora
            </span>
          </button>

          {/* Desktop Center Capsule Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isSelected = activeTab === item.label;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isSelected ? "page" : undefined}
                  onClick={() => handleNavigate(item.label)}
                  className={`relative whitespace-nowrap px-3.5 xl:px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.15em] transition-colors duration-400 cursor-pointer ${
                    isSelected
                      ? "text-ivory-50 font-medium"
                      : "text-ivory-400 hover:text-ivory-50 font-normal"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-ivory-50/[0.08] border border-champagne-400/30 shadow-[inset_0_1px_0_rgba(244,241,234,0.12)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Actions: Sommelier, Atelier Bag, Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSommelier}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] bg-ivory-50 text-obsidian-950 hover:bg-champagne-300 transition-colors duration-400 cursor-pointer active:scale-[0.98]"
            >
              <Sparkle weight="light" className="w-3.5 h-3.5" />
              <span>Sommelier</span>
            </button>

            <button
              type="button"
              onClick={() => openBag("bag")}
              aria-label={`Open Atelier Bag (${itemCount} items)`}
              className="relative w-10 h-10 rounded-full border border-ivory-50/15 bg-ivory-50/[0.04] hover:border-champagne-400/50 text-ivory-200 hover:text-ivory-50 flex items-center justify-center transition-colors cursor-pointer active:scale-[0.96]"
            >
              <ShoppingBag weight="light" className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-champagne-400 text-obsidian-950 font-mono text-[10px] font-medium flex items-center justify-center tabular-nums">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Morph */}
            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden relative w-10 h-10 rounded-full border border-ivory-50/15 bg-ivory-50/[0.04] flex items-center justify-center cursor-pointer active:scale-[0.96] transition-colors hover:border-champagne-400/40"
            >
              <span
                className={`absolute w-4 h-[1.25px] bg-ivory-50 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? "rotate-45 translate-y-0" : "-translate-y-[3.5px]"
                }`}
              />
              <span
                className={`absolute w-4 h-[1.25px] bg-ivory-50 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? "-rotate-45 translate-y-0" : "translate-y-[3.5px]"
                }`}
              />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Full-Screen Fluid Mobile Navigation Veil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[38] lg:hidden obsidian-glass flex flex-col justify-between px-6 pt-28 pb-10 overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isSelected = activeTab === item.label;
                return (
                  <div key={item.id} className="overflow-hidden">
                    <motion.button
                      type="button"
                      initial={reduce ? false : { y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={reduce ? undefined : { y: 20, opacity: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.06,
                        ease: EDITORIAL_EASE,
                      }}
                      onClick={() => handleNavigate(item.label)}
                      className="w-full text-left py-4 border-b border-ivory-50/[0.08] flex items-baseline justify-between gap-4 cursor-pointer group"
                    >
                      <div>
                        <span
                          className={`block font-display text-4xl font-normal transition-colors duration-300 ${
                            isSelected
                              ? "text-champagne-300 italic"
                              : "text-ivory-50 group-hover:text-champagne-300"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="block text-xs text-ivory-400 mt-1 font-light">
                          {item.summary}
                        </span>
                      </div>
                      <ArrowUpRight
                        weight="light"
                        className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                          isSelected
                            ? "text-champagne-400"
                            : "text-ivory-600 group-hover:text-ivory-50 group-hover:translate-x-1"
                        }`}
                      />
                    </motion.button>
                  </div>
                );
              })}
            </nav>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: EDITORIAL_EASE }}
              className="pt-8 flex flex-col gap-3"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSommelier();
                }}
                className="w-full py-3.5 rounded-full bg-ivory-50 text-obsidian-950 text-xs font-medium uppercase tracking-[0.18em] cursor-pointer active:scale-[0.98]"
              >
                Consult Scent Sommelier
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBag("coffret");
                }}
                className="w-full py-3.5 rounded-full border border-ivory-50/15 bg-obsidian-900 text-ivory-50 text-xs uppercase tracking-[0.18em] cursor-pointer active:scale-[0.98]"
              >
                Build 4-Vial Coffret
              </button>
              <p className="text-xs text-ivory-600 text-center pt-2">
                Grasse Atelier · Hand-poured botanical extraits
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
