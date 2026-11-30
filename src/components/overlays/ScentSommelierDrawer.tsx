import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import { useAtelierBag } from "../../context/AtelierBagContext";
import { FRAGRANCES } from "../../data/fragrances";
import type { Fragrance } from "../../types/fluxora";
import {
  SOMMELIER_OPTIONS,
  computeAtelierRecommendation,
  type AtmosphereOption,
  type MaterialAffinityOption,
  type PresenceOption,
  type SommelierRecommendation,
} from "../../utils/sommelierEngine";
import { EditorialImage } from "../motion/EditorialImage";
import { MagneticButton } from "../motion/MagneticButton";

interface ScentSommelierDrawerProps {
  open: boolean;
  onClose: () => void;
  onInspectFragrance: (fragrance: Fragrance) => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScentSommelierDrawer({
  open,
  onClose,
  onInspectFragrance,
}: ScentSommelierDrawerProps) {
  const reduce = useReducedMotion();
  const { addItem } = useAtelierBag();

  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [atmosphere, setAtmosphere] = useState<AtmosphereOption>("nocturnal-library");
  const [materialAffinity, setMaterialAffinity] =
    useState<MaterialAffinityOption>("charred-woods");
  const [presence, setPresence] = useState<PresenceOption>("measured");
  const [memoryNote, setMemoryNote] = useState("");
  const [phase, setPhase] = useState<"consult" | "distilling" | "result">("consult");
  const [result, setResult] = useState<SommelierRecommendation | null>(null);
  const [addedDuo, setAddedDuo] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleComposeFormula = async () => {
    setPhase("distilling");
    setAddedDuo(false);
    const payload = {
      atmosphere,
      materialAffinity,
      presence,
      memoryNote: memoryNote.trim(),
    };

    const minDelay = new Promise((resolve) => window.setTimeout(resolve, 900));

    try {
      const [res] = await Promise.all([
        fetch("/api/sommelier", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }),
        minDelay,
      ]);

      if (res.ok) {
        const data = (await res.json()) as SommelierRecommendation;
        setResult(data);
      } else {
        setResult(computeAtelierRecommendation(payload));
      }
    } catch {
      await minDelay;
      setResult(computeAtelierRecommendation(payload));
    }

    setPhase("result");
  };

  const handleReset = () => {
    setStep(0);
    setPhase("consult");
    setResult(null);
    setAddedDuo(false);
  };

  const primaryFragrance = result
    ? FRAGRANCES.find((f) => f.id === result.primaryFragranceId) ?? FRAGRANCES[0]
    : null;
  const layeringFragrance = result
    ? FRAGRANCES.find((f) => f.id === result.layeringFragranceId) ?? FRAGRANCES[1]
    : null;

  const handleAddLayeringDuo = () => {
    if (!primaryFragrance || !layeringFragrance) return;
    addItem(
      {
        key: `${primaryFragrance.id}-discovery-plain`,
        kind: "sample",
        fragranceId: primaryFragrance.id,
        title: primaryFragrance.name,
        subtitle: "2 ml Discovery Vial (Primary)",
        unitPrice: 17,
        image: primaryFragrance.image,
        imageToneClass: primaryFragrance.imageToneClass,
      },
      false
    );
    addItem(
      {
        key: `${layeringFragrance.id}-discovery-layer`,
        kind: "sample",
        fragranceId: layeringFragrance.id,
        title: layeringFragrance.name,
        subtitle: "2 ml Discovery Vial (Layering Pair)",
        unitPrice: 17,
        image: layeringFragrance.image,
        imageToneClass: layeringFragrance.imageToneClass,
      },
      true
    );
    setAddedDuo(true);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sommelier-title"
          className="fixed inset-0 z-[60] flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian-950/82 backdrop-blur-md"
          />

          <motion.aside
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-2xl h-[100dvh] bg-obsidian-900 border-l border-ivory-50/[0.09] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="shrink-0 px-6 sm:px-8 py-5 border-b border-ivory-50/[0.08] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Sparkle weight="light" className="w-4 h-4 text-champagne-400" />
                <h2
                  id="sommelier-title"
                  className="font-display text-3xl text-ivory-50 font-normal"
                >
                  Private Scent Sommelier
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close scent sommelier"
                className="w-9 h-9 rounded-full border border-ivory-50/15 bg-ivory-50/[0.04] flex items-center justify-center text-ivory-200 hover:text-ivory-50 hover:border-champagne-400/50 transition-colors cursor-pointer"
              >
                <X weight="light" className="w-4 h-4" />
              </button>
            </div>

            {/* Subtle Step Progress Rail */}
            {phase === "consult" && (
              <div className="shrink-0 h-[2px] w-full bg-ivory-50/[0.07]">
                <motion.div
                  initial={false}
                  animate={{ scaleX: (step + 1) / 4 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className="h-full origin-left bg-champagne-400"
                />
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-8">
              <AnimatePresence mode="wait">
                {phase === "consult" && (
                  <motion.div
                    key={`step-${step}`}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="space-y-8"
                  >
                    {step === 0 && (
                      <>
                        <div className="space-y-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-400">
                            Atmosphere
                          </span>
                          <h3 className="font-display text-3xl sm:text-4xl text-ivory-50 font-normal">
                            Which room feels closest to your evening?
                          </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {SOMMELIER_OPTIONS.atmospheres.map((opt) => {
                            const selected = atmosphere === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  setAtmosphere(opt.id);
                                  setStep(1);
                                }}
                                className={`text-left rounded-[18px] p-6 border transition-all duration-300 cursor-pointer ${
                                  selected
                                    ? "border-champagne-400/55 bg-obsidian-850"
                                    : "border-ivory-50/[0.08] bg-obsidian-950/60 hover:border-ivory-50/25"
                                }`}
                              >
                                <span className="block font-display text-2xl text-ivory-50 mb-2">
                                  {opt.label}
                                </span>
                                <span className="block text-xs text-ivory-400 leading-relaxed font-light">
                                  {opt.detail}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}

                    {step === 1 && (
                      <>
                        <div className="space-y-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-400">
                            Raw Material Affinity
                          </span>
                          <h3 className="font-display text-3xl sm:text-4xl text-ivory-50 font-normal">
                            Which raw botanical family draws you first?
                          </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {SOMMELIER_OPTIONS.materials.map((opt) => {
                            const selected = materialAffinity === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  setMaterialAffinity(opt.id);
                                  setStep(2);
                                }}
                                className={`text-left rounded-[18px] p-6 border transition-all duration-300 cursor-pointer ${
                                  selected
                                    ? "border-champagne-400/55 bg-obsidian-850"
                                    : "border-ivory-50/[0.08] bg-obsidian-950/60 hover:border-ivory-50/25"
                                }`}
                              >
                                <span className="block font-display text-2xl text-ivory-50 mb-2">
                                  {opt.label}
                                </span>
                                <span className="block text-xs text-ivory-400 leading-relaxed font-light">
                                  {opt.detail}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <div className="space-y-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-400">
                            Sillage & Presence
                          </span>
                          <h3 className="font-display text-3xl sm:text-4xl text-ivory-50 font-normal">
                            How closely should your signature sit on skin?
                          </h3>
                        </div>

                        <div className="flex flex-col gap-4">
                          {SOMMELIER_OPTIONS.presences.map((opt) => {
                            const selected = presence === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  setPresence(opt.id);
                                  setStep(3);
                                }}
                                className={`text-left rounded-[18px] p-6 border transition-all duration-300 cursor-pointer ${
                                  selected
                                    ? "border-champagne-400/55 bg-obsidian-850"
                                    : "border-ivory-50/[0.08] bg-obsidian-950/60 hover:border-ivory-50/25"
                                }`}
                              >
                                <span className="block font-display text-2xl text-ivory-50 mb-1.5">
                                  {opt.label}
                                </span>
                                <span className="block text-xs text-ivory-400 leading-relaxed font-light">
                                  {opt.detail}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}

                    {step === 3 && (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-400">
                            Personal Memory Cue
                          </span>
                          <h3 className="font-display text-3xl sm:text-4xl text-ivory-50 font-normal">
                            Describe a scene, weather, or texture you love.
                          </h3>
                        </div>

                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="sommelier-memory"
                            className="text-xs text-ivory-200 font-medium"
                          >
                            Sensory note (optional)
                          </label>
                          <textarea
                            id="sommelier-memory"
                            rows={4}
                            maxLength={220}
                            value={memoryNote}
                            onChange={(e) => setMemoryNote(e.target.value)}
                            placeholder="Cold rain on cedar wood, black tea steam, and crisp wool on a quiet November night."
                            className="w-full rounded-[14px] bg-obsidian-950 border border-ivory-50/15 px-4 py-3.5 text-sm text-ivory-50 placeholder:text-ivory-600 focus:border-champagne-400 resize-none leading-relaxed"
                          />
                          <p className="text-xs text-ivory-400">
                            Our sommelier weighs your selections and personal cue to pair a primary extrait with a layering companion.
                          </p>
                        </div>

                        <div className="pt-2">
                          <MagneticButton
                            variant="primary"
                            onClick={handleComposeFormula}
                            className="w-full sm:w-auto"
                          >
                            Compose Private Formula
                          </MagneticButton>
                        </div>
                      </div>
                    )}

                    {/* Navigation Footer for Consultation Steps */}
                    <div className="pt-6 border-t border-ivory-50/[0.08] flex items-center justify-between">
                      {step > 0 ? (
                        <button
                          type="button"
                          onClick={() => setStep((prev) => (prev - 1) as 0 | 1 | 2 | 3)}
                          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ivory-400 hover:text-ivory-50 cursor-pointer"
                        >
                          <ArrowLeft weight="light" className="w-4 h-4" />
                          <span>Previous</span>
                        </button>
                      ) : (
                        <span className="font-mono text-[11px] text-ivory-600 tabular-nums">
                          4 Questions
                        </span>
                      )}

                      {step < 3 && (
                        <button
                          type="button"
                          onClick={() => setStep((prev) => (prev + 1) as 0 | 1 | 2 | 3)}
                          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-champagne-300 hover:text-ivory-50 cursor-pointer"
                        >
                          <span>Continue</span>
                          <ArrowRight weight="light" className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}

                {phase === "distilling" && (
                  <motion.div
                    key="distilling"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="min-h-[420px] flex flex-col items-center justify-center text-center space-y-8"
                  >
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      <motion.div
                        animate={reduce ? undefined : { scale: [0.9, 1.15, 0.9], opacity: [0.3, 0.75, 0.3] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0 rounded-full border border-champagne-400/40"
                      />
                      <motion.div
                        animate={reduce ? undefined : { rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-4 rounded-full border border-dashed border-ivory-50/25"
                      />
                      <Sparkle weight="light" className="w-6 h-6 text-champagne-300" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-3xl text-ivory-50 font-normal">
                        Consulting the Grasse Organ
                      </h3>
                      <p className="text-sm text-ivory-400 font-light">
                        Balancing volatility, resin fixatives, and layering ratios...
                      </p>
                    </div>
                  </motion.div>
                )}

                {phase === "result" && result && primaryFragrance && layeringFragrance && (
                  <motion.div
                    key="result"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    className="space-y-8"
                  >
                    {/* Formula Prescription Card */}
                    <div className="rounded-[24px] p-1.5 bezel-outer">
                      <div className="rounded-[18px] bezel-inner p-6 sm:p-8 space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory-50/[0.08] pb-4">
                          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne-400 tabular-nums">
                            {result.batchReference}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-400">
                            {result.source === "gemini"
                              ? "Gemini Atelier Sommelier"
                              : "Grasse Olfactory Matrix"}
                          </span>
                        </div>

                        <div className="space-y-3">
                          <h3 className="font-display text-4xl sm:text-5xl text-ivory-50 font-normal leading-[1.1]">
                            {result.formulaTitle}
                          </h3>
                          <p className="text-base text-ivory-200/90 font-light leading-relaxed">
                            {result.perfumerNote}
                          </p>
                        </div>

                        {/* Paired Extraits */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                          {[
                            { role: "Primary Extrait", item: primaryFragrance },
                            { role: "Layering Companion", item: layeringFragrance },
                          ].map(({ role, item }) => (
                            <button
                              key={`${role}-${item.id}`}
                              type="button"
                              onClick={() => {
                                onClose();
                                onInspectFragrance(item);
                              }}
                              className="group text-left rounded-[16px] border border-ivory-50/[0.08] bg-obsidian-950/75 hover:border-champagne-400/50 p-4 flex items-center gap-4 transition-colors cursor-pointer"
                            >
                              <div className="w-16 h-20 rounded-[10px] overflow-hidden shrink-0">
                                <EditorialImage
                                  src={item.image}
                                  alt={item.imageAlt}
                                  className={item.imageToneClass}
                                />
                              </div>
                              <div className="min-w-0">
                                <span className="block text-[10px] uppercase tracking-[0.16em] text-champagne-400">
                                  {role}
                                </span>
                                <span className="block font-display text-2xl text-ivory-50 group-hover:text-champagne-300 transition-colors">
                                  {item.name}
                                </span>
                                <span className="block text-xs text-ivory-400 mt-0.5">
                                  {item.family}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>

                        {/* Ritual & Wear Window */}
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 pt-5 border-t border-ivory-50/[0.08]">
                          <div className="sm:col-span-8 space-y-1.5">
                            <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory-400">
                              Application Ritual
                            </span>
                            <p className="text-sm text-ivory-200 font-light leading-relaxed">
                              {result.layeringRitual}
                            </p>
                          </div>
                          <div className="sm:col-span-4 space-y-1.5">
                            <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory-400">
                              Wear Window
                            </span>
                            <p className="text-sm text-champagne-300 font-light">
                              {result.wearWindow}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <MagneticButton
                        variant="primary"
                        onClick={handleAddLayeringDuo}
                        className="w-full sm:w-auto"
                      >
                        {addedDuo ? (
                          <span className="inline-flex items-center gap-2">
                            <Check weight="light" className="w-4 h-4" />
                            Added Duo to Bag
                          </span>
                        ) : (
                          "Add Layering Duo ($34)"
                        )}
                      </MagneticButton>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-xs uppercase tracking-[0.16em] text-ivory-400 hover:text-ivory-50 transition-colors cursor-pointer py-2"
                      >
                        New Consultation
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
