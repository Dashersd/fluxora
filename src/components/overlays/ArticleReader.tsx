import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Clock, X } from "@phosphor-icons/react";
import type { EditorialArticle } from "../../types/fluxora";
import { EditorialImage } from "../motion/EditorialImage";

interface ArticleReaderProps {
  article: EditorialArticle | null;
  onClose: () => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ArticleReader({ article, onClose }: ArticleReaderProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-reader-title"
          className="fixed inset-0 z-[60] flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian-950/80 backdrop-blur-md"
          />

          <motion.article
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-2xl h-[100dvh] bg-obsidian-900 border-l border-ivory-50/[0.09] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="shrink-0 px-6 sm:px-8 py-5 border-b border-ivory-50/[0.08] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ivory-400 hover:text-ivory-50 transition-colors cursor-pointer"
              >
                <ArrowLeft weight="light" className="w-4 h-4" />
                <span>Back to Editorial</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="w-9 h-9 rounded-full border border-ivory-50/15 bg-ivory-50/[0.04] flex items-center justify-center text-ivory-200 hover:text-ivory-50 hover:border-champagne-400/50 transition-colors cursor-pointer"
              >
                <X weight="light" className="w-4 h-4" />
              </button>
            </div>

            {/* Essay Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-10 space-y-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-4 text-xs text-ivory-400">
                  <span className="uppercase tracking-[0.18em] text-champagne-400">
                    {article.category}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums">{article.date}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums">
                    <Clock weight="light" className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>

                <h2
                  id="article-reader-title"
                  className="font-display text-4xl sm:text-5xl text-ivory-50 font-normal leading-[1.12] text-balance"
                >
                  {article.title}
                </h2>

                <p className="text-base text-ivory-200 font-light leading-relaxed max-w-[60ch]">
                  {article.excerpt}
                </p>
              </div>

              <div className="rounded-[24px] p-1.5 bezel-outer">
                <div className="aspect-[16/10] rounded-[18px] overflow-hidden bezel-inner">
                  <EditorialImage
                    src={article.image}
                    fallbackSrc={article.fallbackImage}
                    alt={article.imageAlt}
                    className={article.imageToneClass}
                    loading="eager"
                  />
                </div>
              </div>

              {article.pullQuote && (
                <blockquote className="border-l border-champagne-400/50 pl-6 py-2">
                  <p className="font-display italic text-2xl sm:text-3xl text-ivory-50 leading-[1.25] pb-1">
                    “{article.pullQuote}”
                  </p>
                </blockquote>
              )}

              <div className="space-y-6 max-w-[62ch]">
                {article.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base text-ivory-200/90 font-light leading-[1.8] text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-8 border-t border-ivory-50/[0.08]">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-champagne-300 hover:text-ivory-50 transition-colors cursor-pointer"
                >
                  <ArrowLeft weight="light" className="w-4 h-4" />
                  <span>Return to Archives</span>
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
