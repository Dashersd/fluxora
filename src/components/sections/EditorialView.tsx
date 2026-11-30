import { useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import {
  ARCHIVE_ARTICLES,
  EXHIBITION_PLATES,
  FEATURED_ARTICLES,
} from "../../data/editorial";
import type { EditorialArticle } from "../../types/fluxora";
import { EditorialImage } from "../motion/EditorialImage";
import { RevealBlock, RevealMask } from "../motion/RevealText";
import { SpotlightCard } from "../motion/SpotlightCard";

interface EditorialViewProps {
  onSelectArticle: (article: EditorialArticle) => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function EditorialView({ onSelectArticle }: EditorialViewProps) {
  const reduce = useReducedMotion() ?? false;
  const galleryRef = useRef<HTMLDivElement>(null);
  const archiveListRef = useRef<HTMLDivElement>(null);

  const [hoveredArchive, setHoveredArchive] = useState<EditorialArticle | null>(
    null
  );

  // Desktop Scroll-Scrubbed Horizontal Exhibition
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start start", "end end"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });
  const horizontalX = useTransform(smoothScroll, [0, 1], ["0%", "-66.666%"]);

  // Cursor-Tracking Preview Plate in Archive List (Zero React Re-renders)
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const springX = useSpring(rawPointerX, { stiffness: 180, damping: 24 });
  const springY = useSpring(rawPointerY, { stiffness: 180, damping: 24 });

  const handleArchivePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !archiveListRef.current) return;
    const rect = archiveListRef.current.getBoundingClientRect();
    rawPointerX.set(e.clientX - rect.left + 28);
    rawPointerY.set(e.clientY - rect.top - 120);
  };

  const heroArticle = FEATURED_ARTICLES[0];
  const secondaryArticles = FEATURED_ARTICLES.slice(1);

  return (
    <div className="w-full pt-28 sm:pt-32">
      {/* SECTION 1: ASYMMETRIC EDITORIAL GRID */}
      <section className="max-w-[1360px] mx-auto px-6 pb-28 lg:pb-36">
        <div className="max-w-2xl mb-16 space-y-5">
          <RevealMask delay={0.04} duration={0.7}>
            <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-champagne-400">
              Maison Journal
            </span>
          </RevealMask>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-ivory-50 font-normal leading-[1.08]">
            <RevealMask delay={0.12} duration={0.9}>
              <span>Editorial</span>
            </RevealMask>
          </h1>

          <p className="text-base sm:text-lg text-ivory-400 font-light leading-relaxed max-w-[48ch]">
            Essays on botanical sourcing, cold extraction, and the quiet
            architecture of long-macerated extraits.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Primary Featured Essay */}
          <RevealBlock className="lg:col-span-7">
            <SpotlightCard
              asButton
              onClick={() => onSelectArticle(heroArticle)}
              ariaLabel={`Read ${heroArticle.title}`}
            >
              <div className="p-6 sm:p-8 space-y-6">
                <div className="aspect-[16/10] rounded-[14px] overflow-hidden bg-obsidian-950">
                  <EditorialImage
                    src={heroArticle.image}
                    alt={heroArticle.imageAlt}
                    className="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="uppercase tracking-[0.18em] text-champagne-400">
                    {heroArticle.category}
                  </span>
                  <span className="font-mono text-[11px] text-ivory-400 tabular-nums">
                    {heroArticle.date} · {heroArticle.readTime}
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-5xl text-ivory-50 font-normal leading-[1.12]">
                  {heroArticle.title}
                </h2>

                <p className="text-base text-ivory-400 font-light leading-relaxed max-w-[54ch]">
                  {heroArticle.excerpt}
                </p>

                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-champagne-300 group-hover:text-ivory-50 transition-colors pt-2">
                  <span>Read Essay</span>
                  <ArrowUpRight
                    weight="light"
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </SpotlightCard>
          </RevealBlock>

          {/* Secondary Stacked Dispatches */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:mt-16">
            {secondaryArticles.map((article, idx) => (
              <RevealBlock key={article.id} delay={0.12 + idx * 0.08}>
                <SpotlightCard
                  asButton
                  onClick={() => onSelectArticle(article)}
                  ariaLabel={`Read ${article.title}`}
                >
                  <div className="p-7 sm:p-8 space-y-5">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="uppercase tracking-[0.18em] text-champagne-400">
                        {article.category}
                      </span>
                      <span className="font-mono text-[11px] text-ivory-400 tabular-nums">
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl text-ivory-50 font-normal leading-[1.16]">
                      {article.title}
                    </h3>

                    <p className="text-sm text-ivory-400 font-light leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="pt-4 border-t border-ivory-50/[0.08] flex items-center justify-between text-xs text-champagne-300">
                      <span className="uppercase tracking-[0.16em]">Read Dispatch</span>
                      <ArrowUpRight
                        weight="light"
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </SpotlightCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: HORIZONTAL EXHIBITION (SCROLL-SCRUBBED DESKTOP / SNAP MOBILE) */}
      <section className="relative w-full border-y border-ivory-50/[0.08] bg-obsidian-900/50">
        {/* Mobile & Reduced Motion Fallback */}
        <div className={reduce ? "block py-24 px-6" : "block md:hidden py-24 px-6"}>
          <div className="max-w-[1360px] mx-auto space-y-12">
            {EXHIBITION_PLATES.map((plate) => (
              <div
                key={plate.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                <div className="md:col-span-6 rounded-[24px] p-1.5 bezel-outer">
                  <div className="aspect-[4/5] rounded-[18px] overflow-hidden bezel-inner">
                    <EditorialImage src={plate.image} alt={plate.imageAlt} />
                  </div>
                </div>
                <div className="md:col-span-6 space-y-4">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-champagne-400">
                    {plate.topic}
                  </span>
                  <h2 className="font-display text-4xl sm:text-5xl text-ivory-50 font-normal leading-[1.1]">
                    {plate.titleLead}{" "}
                    <span className="italic font-light text-champagne-300 pb-1">
                      {plate.titleItalic}
                    </span>
                  </h2>
                  <p className="text-base text-ivory-400 font-light leading-relaxed max-w-[46ch]">
                    {plate.description}
                  </p>
                  <div className="pt-4 border-t border-ivory-50/[0.08] flex items-baseline gap-3 text-xs">
                    <span className="uppercase tracking-[0.16em] text-ivory-400">
                      {plate.detailLabel}
                    </span>
                    <span className="font-mono text-ivory-50">
                      {plate.detailValue}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Scroll-Hijack Horizontal Pan */}
        {!reduce && (
          <div ref={galleryRef} className="hidden md:block relative h-[280dvh] w-full">
            <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-center">
              <motion.div
                style={{ x: horizontalX }}
                className="flex w-[300vw] items-center"
              >
                {EXHIBITION_PLATES.map((plate) => (
                  <div
                    key={plate.id}
                    className="w-screen shrink-0 px-12 lg:px-20 flex items-center justify-center"
                  >
                    <div className="w-full max-w-5xl grid grid-cols-12 gap-12 lg:gap-16 items-center">
                      <div className="col-span-6 rounded-[24px] p-1.5 bezel-outer">
                        <div className="aspect-[4/5] max-h-[68dvh] w-full rounded-[18px] overflow-hidden bezel-inner">
                          <EditorialImage
                            src={plate.image}
                            alt={plate.imageAlt}
                          />
                        </div>
                      </div>

                      <div className="col-span-6 space-y-6">
                        <span className="block text-[11px] uppercase tracking-[0.22em] text-champagne-400">
                          {plate.topic}
                        </span>
                        <h2 className="font-display text-5xl lg:text-6xl text-ivory-50 font-normal leading-[1.08]">
                          {plate.titleLead}
                          <span className="block italic font-light text-champagne-300 mt-1 pb-1">
                            {plate.titleItalic}
                          </span>
                        </h2>
                        <p className="text-base lg:text-lg text-ivory-400 font-light leading-relaxed max-w-[42ch]">
                          {plate.description}
                        </p>
                        <div className="pt-6 border-t border-ivory-50/[0.08] flex items-center justify-between max-w-xs text-xs">
                          <span className="uppercase tracking-[0.16em] text-ivory-400">
                            {plate.detailLabel}
                          </span>
                          <span className="font-mono text-ivory-50">
                            {plate.detailValue}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Subtle Horizontal Scrub Progress Bar */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-ivory-50/10 rounded-full overflow-hidden">
                <motion.div
                  style={{ scaleX: smoothScroll }}
                  className="w-full h-full origin-left bg-champagne-400"
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 3: INTERACTIVE ARCHIVES WITH CURSOR-TRACKING PLATE */}
      <section className="relative w-full py-28 lg:py-36 px-6 bg-obsidian-950">
        <div className="max-w-[1360px] mx-auto">
          <div className="mb-14 pb-6 border-b border-ivory-50/[0.1] flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-5xl text-ivory-50 font-normal">
              The Archives
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ivory-400 tabular-nums">
              {ARCHIVE_ARTICLES.length} Essays
            </span>
          </div>

          <div
            ref={archiveListRef}
            onMouseMove={handleArchivePointerMove}
            onMouseLeave={() => setHoveredArchive(null)}
            className="relative"
          >
            {/* Floating Cursor-Following Plate (Desktop Only, GPU motion values) */}
            {!reduce && (
              <AnimatePresence>
                {hoveredArchive && (
                  <motion.div
                    key={hoveredArchive.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    style={{ x: springX, y: springY }}
                    className="pointer-events-none hidden lg:block absolute top-0 left-0 z-20 w-56 rounded-[20px] p-1.5 bezel-outer shadow-2xl"
                  >
                    <div className="aspect-[4/5] rounded-[14px] overflow-hidden bezel-inner">
                      <EditorialImage
                        src={hoveredArchive.image}
                        fallbackSrc={hoveredArchive.fallbackImage}
                        alt={hoveredArchive.imageAlt}
                        className={hoveredArchive.imageToneClass}
                        loading="eager"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}

            <div className="flex flex-col">
              {ARCHIVE_ARTICLES.map((article, index) => (
                <button
                  key={article.id}
                  type="button"
                  onMouseEnter={() => setHoveredArchive(article)}
                  onFocus={() => setHoveredArchive(article)}
                  onBlur={() => setHoveredArchive(null)}
                  onClick={() => onSelectArticle(article)}
                  className="group relative z-10 w-full text-left py-8 sm:py-10 px-4 -mx-4 border-b border-ivory-50/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-ivory-50/[0.02] transition-colors duration-400 cursor-pointer"
                >
                  <div className="flex items-baseline gap-6 sm:gap-10">
                    <span className="font-mono text-xs text-ivory-600 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-3xl sm:text-5xl text-ivory-200/80 group-hover:text-ivory-50 transition-colors duration-400">
                      {article.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 pl-10 md:pl-0">
                    <span className="px-4 py-1.5 rounded-full border border-ivory-50/12 text-[10px] uppercase tracking-[0.18em] text-ivory-400 group-hover:border-champagne-400/50 group-hover:text-champagne-300 transition-colors">
                      {article.category}
                    </span>
                    <ArrowUpRight
                      weight="light"
                      className="w-5 h-5 text-ivory-600 group-hover:text-champagne-300 transition-transform duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
