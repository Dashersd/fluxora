import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  Drop,
  MapPin,
  PenNib,
  Sparkle,
  Timer,
  X,
} from "@phosphor-icons/react";
import { useAtelierBag } from "../../context/AtelierBagContext";
import { FRAGRANCES } from "../../data/fragrances";
import type { Fragrance } from "../../types/fluxora";
import { EditorialImage } from "../motion/EditorialImage";
import { MagneticButton } from "../motion/MagneticButton";

interface FragranceDossierProps {
  fragrance: Fragrance | null;
  onClose: () => void;
  onSelectFragrance: (fragrance: Fragrance) => void;
}

type FormatOption = "discovery" | "50ml" | "100ml";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function parseNumericPrice(priceStr: string): number {
  const num = Number(priceStr.replace(/[^0-9.]/g, ""));
  return Number.isFinite(num) ? num : 250;
}

export function FragranceDossier({
  fragrance,
  onClose,
  onSelectFragrance,
}: FragranceDossierProps) {
  const reduce = useReducedMotion();
  const { addItem, openBag } = useAtelierBag();

  const [selectedFormat, setSelectedFormat] = useState<FormatOption>("50ml");
  const [engraving, setEngraving] = useState("");
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setAddedFeedback(false);
  }, [fragrance?.id, selectedFormat]);

  useEffect(() => {
    if (!fragrance) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [fragrance, onClose]);

  const supportsEngraving = selectedFormat !== "discovery";
  const cleanedEngraving = engraving.trim().toUpperCase();

  const getFormatMeta = (item: Fragrance) => {
    if (selectedFormat === "discovery") {
      return {
        label: "2 ml Discovery Vial",
        priceLabel: "$18 · 2 ml Vial",
        unitPrice: 18,
        kind: "sample" as const,
      };
    }
    if (selectedFormat === "50ml") {
      return {
        label: "50 ml Extrait Flacon",
        priceLabel: `${item.price50ml} · 50 ml`,
        unitPrice: parseNumericPrice(item.price50ml),
        kind: "flacon" as const,
      };
    }
    return {
      label: "100 ml Extrait Flacon",
      priceLabel: `${item.price100ml} · 100 ml`,
      unitPrice: parseNumericPrice(item.price100ml),
      kind: "flacon" as const,
    };
  };

  const handleAddToBag = () => {
    if (!fragrance) return;
    const meta = getFormatMeta(fragrance);
    const activeEngraving = supportsEngraving && cleanedEngraving ? cleanedEngraving : undefined;

    addItem(
      {
        key: `${fragrance.id}-${selectedFormat}-${activeEngraving ?? "plain"}`,
        kind: meta.kind,
        fragranceId: fragrance.id,
        title: fragrance.name,
        subtitle: meta.label,
        unitPrice: meta.unitPrice,
        image: fragrance.image,
        imageToneClass: fragrance.imageToneClass,
        engraving: activeEngraving,
      },
      true
    );

    setAddedFeedback(true);
    onClose();
  };

  const handleOpenCoffret = () => {
    onClose();
    openBag("coffret");
  };

  return (
    <AnimatePresence>
      {fragrance && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          className="fixed inset-0 z-[60] flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian-950/80 backdrop-blur-md"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-2xl h-[100dvh] bg-obsidian-900 border-l border-ivory-50/[0.09] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Top Bar */}
            <div className="shrink-0 px-6 sm:px-8 py-5 border-b border-ivory-50/[0.08] flex items-center justify-between gap-4 bg-obsidian-900/95">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                {FRAGRANCES.map((item) => {
                  const active = item.id === fragrance.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectFragrance(item)}
                      className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 cursor-pointer ${
                        active
                          ? "bg-ivory-50 text-obsidian-950 font-medium"
                          : "bg-ivory-50/[0.04] text-ivory-400 hover:text-ivory-50"
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close fragrance dossier"
                className="w-9 h-9 shrink-0 rounded-full border border-ivory-50/15 bg-ivory-50/[0.04] flex items-center justify-center text-ivory-200 hover:text-ivory-50 hover:border-champagne-400/50 transition-colors cursor-pointer"
              >
                <X weight="light" className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-8 space-y-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={fragrance.id}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                  className="space-y-10"
                >
                  {/* Visual & Summary Split */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-5 space-y-3">
                      <div className="rounded-[24px] p-1.5 bezel-outer">
                        <div className="relative aspect-[4/5] rounded-[18px] overflow-hidden bezel-inner">
                          <EditorialImage
                            src={fragrance.image}
                            alt={fragrance.imageAlt}
                            className={fragrance.imageToneClass}
                            loading="eager"
                          />
                        </div>
                      </div>

                      {/* Live Etched Flacon Plaque Preview (Sits cleanly below image) */}
                      <AnimatePresence>
                        {supportsEngraving && cleanedEngraving && (
                          <motion.div
                            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            className="rounded-[12px] border border-champagne-400/35 bg-gradient-to-r from-obsidian-950 via-obsidian-850 to-obsidian-950 px-4 py-2.5 text-center shadow-[inset_0_1px_0_rgba(230,194,143,0.2)]"
                          >
                            <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-ivory-400">
                              Live Flacon Etching
                            </span>
                            <span className="block font-display italic text-xl tracking-[0.22em] text-champagne-300 mt-0.5 pb-0.5">
                              {cleanedEngraving}
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="sm:col-span-7 space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs uppercase tracking-[0.18em] text-champagne-400">
                          {fragrance.family}
                        </span>
                        <span className="font-mono text-[11px] text-ivory-400 tabular-nums">
                          Batch {fragrance.batchCode}
                        </span>
                      </div>

                      <h2
                        id="dossier-title"
                        className="font-display text-4xl sm:text-5xl font-normal text-ivory-50 leading-[1.08]"
                      >
                        {fragrance.name}
                      </h2>

                      <p className="text-sm text-ivory-200 leading-relaxed font-light">
                        {fragrance.description}
                      </p>

                      <p className="text-xs text-ivory-400 leading-relaxed">
                        {fragrance.story}
                      </p>
                    </div>
                  </div>

                  {/* Key Architectural Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-[12px] bg-obsidian-850 border border-ivory-50/[0.07] p-4 space-y-1.5">
                      <Drop weight="light" className="w-4 h-4 text-champagne-400" />
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-ivory-400">
                        Extract
                      </span>
                      <span className="block font-mono text-xs text-ivory-50 tabular-nums">
                        {fragrance.concentration.split(" ")[0]} Oil
                      </span>
                    </div>

                    <div className="rounded-[12px] bg-obsidian-850 border border-ivory-50/[0.07] p-4 space-y-1.5">
                      <Timer weight="light" className="w-4 h-4 text-champagne-400" />
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-ivory-400">
                        Longevity
                      </span>
                      <span className="block font-mono text-xs text-ivory-50 tabular-nums">
                        {fragrance.longevityHours}
                      </span>
                    </div>

                    <div className="rounded-[12px] bg-obsidian-850 border border-ivory-50/[0.07] p-4 space-y-1.5">
                      <Sparkle weight="light" className="w-4 h-4 text-champagne-400" />
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-ivory-400">
                        Sillage
                      </span>
                      <span className="block text-xs text-ivory-50">
                        {fragrance.sillage}
                      </span>
                    </div>

                    <div className="rounded-[12px] bg-obsidian-850 border border-ivory-50/[0.07] p-4 space-y-1.5">
                      <MapPin weight="light" className="w-4 h-4 text-champagne-400" />
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-ivory-400">
                        Origin
                      </span>
                      <span className="block text-xs text-ivory-50">
                        {fragrance.origin}
                      </span>
                    </div>
                  </div>

                  {/* Olfactory Architecture Breakdown */}
                  <div className="space-y-4">
                    <h3 className="text-xs uppercase tracking-[0.18em] text-ivory-400">
                      Olfactory Composition
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { label: "Top Notes", items: fragrance.pyramid.top },
                        { label: "Heart Notes", items: fragrance.pyramid.heart },
                        { label: "Base Notes", items: fragrance.pyramid.base },
                      ].map((group) => (
                        <div
                          key={group.label}
                          className="rounded-[12px] bg-obsidian-850/80 border border-ivory-50/[0.07] p-4 space-y-2.5"
                        >
                          <span className="block text-[11px] uppercase tracking-[0.16em] text-champagne-400">
                            {group.label}
                          </span>
                          <ul className="space-y-1.5">
                            {group.items.map((note) => (
                              <li key={note} className="text-sm text-ivory-200 font-light">
                                {note}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Format, Engraving & Allocation Configurator */}
                  <div className="rounded-[24px] p-1.5 bezel-outer">
                    <div className="rounded-[18px] bezel-inner p-6 space-y-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h3 className="font-display text-2xl text-ivory-50 font-normal">
                            Configure Allocation
                          </h3>
                          <p className="text-xs text-ivory-400 mt-1">
                            Hand-filled in Grasse and added directly to your Atelier Bag.
                          </p>
                        </div>
                        <span className="font-mono text-sm text-champagne-300 tabular-nums">
                          {getFormatMeta(fragrance).priceLabel}
                        </span>
                      </div>

                      {/* Format Selector */}
                      <div
                        role="radiogroup"
                        aria-label="Bottle format"
                        className="grid grid-cols-3 gap-2 p-1 rounded-full bg-obsidian-950 border border-ivory-50/[0.08]"
                      >
                        {(
                          [
                            { id: "discovery", label: "2 ml Sample" },
                            { id: "50ml", label: "50 ml Flacon" },
                            { id: "100ml", label: "100 ml Flacon" },
                          ] as const
                        ).map((option) => {
                          const isSelected = selectedFormat === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() => setSelectedFormat(option.id)}
                              className={`relative py-2.5 px-3 rounded-full text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                                isSelected
                                  ? "text-obsidian-950 font-medium"
                                  : "text-ivory-400 hover:text-ivory-50"
                              }`}
                            >
                              {isSelected && (
                                <motion.span
                                  layoutId="dossier-format-pill"
                                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                  className="absolute inset-0 rounded-full bg-ivory-50"
                                />
                              )}
                              <span className="relative z-10">{option.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Live Flacon Engraving Field (50 ml / 100 ml) */}
                      <AnimatePresence initial={false}>
                        {supportsEngraving && (
                          <motion.div
                            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pt-1 flex flex-col gap-2">
                              <div className="flex items-center justify-between">
                                <label
                                  htmlFor="flacon-engraving"
                                  className="inline-flex items-center gap-2 text-xs text-ivory-200 font-medium"
                                >
                                  <PenNib weight="light" className="w-3.5 h-3.5 text-champagne-400" />
                                  <span>Complimentary glass engraving (optional)</span>
                                </label>
                                <span className="font-mono text-[10px] text-ivory-400 tabular-nums">
                                  {engraving.length}/10
                                </span>
                              </div>
                              <input
                                id="flacon-engraving"
                                type="text"
                                maxLength={10}
                                value={engraving}
                                onChange={(e) =>
                                  setEngraving(
                                    e.target.value.replace(/[^a-zA-Z0-9.& -]/g, "")
                                  )
                                }
                                placeholder="C.L. or 2026"
                                className="w-full rounded-[12px] bg-obsidian-950 border border-ivory-50/15 px-4 py-3 text-sm tracking-[0.14em] uppercase text-ivory-50 placeholder:text-ivory-600 focus:border-champagne-400 transition-colors"
                              />
                              <p className="text-xs text-ivory-400">
                                Hand-etched in champagne leaf onto the lower collar before wax sealing.
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Actions */}
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                        <MagneticButton
                          variant="primary"
                          onClick={handleAddToBag}
                          className="w-full sm:w-auto"
                        >
                          {addedFeedback ? (
                            <span className="inline-flex items-center gap-2">
                              <Check weight="light" className="w-4 h-4" />
                              Added to Bag
                            </span>
                          ) : (
                            "Add to Atelier Bag"
                          )}
                        </MagneticButton>

                        <button
                          type="button"
                          onClick={handleOpenCoffret}
                          className="text-xs uppercase tracking-[0.16em] text-champagne-300 hover:text-ivory-50 transition-colors cursor-pointer py-2"
                        >
                          Build 4-Vial Coffret
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
