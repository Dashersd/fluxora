import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { JOURNEY_CHAPTERS } from "../../data/journey";
import type { JourneyChapter, NavTabId } from "../../types/fluxora";
import { EditorialImage } from "../motion/EditorialImage";
import { MagneticButton } from "../motion/MagneticButton";
import { RevealMask } from "../motion/RevealText";

interface JourneyViewProps {
  onNavigateTab: (tab: NavTabId) => void;
}

interface StackCardProps {
  chapter: JourneyChapter;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean;
}

function JourneyStackCard({
  chapter,
  index,
  total,
  progress,
  reduce,
}: StackCardProps) {
  const stepStart = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.032;
  const scale = useTransform(progress, [stepStart, 1], [1, targetScale]);
  const opacity = useTransform(
    progress,
    [stepStart, Math.min(1, stepStart + 0.45)],
    [1, index === total - 1 ? 1 : 0.72]
  );

  return (
    <div
      className="md:sticky md:h-[82dvh] flex items-center justify-center py-4 md:py-0"
      style={{ top: `calc(5.75rem + ${index * 18}px)` }}
    >
      <motion.article
        style={reduce ? undefined : { scale, opacity }}
        className="w-full rounded-[24px] p-1.5 bezel-outer origin-top"
      >
        <div className="w-full rounded-[18px] bezel-inner overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[460px] md:h-[68dvh] md:max-h-[620px]">
          {/* Left Editorial Column */}
          <div className="md:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-between gap-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory-50/[0.08] pb-4">
              <span className="text-[11px] uppercase tracking-[0.2em] text-champagne-400">
                {chapter.stageLabel}
              </span>
              <span className="font-mono text-xs text-ivory-400 tabular-nums">
                {chapter.elapsed}
              </span>
            </div>

            <div className="space-y-5">
              <h2 className="font-display text-3xl sm:text-5xl text-ivory-50 font-normal leading-[1.1]">
                {chapter.title}
                <span className="block italic font-light text-champagne-300 mt-1 pb-1">
                  {chapter.subtitle}
                </span>
              </h2>

              <p className="text-sm sm:text-base text-ivory-200/85 font-light leading-relaxed max-w-[46ch]">
                {chapter.content}
              </p>
            </div>

            <div className="pt-5 border-t border-ivory-50/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {chapter.keyNotes.map((note) => (
                  <span
                    key={note}
                    className="px-3 py-1 rounded-full bg-ivory-50/[0.04] border border-ivory-50/[0.08] text-[10px] uppercase tracking-[0.14em] text-ivory-200"
                  >
                    {note}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-400">
                {chapter.volatilityLevel}
              </span>
            </div>
          </div>

          {/* Right Photographic Plate */}
          <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:h-full bg-obsidian-950 border-t md:border-t-0 md:border-l border-ivory-50/[0.08] overflow-hidden">
            <EditorialImage
              src={chapter.image}
              alt={chapter.imageAlt}
              className={chapter.imageToneClass}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/55 via-transparent to-obsidian-950/20"
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function OlfactoryEpilogue({
  onNavigateTab,
}: {
  onNavigateTab: (tab: NavTabId) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const clusterScale = useTransform(smoothProgress, [0, 0.35, 1], [0.78, 1, 1.18]);
  const clusterOpacity = useTransform(smoothProgress, [0, 0.12, 0.88, 1], [0.3, 1, 1, 0.85]);

  const topRingY = useTransform(smoothProgress, [0.25, 0.65], [0, -145]);
  const baseRingY = useTransform(smoothProgress, [0.25, 0.65], [0, 145]);

  const phase1Opacity = useTransform(smoothProgress, [0.02, 0.14, 0.28, 0.38], [0, 1, 1, 0]);
  const phase2Opacity = useTransform(smoothProgress, [0.38, 0.48, 0.64, 0.74], [0, 1, 1, 0]);
  const phase3Opacity = useTransform(smoothProgress, [0.74, 0.86, 1], [0, 1, 1]);

  if (reduce) {
    return (
      <section className="w-full py-28 px-6 border-t border-ivory-50/[0.08] bg-obsidian-950">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="font-display text-4xl sm:text-6xl text-ivory-50 font-normal leading-[1.1]">
            The Architecture of Memory
          </h2>
          <p className="text-base text-ivory-400 font-light max-w-[46ch] mx-auto">
            A single drop holds top volatility, botanical heart alchemy, and
            dense charred-oak base anchors that evolve for over fourteen hours.
          </p>
          <div className="pt-4">
            <MagneticButton
              variant="primary"
              onClick={() => onNavigateTab("Home")}
            >
              Return to Collection
            </MagneticButton>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      className="relative h-[300dvh] w-full bg-obsidian-950 border-t border-ivory-50/[0.08]"
    >
      <div className="sticky top-0 h-[100dvh] w-full flex items-center justify-center overflow-hidden px-6">
        {/* Molecular Ring Separation Choreography */}
        <motion.div
          style={{ scale: clusterScale, opacity: clusterOpacity }}
          aria-hidden="true"
          className="relative flex items-center justify-center pointer-events-none"
        >
          {/* Base Anchors Ring */}
          <motion.div
            style={{ y: baseRingY }}
            className="absolute w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] rounded-full border border-champagne-400/20 bg-champagne-400/[0.03] flex items-end justify-center pb-7"
          >
            <motion.span
              style={{ opacity: phase2Opacity }}
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-champagne-400/80"
            >
              Base Anchors
            </motion.span>
          </motion.div>

          {/* Heart Alchemy Ring */}
          <div className="absolute w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] rounded-full border border-ivory-50/15 bg-ivory-50/[0.025] flex items-end justify-center pb-5">
            <motion.span
              style={{ opacity: phase2Opacity }}
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-200/75"
            >
              Heart Alchemy
            </motion.span>
          </div>

          {/* Top Awakening Ring */}
          <motion.div
            style={{ y: topRingY }}
            className="absolute w-[120px] sm:w-[180px] h-[120px] sm:h-[180px] rounded-full border border-champagne-300/35 bg-champagne-300/[0.05] flex items-start justify-center pt-5"
          >
            <motion.span
              style={{ opacity: phase2Opacity }}
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-champagne-300"
            >
              Top Lift
            </motion.span>
          </motion.div>
        </motion.div>

        {/* Crossfading Poetic Sequence */}
        <div className="absolute inset-0 flex items-center justify-center z-20 px-6">
          <motion.div
            style={{ opacity: phase1Opacity }}
            className="absolute text-center pointer-events-none"
          >
            <h2 className="font-display text-4xl sm:text-6xl text-ivory-50 font-normal">
              A single{" "}
              <span className="italic font-light text-champagne-300 pb-1">
                drop...
              </span>
            </h2>
          </motion.div>

          <motion.div
            style={{ opacity: phase2Opacity }}
            className="absolute text-center pointer-events-none max-w-2xl"
          >
            <h2 className="font-display text-3xl sm:text-5xl text-ivory-50 font-normal leading-[1.15]">
              ...unfolds into an architecture
              <span className="block italic font-light text-ivory-200 mt-1 pb-1">
                of living botanical molecules.
              </span>
            </h2>
          </motion.div>

          <motion.div
            style={{ opacity: phase3Opacity }}
            className="absolute text-center flex flex-col items-center space-y-8"
          >
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-ivory-50 font-normal leading-[1.08] text-balance">
              The Architecture
              <span className="block italic font-light text-champagne-300 pb-1">
                of Memory
              </span>
            </h2>
            <MagneticButton
              variant="primary"
              onClick={() => onNavigateTab("Home")}
            >
              Return to Collection
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function JourneyView({ onNavigateTab }: JourneyViewProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <div className="w-full pt-28 sm:pt-32">
      {/* Header */}
      <section className="max-w-[1360px] mx-auto px-6 pb-16 lg:pb-24">
        <div className="max-w-2xl space-y-6">
          <RevealMask delay={0.04} duration={0.7}>
            <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-champagne-400">
              Wear Evolution
            </span>
          </RevealMask>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-ivory-50 font-normal leading-[1.08]">
            <RevealMask delay={0.12} duration={0.9}>
              <span>Olfactory Journey</span>
            </RevealMask>
          </h1>

          <p className="text-base sm:text-lg text-ivory-400 font-light leading-relaxed max-w-[50ch]">
            Follow how a high-concentration extrait shifts across the skin from
            its first crisp spray to the quiet resinous trace left on cashmere
            the next morning.
          </p>
        </div>
      </section>

      {/* Sticky Depth-Receding Card Stack */}
      <section
        ref={stackRef}
        className="max-w-[1200px] mx-auto px-6 pb-28 lg:pb-40 space-y-6 md:space-y-10"
      >
        {JOURNEY_CHAPTERS.map((chapter, idx) => (
          <JourneyStackCard
            key={chapter.id}
            chapter={chapter}
            index={idx}
            total={JOURNEY_CHAPTERS.length}
            progress={scrollYProgress}
            reduce={reduce}
          />
        ))}
      </section>

      {/* Scroll-Driven Epilogue */}
      <OlfactoryEpilogue onNavigateTab={onNavigateTab} />
    </div>
  );
}
