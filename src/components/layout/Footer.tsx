import { useState, type FormEvent } from "react";
import { ArrowUp, Check } from "@phosphor-icons/react";
import { NAV_ITEMS } from "../../data/fragrances";
import type { NavTabId } from "../../types/fluxora";
import type { LegalTopic } from "../overlays/LegalDrawer";
import { MagneticButton } from "../motion/MagneticButton";

interface FooterProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  onOpenLegal: (topic: LegalTopic) => void;
}

export function Footer({
  activeTab,
  onSelectTab,
  onOpenLegal,
}: FooterProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "subscribed">("idle");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError("Enter a valid email address to receive seasonal harvest dispatches.");
      return;
    }
    setError(null);
    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("subscribed");
      setEmail("");
    }, 550);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-ivory-50/[0.08] bg-obsidian-950">
      <div className="max-w-[1360px] mx-auto px-6 py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 pb-20 border-b border-ivory-50/[0.08]">
          {/* Maison Identity */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/fluxora-logo.png"
                alt="Fluxora emblem"
                className="w-9 h-9 object-contain"
              />
              <span className="text-lg font-light tracking-[0.24em] uppercase text-ivory-50">
                Fluxora
              </span>
            </div>
            <p className="font-display text-3xl sm:text-4xl text-ivory-50 font-normal leading-[1.16] max-w-md text-balance">
              Small-batch botanical extraits, aged six months in dark charred oak.
            </p>
            <p className="text-sm text-ivory-400 font-light max-w-sm leading-relaxed">
              Hand-poured, wax-sealed, and batch-numbered in our Grasse atelier without synthetic shortcuts.
            </p>
          </div>

          {/* Focused Maison Navigation */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-xs uppercase tracking-[0.18em] text-ivory-400">
              Maison
            </h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.label;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectTab(item.label)}
                      className={`text-sm transition-colors duration-300 cursor-pointer ${
                        isActive
                          ? "text-champagne-300"
                          : "text-ivory-200/80 hover:text-ivory-50"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Private Registry Form */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-xs uppercase tracking-[0.18em] text-ivory-400">
              Harvest Dispatches
            </h3>
            <p className="text-sm text-ivory-400 font-light leading-relaxed max-w-sm">
              Receive notice when new oak-aged batches are unsealed and ready for private allocation.
            </p>

            {status === "subscribed" ? (
              <div className="rounded-[12px] bg-champagne-400/10 border border-champagne-400/25 px-4 py-3.5 flex items-center gap-3 text-sm text-champagne-300">
                <Check weight="light" className="w-4 h-4 shrink-0" />
                <span>You are registered for the next seasonal release.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-3">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="footer-dispatch-email"
                    className="text-xs text-ivory-200 font-medium"
                  >
                    Email address
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      id="footer-dispatch-email"
                      name="dispatchEmail"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="collector@domain.com"
                      className="flex-1 rounded-[12px] bg-obsidian-900 border border-ivory-50/15 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-600 focus:border-champagne-400 transition-colors"
                    />
                    <MagneticButton
                      type="submit"
                      variant="secondary"
                      showIcon={false}
                      disabled={status === "submitting"}
                      className="shrink-0"
                    >
                      {status === "submitting" ? "Joining..." : "Join List"}
                    </MagneticButton>
                  </div>
                </div>
                {error && (
                  <p role="alert" className="text-xs text-amber-300">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory-400">
          <div className="flex flex-wrap items-center gap-6">
            <span>© 2026 Fluxora Haute Parfumerie</span>
            <button
              type="button"
              onClick={() => onOpenLegal("privacy")}
              className="hover:text-ivory-50 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal("terms")}
              className="hover:text-ivory-50 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 uppercase tracking-[0.16em] text-[11px] text-ivory-400 hover:text-champagne-300 transition-colors cursor-pointer group"
          >
            <span>Top</span>
            <span className="w-7 h-7 rounded-full border border-ivory-50/15 flex items-center justify-center group-hover:border-champagne-400/50 transition-colors">
              <ArrowUp
                weight="light"
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
