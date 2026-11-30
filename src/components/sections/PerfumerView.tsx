import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  Drop,
  Flame,
  FlowerLotus,
  Plus,
  Quotes,
  Wind,
} from "@phosphor-icons/react";
import {
  INTERVIEW_ENTRIES,
  JOURNAL_ENTRIES,
  ORGAN_INGREDIENTS,
} from "../../data/perfumer";
import { EditorialImage } from "../motion/EditorialImage";
import { RevealBlock, RevealMask } from "../motion/RevealText";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PerfumerView() {
  const reduce = useReducedMotion();
  const manifestoRef = useRef<HTMLElement>(null);

  const [activeJournalIdx, setActiveJournalIdx] = useState(0);
  const [activeOrganId, setActiveOrganId] = useState<string>(ORGAN_INGREDIENTS[0].id);
  const [openInterviewId, setOpenInterviewId] = useState<string | null>(
    INTERVIEW_ENTRIES[0].id
  );

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const currentJournal = JOURNAL_ENTRIES[activeJournalIdx];

  const organIcons = {
    iris: FlowerLotus,
    oud: Flame,
    bergamot: Wind,
    vetiver: Drop,
  };

  return (
    <div className="w-full pt-20 pb-24">
      {/* SECTION 1: CINEMATIC PARALLAX MANIFESTO */}
      <section
        ref={manifestoRef}
        className="relative min-h-[82dvh] w-full flex items-center justify-center px-6 overflow-hidden border-b border-ivory-50/[0.08]"
      >
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { y: bgY, scale: bgScale }}
          className="absolute inset-0 z-0"
        >
          <EditorialImage
            src="https://images.unsplash.com/photo-1616854199516-724d1a0d8c07?q=80&w=2000&auto=format&fit=crop"
            fallbackSrc="https://picsum.photos/seed/fluxora-perfumer-atelier/1600/1000"
            alt="Dimly lit Grasse perfumer apothecary organ"
            className="grayscale opacity-35"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian-950/90 via-obsidian-950/55 to-obsidian-950" />
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center py-20">
          <RevealMask delay={0.05} duration={0.7}>
            <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-champagne-400 mb-7">
              The Master Perfumer
            </span>
          </RevealMask>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-ivory-50 font-normal leading-[1.12] text-balance">
            <RevealMask delay={0.14} duration={0.9}>
              <span className="block">“Scent is the invisible ink</span>
            </RevealMask>
            <RevealMask delay={0.24} duration={0.95}>
              <span className="block italic font-light text-champagne-300 pb-1">
                with which we write our memories.”
              </span>
            </RevealMask>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mt-8 text-base sm:text-lg text-ivory-200/85 font-light leading-relaxed max-w-[54ch]"
          >
            We do not merely blend raw ingredients; we orchestrate quiet
            tension. Every bottle balances light against shadow, dry spice
            against cold water, restraint against desire.
          </motion.p>
        </div>
      </section>

      {/* SECTION 2: THE TRAVEL JOURNAL */}
      <section className="relative w-full py-28 lg:py-36 px-6 border-b border-ivory-50/[0.08] bg-obsidian-950">
        <div className="max-w-[1360px] mx-auto space-y-14">
          <RevealBlock className="max-w-xl space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl text-ivory-50 font-normal leading-[1.1]">
              The Travel Journal
            </h2>
            <p className="text-base text-ivory-400 font-light leading-relaxed">
              Seasonal dispatches recorded on location while harvesting raw
              botanicals across Kyoto, Grasse, and southern Calabria.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Journal Entry Selector */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {JOURNAL_ENTRIES.map((entry, idx) => {
                const isSelected = idx === activeJournalIdx;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setActiveJournalIdx(idx)}
                    className={`relative text-left rounded-[18px] p-6 border transition-all duration-400 cursor-pointer ${
                      isSelected
                        ? "border-champagne-400/50 bg-obsidian-850"
                        : "border-ivory-50/[0.08] bg-obsidian-900/60 hover:border-ivory-50/25"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4 mb-1.5">
                      <span
                        className={`font-display text-2xl transition-colors ${
                          isSelected ? "text-ivory-50" : "text-ivory-200/80"
                        }`}
                      >
                        {entry.title}
                      </span>
                      <span className="font-mono text-[11px] text-champagne-400 tabular-nums shrink-0">
                        {entry.date}
                      </span>
                    </div>
                    <span className="block text-xs text-ivory-400">
                      {entry.location}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Dispatch Stage */}
            <div className="lg:col-span-8 rounded-[24px] p-1.5 bezel-outer flex">
              <div className="w-full rounded-[18px] bezel-inner p-6 sm:p-10 flex items-center overflow-hidden min-h-[440px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentJournal.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full"
                  >
                    <div className="md:col-span-6 aspect-[4/5] rounded-[14px] overflow-hidden bg-obsidian-950">
                      <motion.div
                        initial={reduce ? false : { scale: 1.07 }}
                        animate={reduce ? undefined : { scale: 1 }}
                        transition={{ duration: 5.5, ease: "easeOut" }}
                        className="w-full h-full"
                      >
                        <EditorialImage
                          src={currentJournal.image}
                          fallbackSrc={currentJournal.fallbackImage}
                          alt={currentJournal.imageAlt}
                          className="grayscale contrast-[1.08] brightness-[0.86]"
                        />
                      </motion.div>
                    </div>

                    <div className="md:col-span-6 flex flex-col justify-center space-y-6">
                      <Quotes
                        weight="light"
                        className="w-8 h-8 text-champagne-400/60"
                      />
                      <p className="font-display italic text-2xl sm:text-[1.75rem] text-ivory-50 font-light leading-[1.35] pb-1">
                        “{currentJournal.content}”
                      </p>
                      <div className="pt-5 border-t border-ivory-50/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-champagne-300 uppercase tracking-[0.16em]">
                          {currentJournal.keyIngredient}
                        </span>
                        <span className="font-mono text-ivory-400">
                          {currentJournal.location}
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

      {/* SECTION 3: L'ORGUE A PARFUMS (INTERACTIVE BOTANICAL ORGAN) */}
      <section className="relative w-full py-28 lg:py-36 px-6 border-b border-ivory-50/[0.08] bg-obsidian-900/40">
        <div className="max-w-[1360px] mx-auto space-y-14">
          <RevealBlock className="max-w-xl space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl text-ivory-50 font-normal leading-[1.1]">
              L&apos;Orgue a Parfums
            </h2>
            <p className="text-base text-ivory-400 font-light leading-relaxed">
              Four cornerstone botanicals anchoring the Fluxora organ. Select
              any specimen to inspect its botanical structure.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ORGAN_INGREDIENTS.map((item) => {
              const Icon = organIcons[item.iconKey];
              const isSelected = activeOrganId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveOrganId(item.id)}
                  onClick={() => setActiveOrganId(item.id)}
                  className={`relative text-left rounded-[20px] p-7 min-h-[340px] flex flex-col justify-between border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer overflow-hidden ${
                    isSelected
                      ? "border-champagne-400/50 bg-obsidian-850 -translate-y-1"
                      : "border-ivory-50/[0.08] bg-obsidian-900/75 hover:border-ivory-50/25"
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span
                        className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors duration-400 ${
                          isSelected
                            ? "border-champagne-400/60 bg-champagne-400/10 text-champagne-300"
                            : "border-ivory-50/12 bg-obsidian-950 text-ivory-400"
                        }`}
                      >
                        <Icon weight="light" className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-400">
                        {item.role}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-3xl text-ivory-50 font-normal">
                        {item.name}
                      </h3>
                      <p className="font-display italic text-base text-champagne-300/90 mt-0.5 pb-0.5">
                        {item.botanicalName}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-ivory-50/[0.08]">
                    <p
                      className={`text-sm font-light leading-relaxed transition-colors duration-400 ${
                        isSelected ? "text-ivory-200" : "text-ivory-400"
                      }`}
                    >
                      {item.description}
                    </p>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-600">
                      {item.origin}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: CONVERSATION WITH THE NOSE */}
      <section className="relative w-full py-28 lg:py-36 px-6 bg-obsidian-950">
        <div className="max-w-4xl mx-auto">
          <RevealBlock className="mb-14 space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl text-ivory-50 font-normal leading-[1.1]">
              A Conversation with the Nose
            </h2>
            <p className="text-base text-ivory-400 font-light">
              Notes on maceration, raw material discipline, and how to wear high-extract perfumes.
            </p>
          </RevealBlock>

          <div className="border-t border-ivory-50/[0.09]">
            {INTERVIEW_ENTRIES.map((item) => {
              const isOpen = openInterviewId === item.id;
              return (
                <div
                  key={item.id}
                  className="border-b border-ivory-50/[0.09]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`interview-panel-${item.id}`}
                    onClick={() =>
                      setOpenInterviewId(isOpen ? null : item.id)
                    }
                    className="w-full py-7 flex items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <span
                      className={`font-display text-2xl sm:text-3xl font-normal transition-colors duration-300 ${
                        isOpen
                          ? "text-ivory-50"
                          : "text-ivory-200/80 group-hover:text-ivory-50"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`w-9 h-9 shrink-0 rounded-full border flex items-center justify-center transition-all duration-400 ${
                        isOpen
                          ? "border-champagne-400/60 bg-champagne-400/10 text-champagne-300 rotate-45"
                          : "border-ivory-50/15 text-ivory-400 group-hover:border-ivory-50/40 group-hover:text-ivory-50"
                      }`}
                    >
                      <Plus weight="light" className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`interview-panel-${item.id}`}
                        initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pr-4 sm:pr-14">
                          <p className="border-l border-champagne-400/45 pl-6 text-base sm:text-lg text-ivory-200/90 font-light leading-relaxed max-w-[60ch]">
                            “{item.answer}”
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
