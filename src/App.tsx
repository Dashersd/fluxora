import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { AtelierBagProvider, useAtelierBag } from "./context/AtelierBagContext";
import { NAV_ITEMS } from "./data/fragrances";
import type { EditorialArticle, Fragrance, NavTabId } from "./types/fluxora";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { ScrollProgress } from "./components/motion/ScrollProgress";
import { ArticleReader } from "./components/overlays/ArticleReader";
import { AtelierBagDrawer } from "./components/overlays/AtelierBagDrawer";
import { FragranceDossier } from "./components/overlays/FragranceDossier";
import { LegalDrawer, type LegalTopic } from "./components/overlays/LegalDrawer";
import { ScentSommelierDrawer } from "./components/overlays/ScentSommelierDrawer";
import { HomeView } from "./components/sections/HomeView";

const loadCraftsmanship = () => import("./components/sections/CraftsmanshipView");
const loadPerfumer = () => import("./components/sections/PerfumerView");
const loadJourney = () => import("./components/sections/JourneyView");
const loadEditorial = () => import("./components/sections/EditorialView");

const CraftsmanshipView = lazy(() =>
  loadCraftsmanship().then((m) => ({ default: m.CraftsmanshipView }))
);
const PerfumerView = lazy(() =>
  loadPerfumer().then((m) => ({ default: m.PerfumerView }))
);
const JourneyView = lazy(() =>
  loadJourney().then((m) => ({ default: m.JourneyView }))
);
const EditorialView = lazy(() =>
  loadEditorial().then((m) => ({ default: m.EditorialView }))
);

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function resolveTabFromHash(): NavTabId {
  const hash = window.location.hash.replace(/^#/, "").toLowerCase();
  const match = NAV_ITEMS.find((item) => item.slug === hash);
  return match ? match.label : "Home";
}

function ViewSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading section"
      className="min-h-[80dvh] max-w-[1360px] mx-auto px-6 pt-32 pb-24 space-y-10"
    >
      <div className="space-y-4 max-w-xl">
        <div className="h-3 w-32 rounded-full skeleton-shimmer" />
        <div className="h-14 w-3/4 rounded-[12px] skeleton-shimmer" />
        <div className="h-5 w-full rounded-[10px] skeleton-shimmer" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-7 h-80 rounded-[24px] skeleton-shimmer" />
        <div className="md:col-span-5 h-80 rounded-[24px] skeleton-shimmer" />
      </div>
    </div>
  );
}

function FluxoraShell() {
  const reduce = useReducedMotion();
  const { openBag } = useAtelierBag();
  const [activeTab, setActiveTab] = useState<NavTabId>(resolveTabFromHash);
  const [selectedFragrance, setSelectedFragrance] = useState<Fragrance | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<EditorialArticle | null>(null);
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);
  const [sommelierOpen, setSommelierOpen] = useState(false);

  // Quietly prefetch secondary views after initial paint so tab clicks swap instantly
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadCraftsmanship();
      void loadPerfumer();
      void loadJourney();
      void loadEditorial();
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  // Snap to top synchronously BEFORE paint as soon as the new view mounts (zero scroll-up lag)
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [activeTab]);

  const handleSelectTab = useCallback((tab: NavTabId) => {
    setActiveTab(tab);
    const navMatch = NAV_ITEMS.find((item) => item.label === tab);
    if (navMatch) {
      const nextHash = `#${navMatch.slug}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, "", nextHash);
      }
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(resolveTabFromHash());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleOpenSommelier = useCallback(() => {
    setSommelierOpen(true);
  }, []);

  const handleOpenCoffret = useCallback(() => {
    openBag("coffret");
  }, [openBag]);

  return (
    <div className="relative min-h-[100dvh] w-full bg-obsidian-950 text-ivory-50 font-sans flex flex-col">
      {/* Global Fixed Film Grain Texture (GPU-Safe) */}
      <div aria-hidden="true" className="film-grain-overlay" />

      {/* Hairline Champagne Reading Progress */}
      <ScrollProgress />

      {/* Detached Fluid Island Navigation */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenSommelier={handleOpenSommelier}
      />

      {/* Main Content Views: Instant Swap with Crisp Enter Choreography */}
      <main id="main-content" className="flex-1 w-full">
        <motion.div
          key={activeTab}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
          className="w-full"
        >
          <Suspense fallback={<ViewSkeleton />}>
            {activeTab === "Home" && (
              <HomeView
                onSelectFragrance={setSelectedFragrance}
                onNavigateTab={handleSelectTab}
                onOpenSommelier={handleOpenSommelier}
                onOpenCoffret={handleOpenCoffret}
              />
            )}

            {activeTab === "Craftsmanship" && <CraftsmanshipView />}

            {activeTab === "The Perfumer" && <PerfumerView />}

            {activeTab === "Olfactory Journey" && (
              <JourneyView onNavigateTab={handleSelectTab} />
            )}

            {activeTab === "Editorial" && (
              <EditorialView onSelectArticle={setSelectedArticle} />
            )}
          </Suspense>
        </motion.div>
      </main>

      {/* Maison Footer */}
      <Footer
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenLegal={setLegalTopic}
      />

      {/* Interactive Slide-Over Drawers */}
      <FragranceDossier
        fragrance={selectedFragrance}
        onClose={() => setSelectedFragrance(null)}
        onSelectFragrance={setSelectedFragrance}
      />

      <AtelierBagDrawer />

      <ScentSommelierDrawer
        open={sommelierOpen}
        onClose={() => setSommelierOpen(false)}
        onInspectFragrance={setSelectedFragrance}
      />

      <ArticleReader
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <LegalDrawer topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AtelierBagProvider>
        <FluxoraShell />
      </AtelierBagProvider>
    </MotionConfig>
  );
}
