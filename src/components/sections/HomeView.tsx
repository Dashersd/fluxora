import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Drop,
  FlowerLotus,
  Sparkle,
  Wind,
} from "@phosphor-icons/react";
import {
  AURA_PROFILES,
  FRAGRANCES,
  OLFACTORY_PYRAMID,
  SIGNATURE_FRAGRANCES,
} from "../../data/fragrances";
import type { AuraKey, Fragrance, NavTabId } from "../../types/fluxora";
import { EditorialImage } from "../motion/EditorialImage";
import { MagneticButton } from "../motion/MagneticButton";
import { RevealBlock, RevealMask } from "../motion/RevealText";
import { SpotlightCard } from "../motion/SpotlightCard";
import { FluidSmokeCanvas } from "../visuals/FluidSmokeCanvas";

interface HomeViewProps {
  onSelectFragrance: (fragrance: Fragrance) => void;
  onNavigateTab: (tab: NavTabId) => void;
  onOpenSommelier: () => void;
  onOpenCoffret: () => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HomeView({
  onSelectFragrance,
  onNavigateTab,
  onOpenSommelier,
  onOpenCoffret,
}: HomeViewProps) {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const pyramidRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeAura, setActiveAura] = useState<AuraKey>("woody");
  const [auraLocked, setAuraLocked] = useState(false);
  const [isHoveringAura, setIsHoveringAura] = useState(false);

  // Subtle Hero Video Parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const videoY = useTransform(heroScroll, [0, 1], [0, 72]);
  const videoOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.3]);

  // Olfactory Pyramid Scroll-Linked Spine
  const { scrollYProgress: pyramidScroll } = useScroll({
    target: pyramidRef,
    offset: ["start 75%", "end 65%"],
  });
  const spineScaleY = useSpring(pyramidScroll, {
    stiffness: 140,
    damping: 26,
  });

  // Autoplay video reliably with muted inline attributes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    const tryPlay = () => {
      video.play().catch(() => {
        // Browsers may block autoplay until first interaction; poster stays crisp.
      });
    };

    tryPlay();

    const onInteract = () => {
      if (video.paused) tryPlay();
      window.removeEventListener("pointerdown", onInteract);
    };
    window.addEventListener("pointerdown", onInteract, { passive: true });
    return () => window.removeEventListener("pointerdown", onInteract);
  }, []);

  // Gentle Aura Auto-Cycle unless user interacts or reduced motion is enabled
  useEffect(() => {
    if (reduce || auraLocked || isHoveringAura) return;
    const order: AuraKey[] = ["woody", "floral", "fresh", "spicy"];
    const timer = window.setInterval(() => {
      setActiveAura((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 4400);
    return () => window.clearInterval(timer);
  }, [reduce, auraLocked, isHoveringAura]);

  const currentAura =
    AURA_PROFILES.find((item) => item.id === activeAura) ?? AURA_PROFILES[0];

  const matchedFragrance =
    FRAGRANCES.find((f) => f.id === currentAura.fragranceId) ?? FRAGRANCES[0];

  const scrollToCollection = () => {
    const target = document.getElementById("signature-collection");
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const pyramidIcons = {
    top: Wind,
    heart: FlowerLotus,
    base: Drop,
  };

  return (
    <div className="w-full">
      {/* SECTION 1: ASYMMETRIC SPLIT HERO WITH ATMOSPHERIC SMOKE VIDEO */}
      <section
        ref={heroRef}
        className="relative min-h-[100dvh] w-full flex items-center overflow-hidden pt-24 pb-16 ambient-obsidian-hero"
      >
        {/* Atmospheric Right-Aligned Smoke Bottle Video (Seamless Keyed Blend) */}
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { y: videoY, opacity: videoOpacity }}
          className="pointer-events-none absolute right-0 top-[10dvh] w-full md:w-[54%] lg:w-[50%] h-[76dvh] md:h-[84dvh] lg:right-4 z-0 overflow-hidden mix-blend-screen hero-video-blend-mask"
        >
          <video
            ref={videoRef}
            src="https://res.cloudinary.com/dnaqcoofz/video/upload/q_auto/f_auto/v1781758941/Perfume_bottle_with_rising_smoke_202606181301_hb0wdi.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain scale-[1.06] brightness-[0.96] contrast-[1.14] saturate-[1.15]"
          />
        </motion.div>

        {/* Mobile Readability Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian-950/85 via-obsidian-950/40 to-transparent md:hidden z-[1]"
        />

        {/* Hero Copy Stack (Strictly <= 4 Text Elements, Fits Viewport Cleanly) */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6">
          <div className="max-w-2xl flex flex-col items-start">
            <RevealMask delay={0.05} duration={0.7}>
              <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-champagne-400 mb-6">
                Grasse Haute Parfumerie
              </span>
            </RevealMask>

            <h1 className="font-display text-ivory-50 text-5xl sm:text-6xl lg:text-[5.25rem] font-normal tracking-tight leading-[1.08] text-balance">
              <RevealMask delay={0.14} duration={0.9}>
                <span className="block pb-1">
                  <span className="italic font-light text-ivory-200 pr-3">
                    Liquid
                  </span>
                  Smoke
                </span>
              </RevealMask>
              <RevealMask delay={0.24} duration={0.95}>
                <span className="block pb-1">
                  Haute{" "}
                  <span className="italic font-light text-champagne-300">
                    Parfumerie
                  </span>
                </span>
              </RevealMask>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.4, ease: EDITORIAL_EASE }}
              className="mt-7 text-base sm:text-lg text-ivory-400 font-light leading-relaxed max-w-[44ch]"
            >
              Small-batch botanical extraits cold-pressed at dawn and aged six
              months inside dark charred oak.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.52, ease: EDITORIAL_EASE }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <MagneticButton variant="primary" onClick={scrollToCollection}>
                Explore Collection
              </MagneticButton>

              <button
                type="button"
                onClick={() => onNavigateTab("Craftsmanship")}
                className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-ivory-200 hover:text-champagne-300 transition-colors duration-400 py-3 px-2 cursor-pointer"
              >
                <span>Enter the Atelier</span>
                <ArrowRight
                  weight="light"
                  className="w-4 h-4 transition-transform duration-400 group-hover:translate-x-1"
                />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SIGNATURE COLLECTION (ASYMMETRIC STAGGERED GALLERY) */}
      <section
        id="signature-collection"
        className="relative w-full py-28 lg:py-36 px-6 border-t border-ivory-50/[0.07] bg-obsidian-950"
      >
        <div className="max-w-[1360px] mx-auto">
          <RevealBlock className="max-w-2xl mb-16 lg:mb-24 space-y-5">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-ivory-50 leading-[1.1] text-balance">
              The Signature Collection
            </h2>
            <p className="text-base sm:text-lg text-ivory-400 font-light leading-relaxed max-w-[54ch]">
              Three pillars of botanical extraction. Select any flacon to open
              its full olfactory dossier and reserve a sample vial.
            </p>
          </RevealBlock>

          {/* Staggered Asymmetric 12-Col Grid (Breaks 3-Equal-Card Cliché) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
            {SIGNATURE_FRAGRANCES.map((fragrance, index) => {
              const gridPlacement =
                index === 0
                  ? "md:col-span-5 md:mt-20"
                  : index === 1
                    ? "md:col-span-6 md:col-start-7"
                    : "md:col-span-6 md:col-start-4 md:-mt-8";

              return (
                <RevealBlock
                  key={fragrance.id}
                  delay={index * 0.1}
                  className={gridPlacement}
                >
                  <SpotlightCard
                    tilt
                    asButton
                    onClick={() => onSelectFragrance(fragrance)}
                    ariaLabel={`Inspect ${fragrance.name} dossier`}
                  >
                    <div className="p-6 sm:p-8 flex flex-col">
                      <div
                        className={`w-full ${fragrance.aspectClass} rounded-[14px] overflow-hidden mb-7 bg-obsidian-950`}
                      >
                        <EditorialImage
                          src={fragrance.image}
                          alt={fragrance.imageAlt}
                          className="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      </div>

                      <div className="flex items-baseline justify-between gap-4 mb-2">
                        <h3 className="font-display text-3xl sm:text-4xl text-ivory-50 font-normal">
                          {fragrance.name}
                        </h3>
                        <span className="font-mono text-xs text-champagne-300 tabular-nums shrink-0">
                          {fragrance.price50ml}
                        </span>
                      </div>

                      <p className="text-xs uppercase tracking-[0.18em] text-champagne-400 mb-4">
                        {fragrance.family}
                      </p>

                      <p className="text-sm text-ivory-400 font-light leading-relaxed mb-7">
                        {fragrance.tagline}
                      </p>

                      <div className="mt-auto pt-5 border-t border-ivory-50/[0.08] flex items-center justify-between gap-3 text-[11px] text-ivory-400">
                        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em]">
                          <span>{fragrance.pyramid.top[0]}</span>
                          <span className="text-ivory-600">/</span>
                          <span>{fragrance.pyramid.heart[0]}</span>
                          <span className="text-ivory-600">/</span>
                          <span>{fragrance.pyramid.base[0]}</span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-champagne-300 uppercase tracking-[0.14em] text-[10px] shrink-0">
                          <span>Dossier</span>
                          <ArrowRight
                            weight="light"
                            className="w-3.5 h-3.5 transition-transform duration-400 group-hover:translate-x-1"
                          />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </RevealBlock>
              );
            })}
          </div>
          <div className="mt-16 pt-8 border-t border-ivory-50/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-ivory-400 font-light">
              Unsure which extrait fits your skin chemistry? Curate a 4-vial discovery tray sealed in Grasse wax.
            </p>
            <button
              type="button"
              onClick={onOpenCoffret}
              className="group self-start sm:self-auto inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-champagne-300 hover:text-ivory-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Build 4-Vial Coffret</span>
              <ArrowRight
                weight="light"
                className="w-4 h-4 transition-transform duration-400 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE OLFACTORY PYRAMID (STICKY MANIFESTO + SCROLL SPINE) */}
      <section className="relative w-full py-28 lg:py-36 px-6 border-t border-ivory-50/[0.07] bg-obsidian-900/50">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <RevealBlock>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-ivory-50 leading-[1.1] text-balance">
                The Olfactory Pyramid
              </h2>
              <p className="mt-5 text-base text-ivory-400 font-light leading-relaxed max-w-[42ch]">
                Every Fluxora extrait unfolds across three deliberate molecular
                tiers engineered to shift naturally with skin temperature.
              </p>
              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onNavigateTab("Olfactory Journey")}
                  className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-champagne-300 hover:text-ivory-50 transition-colors cursor-pointer"
                >
                  <span>Trace the Full Wear Cycle</span>
                  <ArrowRight
                    weight="light"
                    className="w-4 h-4 transition-transform duration-400 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </RevealBlock>
          </div>

          {/* Right Vertical Architecture with Scroll-Synced Champagne Spine */}
          <div ref={pyramidRef} className="lg:col-span-8 relative pl-6 sm:pl-10">
            {/* Background Rail */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-6 bottom-6 w-[1px] bg-ivory-50/[0.08]"
            />
            {/* Animated Champagne Fill */}
            {!reduce && (
              <motion.div
                aria-hidden="true"
                style={{ scaleY: spineScaleY }}
                className="absolute left-0 top-6 bottom-6 w-[1.5px] origin-top bg-gradient-to-b from-champagne-300 via-champagne-400 to-champagne-600"
              />
            )}

            <div className="space-y-8 lg:space-y-12">
              {OLFACTORY_PYRAMID.map((stage, idx) => {
                const Icon = pyramidIcons[stage.id];
                return (
                  <RevealBlock key={stage.id} delay={idx * 0.08}>
                    <div className="relative rounded-[20px] border border-ivory-50/[0.08] bg-obsidian-900/90 hover:border-champagne-400/30 transition-colors duration-500 p-7 sm:p-10">
                      {/* Rail Node */}
                      <span
                        aria-hidden="true"
                        className="hidden sm:block absolute -left-[45px] top-12 w-2.5 h-2.5 rounded-full bg-obsidian-950 border border-champagne-400"
                      />

                      <div className="flex flex-col sm:flex-row sm:items-start gap-7">
                        <div className="w-14 h-14 shrink-0 rounded-full border border-ivory-50/12 bg-obsidian-850 flex items-center justify-center text-champagne-300">
                          <Icon weight="light" className="w-6 h-6" />
                        </div>

                        <div className="flex-1 space-y-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-3">
                            <h3 className="font-display text-3xl sm:text-4xl text-ivory-50 font-normal">
                              {stage.title}
                            </h3>
                            <span className="font-mono text-xs text-champagne-400 tabular-nums">
                              {stage.timeframe}
                            </span>
                          </div>

                          <p className="text-sm sm:text-base text-ivory-400 font-light leading-relaxed max-w-[56ch]">
                            {stage.description}
                          </p>

                          <div className="pt-4 border-t border-ivory-50/[0.07] flex flex-wrap items-center gap-3">
                            {stage.ingredients.map((ing) => (
                              <span
                                key={ing}
                                className="px-3.5 py-1.5 rounded-full bg-ivory-50/[0.04] border border-ivory-50/[0.07] text-[11px] tracking-[0.12em] uppercase text-ivory-200"
                              >
                                {ing}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE AURA VISUALIZER & BESPOKE MATCHER */}
      <section className="relative w-full py-28 lg:py-36 px-6 border-t border-ivory-50/[0.07] bg-obsidian-950 overflow-hidden">
        <div className="max-w-[1360px] mx-auto">
          <RevealBlock className="max-w-2xl mx-auto text-center mb-16 lg:mb-24 space-y-5">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-ivory-50 leading-[1.1] text-balance">
              Discover Your Aura
            </h2>
            <p className="text-base sm:text-lg text-ivory-400 font-light leading-relaxed">
              Select an olfactory family to visualize its atmospheric resonance
              and reveal its matching small-batch extrait.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Pair of Chords */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              {AURA_PROFILES.slice(0, 2).map((profile) => {
                const isActive = activeAura === profile.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onMouseEnter={() => {
                      setActiveAura(profile.id);
                      setIsHoveringAura(true);
                    }}
                    onMouseLeave={() => setIsHoveringAura(false)}
                    onClick={() => {
                      setActiveAura(profile.id);
                      setAuraLocked(true);
                    }}
                    className={`text-left rounded-[18px] p-6 sm:p-7 border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer active:scale-[0.985] ${
                      isActive
                        ? "border-champagne-400/55 bg-obsidian-850 shadow-[0_18px_40px_-20px_rgba(212,163,102,0.22)]"
                        : "border-ivory-50/[0.08] bg-obsidian-900/60 hover:border-ivory-50/25 hover:bg-obsidian-850/60"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h3 className="font-display text-2xl sm:text-3xl text-ivory-50 font-normal">
                        {profile.label}
                      </h3>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                          isActive ? "text-champagne-300" : "text-ivory-600"
                        }`}
                      >
                        {profile.matchedName}
                      </span>
                    </div>
                    <p className="text-sm text-ivory-400 font-light leading-relaxed">
                      {profile.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Center Living Fluid-Smoke Refraction Stage */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center py-6">
              <div className="relative w-full max-w-[356px] aspect-square flex items-center justify-center">
                {/* Interactive Reactive Fluid-Smoke Canvas */}
                <div className="absolute inset-0 rounded-full overflow-hidden">
                  <FluidSmokeCanvas auraKey={currentAura.id} />
                </div>

                {/* Fine Orbital Rings */}
                <motion.div
                  aria-hidden="true"
                  animate={reduce ? undefined : { rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                  style={{ borderColor: currentAura.accentRing }}
                  className="absolute inset-4 rounded-full border border-dashed opacity-45 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-10 rounded-full border border-ivory-50/[0.08] pointer-events-none"
                />

                {/* Matched Flacon Specimen Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentAura.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 12 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: -12 }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    className="relative z-10 flex flex-col items-center"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectFragrance(matchedFragrance)}
                      aria-label={`Open ${currentAura.matchedName} dossier`}
                      className="group rounded-[22px] p-1.5 bezel-outer cursor-pointer transition-transform duration-500 hover:scale-[1.03] active:scale-[0.98]"
                    >
                      <div className="w-40 h-52 sm:w-44 sm:h-56 rounded-[16px] overflow-hidden bezel-inner">
                        <EditorialImage
                          src={currentAura.bottleImage}
                          alt={currentAura.bottleAlt}
                          className={currentAura.bottleToneClass}
                        />
                      </div>
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clean Specimen Caption Outside Image */}
              <div className="mt-5 text-center space-y-2">
                <div className="inline-flex items-center gap-2 text-champagne-300">
                  <Sparkle weight="light" className="w-3.5 h-3.5" />
                  <span className="font-display text-2xl text-ivory-50">
                    {currentAura.matchedName}
                  </span>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ivory-400">
                  {currentAura.notesPreview.join("  /  ")}
                </p>
              </div>
            </div>

            {/* Right Pair of Chords */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              {AURA_PROFILES.slice(2, 4).map((profile) => {
                const isActive = activeAura === profile.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onMouseEnter={() => {
                      setActiveAura(profile.id);
                      setIsHoveringAura(true);
                    }}
                    onMouseLeave={() => setIsHoveringAura(false)}
                    onClick={() => {
                      setActiveAura(profile.id);
                      setAuraLocked(true);
                    }}
                    className={`text-left rounded-[18px] p-6 sm:p-7 border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer active:scale-[0.985] ${
                      isActive
                        ? "border-champagne-400/55 bg-obsidian-850 shadow-[0_18px_40px_-20px_rgba(212,163,102,0.22)]"
                        : "border-ivory-50/[0.08] bg-obsidian-900/60 hover:border-ivory-50/25 hover:bg-obsidian-850/60"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h3 className="font-display text-2xl sm:text-3xl text-ivory-50 font-normal">
                        {profile.label}
                      </h3>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                          isActive ? "text-champagne-300" : "text-ivory-600"
                        }`}
                      >
                        {profile.matchedName}
                      </span>
                    </div>
                    <p className="text-sm text-ivory-400 font-light leading-relaxed">
                      {profile.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-5">
            <MagneticButton
              variant="secondary"
              onClick={() => onSelectFragrance(matchedFragrance)}
            >
              Inspect {currentAura.matchedName}
            </MagneticButton>
            <button
              type="button"
              onClick={onOpenSommelier}
              className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-champagne-300 hover:text-ivory-50 transition-colors py-3 px-2 cursor-pointer"
            >
              <Sparkle weight="light" className="w-4 h-4" />
              <span>Consult Scent Sommelier</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
