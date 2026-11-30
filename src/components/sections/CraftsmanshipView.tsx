import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Clock,
  Compass,
  Flask,
  Pause,
  Play,
  ThermometerSimple,
} from "@phosphor-icons/react";
import {
  ATELIER_METRICS,
  DISTILLATION_STAGES,
  SOURCING_ORIGINS,
} from "../../data/craftsmanship";
import { RevealBlock, RevealMask } from "../motion/RevealText";
import { SourcingOriginMap } from "../visuals/SourcingOriginMap";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CraftsmanshipView() {
  const reduce = useReducedMotion();
  const extractionVideoRef = useRef<HTMLVideoElement>(null);

  const [activeOriginId, setActiveOriginId] = useState(SOURCING_ORIGINS[0].id);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);

  useEffect(() => {
    const video = extractionVideoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.play().catch(() => {
      // Poster gracefully displayed if autoplay is deferred.
    });
  }, []);

  useEffect(() => {
    if (reduce || !autoAdvance) return;
    const timer = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % DISTILLATION_STAGES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [reduce, autoAdvance]);

  const currentOrigin =
    SOURCING_ORIGINS.find((item) => item.id === activeOriginId) ??
    SOURCING_ORIGINS[0];

  const currentStage = DISTILLATION_STAGES[activeStageIdx];
  const progressRatio = activeStageIdx / (DISTILLATION_STAGES.length - 1);

  return (
    <div className="w-full pt-28 sm:pt-32 pb-24">
      {/* SECTION 1: THE ATELIER SPLIT HERO */}
      <section className="relative w-full px-6 pb-28 lg:pb-36">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-8">
            <RevealMask delay={0.04} duration={0.7}>
              <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-champagne-400">
                The Grasse Atelier
              </span>
            </RevealMask>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-normal text-ivory-50 leading-[1.08] text-balance">
              <RevealMask delay={0.12} duration={0.85}>
                <span className="block">Zero Synthetic Shortcuts.</span>
              </RevealMask>
              <RevealMask delay={0.22} duration={0.9}>
                <span className="block italic font-light text-champagne-300 pb-1">
                  Pure Botanical Matrix.
                </span>
              </RevealMask>
            </h1>

            <p className="text-base sm:text-lg text-ivory-400 font-light leading-relaxed max-w-[50ch]">
              Our extractions begin before sunrise. Traceable Madagascar vetiver
              and cured Florentine orris root are pressed cold and matured inside
              charred oak before every crystal flacon is hand-poured and sealed
              with black wax.
            </p>

            {/* Tabular Atelier Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-ivory-50/[0.08]">
              {ATELIER_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <span className="block font-display text-3xl sm:text-4xl text-ivory-50 font-normal tabular-nums">
                    {metric.value}
                  </span>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-ivory-400">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Double-Bezel Video Showcase */}
          <RevealBlock delay={0.18} className="lg:col-span-6">
            <div className="rounded-[24px] p-1.5 bezel-outer">
              <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden bezel-inner group">
                <video
                  ref={extractionVideoRef}
                  src="https://res.cloudinary.com/dnaqcoofz/video/upload/v1782269815/Perfume_bottle_reveal_black_back__202606241056_qwgx9a.mp4"
                  poster="/oud_imperial.png"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/60 via-transparent to-transparent"
                />
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* SECTION 2: GLOBAL SOURCING LEDGER */}
      <section className="relative w-full px-6 py-28 lg:py-36 border-t border-ivory-50/[0.07] bg-obsidian-900/45">
        <div className="max-w-[1360px] mx-auto space-y-14">
          <RevealBlock className="max-w-xl space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl text-ivory-50 font-normal leading-[1.1]">
              Global Sourcing Ledger
            </h2>
            <p className="text-base text-ivory-400 font-light leading-relaxed">
              Every raw botanical is purchased directly from multi-generational
              growers and distilled at peak seasonal potency.
            </p>
          </RevealBlock>

          {/* Animated Geodesic Sourcing Route Map */}
          <SourcingOriginMap
            activeOriginId={activeOriginId}
            onSelectOrigin={setActiveOriginId}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Origin Selector Column */}
            <div className="lg:col-span-4 flex flex-col border-t border-ivory-50/[0.08]">
              {SOURCING_ORIGINS.map((origin) => {
                const isSelected = origin.id === activeOriginId;
                return (
                  <button
                    key={origin.id}
                    type="button"
                    onClick={() => setActiveOriginId(origin.id)}
                    className={`relative text-left py-6 px-5 border-b border-ivory-50/[0.08] transition-colors duration-400 cursor-pointer group ${
                      isSelected
                        ? "text-ivory-50"
                        : "text-ivory-400 hover:text-ivory-200"
                    }`}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="sourcing-active-bg"
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                        className="absolute inset-0 bg-ivory-50/[0.04] border-l-2 border-champagne-400 pointer-events-none"
                      />
                    )}
                    <div className="relative z-10 flex items-baseline justify-between gap-4">
                      <div>
                        <span className="block font-display text-2xl sm:text-3xl font-normal">
                          {origin.region}
                        </span>
                        <span className="block mt-1 text-[11px] uppercase tracking-[0.16em] text-champagne-400/90">
                          {origin.crop}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-ivory-600 tabular-nums">
                        {origin.yieldRate}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Botanical Specimen Card */}
            <div className="lg:col-span-8 rounded-[24px] p-1.5 bezel-outer flex">
              <div className="relative w-full rounded-[18px] bezel-inner p-8 sm:p-12 lg:p-14 flex flex-col justify-between overflow-hidden min-h-[420px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`glow-${currentOrigin.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9 }}
                    style={{ background: currentOrigin.ambientGlow }}
                    className="pointer-events-none absolute inset-0"
                  />
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentOrigin.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="relative z-10 flex flex-col h-full justify-between gap-10"
                  >
                    <div className="space-y-6">
                      <div className="flex items-center justify-between gap-4">
                        <div className="w-12 h-12 rounded-full border border-ivory-50/15 bg-obsidian-850 flex items-center justify-center text-champagne-300">
                          <motion.div
                            animate={reduce ? undefined : { rotate: 360 }}
                            transition={{
                              duration: 30,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          >
                            <Compass weight="light" className="w-5 h-5" />
                          </motion.div>
                        </div>

                        <span className="font-mono text-xs text-ivory-400 tabular-nums">
                          {currentOrigin.coordinates}
                        </span>
                      </div>

                      <h3 className="font-display text-4xl sm:text-5xl text-ivory-50 font-normal">
                        {currentOrigin.title}
                      </h3>

                      <p className="text-base text-ivory-200/90 font-light leading-relaxed max-w-[54ch]">
                        {currentOrigin.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-7 border-t border-ivory-50/[0.08]">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory-400 mb-1.5">
                          Extraction
                        </span>
                        <span className="text-sm text-ivory-50">
                          {currentOrigin.extractionMethod}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory-400 mb-1.5">
                          Yield Ratio
                        </span>
                        <span className="font-mono text-sm text-champagne-300 tabular-nums">
                          {currentOrigin.yieldRate}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory-400 mb-1.5">
                          Harvest Window
                        </span>
                        <span className="text-sm text-ivory-50">
                          {currentOrigin.harvestWindow}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DISTILLATION TIMELINE */}
      <section className="relative w-full px-6 py-28 lg:py-36 border-t border-ivory-50/[0.07] bg-obsidian-950">
        <div className="max-w-[1360px] mx-auto space-y-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <RevealBlock className="space-y-4">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ivory-50 font-normal leading-[1.1]">
                From Soil to Skin
              </h2>
              <p className="text-base text-ivory-400 font-light max-w-[46ch]">
                Four unhurried stages govern every numbered release leaving our
                atelier.
              </p>
            </RevealBlock>

            <button
              type="button"
              onClick={() => setAutoAdvance((prev) => !prev)}
              className="self-start sm:self-auto inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-ivory-50/15 bg-obsidian-900 text-xs uppercase tracking-[0.16em] text-ivory-200 hover:border-champagne-400/50 transition-colors cursor-pointer"
            >
              {autoAdvance ? (
                <>
                  <Pause weight="light" className="w-3.5 h-3.5 text-champagne-400" />
                  <span>Pause Sequence</span>
                </>
              ) : (
                <>
                  <Play weight="light" className="w-3.5 h-3.5 text-champagne-400" />
                  <span>Resume Sequence</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Timeline Rail */}
          <div className="relative pt-2 pb-8">
            <div
              aria-hidden="true"
              className="absolute left-4 right-4 top-6 h-[1px] bg-ivory-50/[0.1]"
            />
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ scaleX: progressRatio }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="absolute left-4 right-4 top-6 h-[1.5px] origin-left bg-champagne-400"
            />

            <div className="relative z-10 grid grid-cols-4 gap-2">
              {DISTILLATION_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                const isPassed = idx < activeStageIdx;
                return (
                  <button
                    key={stage.stepNumber}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className="flex flex-col items-center gap-4 group cursor-pointer"
                  >
                    <span className="relative w-8 h-8 rounded-full flex items-center justify-center bg-obsidian-950">
                      {isActive && !reduce && (
                        <motion.span
                          animate={{ scale: [1, 1.8], opacity: [0.45, 0] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                          className="absolute inset-1 rounded-full bg-champagne-400/40"
                        />
                      )}
                      <span
                        className={`w-3.5 h-3.5 rounded-full transition-all duration-500 ${
                          isActive
                            ? "bg-champagne-400 scale-110"
                            : isPassed
                              ? "bg-ivory-200/70"
                              : "bg-obsidian-900 border border-ivory-50/25 group-hover:border-champagne-400/60"
                        }`}
                      />
                    </span>

                    <span
                      className={`text-[11px] uppercase tracking-[0.16em] text-center transition-colors ${
                        isActive
                          ? "text-ivory-50 font-medium"
                          : "text-ivory-400 group-hover:text-ivory-200"
                      }`}
                    >
                      {stage.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage Readout Panel */}
          <div className="rounded-[24px] p-1.5 bezel-outer">
            <div className="rounded-[18px] bezel-inner p-8 sm:p-12 lg:p-16 min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.stepNumber}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                  <div className="lg:col-span-8 space-y-5">
                    <span className="font-mono text-xs uppercase text-champagne-400 tracking-[0.2em]">
                      {currentStage.shortLabel}
                    </span>
                    <h3 className="font-display text-3xl sm:text-5xl text-ivory-50 font-normal">
                      {currentStage.title}
                    </h3>
                    <p className="text-base text-ivory-200/85 font-light leading-relaxed max-w-[58ch]">
                      {currentStage.description}
                    </p>
                  </div>

                  <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-ivory-50/[0.08] pt-8 lg:pt-0 lg:pl-10 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
                    <div className="flex items-start gap-3.5">
                      <ThermometerSimple
                        weight="light"
                        className="w-5 h-5 text-champagne-400 mt-0.5 shrink-0"
                      />
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory-400">
                          Temperature
                        </span>
                        <span className="font-mono text-lg text-ivory-50 tabular-nums">
                          {currentStage.temperature}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Clock
                        weight="light"
                        className="w-5 h-5 text-champagne-400 mt-0.5 shrink-0"
                      />
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory-400">
                          Duration
                        </span>
                        <span className="font-mono text-lg text-ivory-50 tabular-nums">
                          {currentStage.duration}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Flask
                        weight="light"
                        className="w-5 h-5 text-champagne-400 mt-0.5 shrink-0"
                      />
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory-400">
                          Vessel
                        </span>
                        <span className="text-base text-ivory-50 font-light">
                          {currentStage.vessel}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
