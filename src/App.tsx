import { useState, useEffect, useRef } from "react";
import fluxoraLogo from "../Fluxora Logo.png";
import { 
  motion, 
  AnimatePresence,
  useScroll,
  useTransform
} from "motion/react";
import { 
  ChevronDown, 
  ArrowRight, 
  Sparkles, 
  Droplet,
  Flower2,
  Wind,
  Flame,
  Check,
  Terminal,
  Activity,
  Compass,
  Sliders,
  Palette,
  Eye,
  Badge,
  Sparkle,
  Quote
} from "lucide-react";

// Types for Navigation & Submenus
interface NavItem {
  id: string;
  label: string;
  hasDropdown: boolean;
  dropdownContent?: {
    title: string;
    description: string;
    icon: any;
    tag?: string;
  }[];
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("Home");
  const [showFeaturesDropdown, setShowFeaturesDropdown] = useState<boolean>(false);
  
  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const extractionVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      
      const playVideo = () => {
        video.play().catch((err) => {
          console.warn("Video autoplay blocked or interrupted. Adding event retry listener...", err);
        });
      };

      // Try playing immediately
      playVideo();

      // Fallback interaction triggers to auto-unblock playback in touch/iframe sandboxes
      const handleTouchOrClick = () => {
        if (video.paused) {
          playVideo();
        }
        document.removeEventListener("click", handleTouchOrClick);
        document.removeEventListener("touchstart", handleTouchOrClick);
      };

      document.addEventListener("click", handleTouchOrClick);
      document.addEventListener("touchstart", handleTouchOrClick);

      return () => {
        document.removeEventListener("click", handleTouchOrClick);
        document.removeEventListener("touchstart", handleTouchOrClick);
      };
    }
  }, []);

  // Ensure the extraction video is explicitly muted for autoplay policies
  useEffect(() => {
    const video = extractionVideoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.play().catch(e => console.warn("Extraction video autoplay blocked:", e));
    }
  }, []);
  
  // Luxury Olfactory Theme Customizer
  // Colors translate to raw premium ingredients
  const [accentColor, setAccentColor] = useState<"amber" | "violet" | "marine" | "vetiver">("amber");
  
  // Custom interactive state for Bespoke Scent Blending Simulator
  const [topNoteIntensity, setTopNoteIntensity] = useState<number>(60);
  const [heartNoteIntensity, setHeartNoteIntensity] = useState<number>(45);
  const [baseNoteIntensity, setBaseNoteIntensity] = useState<number>(80);
  const [isSignOpen, setIsSignOpen] = useState<boolean>(false);
  const [activeAura, setActiveAura] = useState<"woody" | "floral" | "fresh" | "spicy">("woody");
  const [showImage, setShowImage] = useState<boolean>(false);
  const [isHoveringOrb, setIsHoveringOrb] = useState<boolean>(false);

  // New Craftsmanship States
  const [activeSourcing, setActiveSourcing] = useState<string>("grasse");
  const [activeProcessStep, setActiveProcessStep] = useState<number>(0);

  useEffect(() => {
    if (showImage || isHoveringOrb) return;
    const auras = ["woody", "floral", "fresh", "spicy"] as const;
    const interval = setInterval(() => {
      setActiveAura((prev) => {
        const nextIndex = (auras.indexOf(prev) + 1) % auras.length;
        return auras[nextIndex];
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [showImage, isHoveringOrb]);

  // Craftsmanship Timeline Auto-play
  const [isHoveringTimeline, setIsHoveringTimeline] = useState<boolean>(false);
  useEffect(() => {
    if (activeTab !== "Craftsmanship" || isHoveringTimeline) return;
    const interval = setInterval(() => {
      setActiveProcessStep((prev) => (prev + 1) % 4);
    }, 6000); // Auto-advance every 6 seconds
    return () => clearInterval(interval);
  }, [activeTab, isHoveringTimeline]);

  // The Perfumer States
  const [activeJournalEntry, setActiveJournalEntry] = useState<number>(0);
  const [hoveredOrganNote, setHoveredOrganNote] = useState<string | null>(null);
  const [activeInterview, setActiveInterview] = useState<number | null>(null);

  // Interview Data
  const interviewData = [
    {
      q: "What defines a Fluxora fragrance?",
      a: "Tension. A beautiful scent is never just one note; it is a contradiction. We pair the heavy, suffocating warmth of oud with the biting cold of bergamot. It is the balance of opposites that creates our signature."
    },
    {
      q: "Why do you insist on macerating for six months?",
      a: "Time is the ultimate solvent. We can extract the purest oils in the world, but if we do not give them time in dark oak to speak to one another, to blend and mature, the perfume remains flat. Patience is our most expensive ingredient."
    },
    {
      q: "Is synthetic biology ever used in your atelier?",
      a: "Never. We believe in the pure botanical matrix. Our lab is an apothecary, not a factory. We rely entirely on sustainable, cold-pressed extractions and natural tinctures to capture the true soul of the plant."
    }
  ];

  // Journal Entries Data
  const journalEntries = [
    {
      title: "Midnight in Kyoto",
      date: "October 14",
      content: "The temple wood is damp from the sudden autumn rain. Hinoki and burning incense create a stillness that I must capture. This will form the structural backbone of our next creation.",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop",
      location: "Kyoto, Japan"
    },
    {
      title: "The Grasse Morning",
      date: "May 02",
      content: "Before dawn, the Jasmine Grandiflorum is most volatile. We work in darkness, relying entirely on scent. The absolute we pressed today is the purest I have experienced in a decade.",
      image: "https://images.unsplash.com/photo-1595123550441-d377e017de6a?q=80&w=800&auto=format&fit=crop",
      location: "Grasse, France"
    },
    {
      title: "Calabrian Sun",
      date: "August 28",
      content: "Bergamot needs the brutal sun and the salty coastal wind to develop its sharp edge. I spent hours with the harvesters today. The zest oil is biting, exactly what we need to contrast the heavy agarwood.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
      location: "Calabria, Italy"
    }
  ];

  // Fragrance Organ Data
  const organNotes = [
    { id: "iris", name: "Iris Pallida", icon: Flower2, color: "text-purple-400", desc: "A powdery, woody floral that grounds our compositions with unmatched elegance. Sourced directly from Florence." },
    { id: "oud", name: "Black Agarwood", icon: Flame, color: "text-amber-500", desc: "The dark, resinous heart of our Signature Collection. Rich, smoky, and dangerously complex." },
    { id: "bergamot", name: "Winter Bergamot", icon: Wind, color: "text-blue-400", desc: "The sharp, luminous opening note. Cold-pressed to preserve the delicate, volatile top notes." },
    { id: "vetiver", name: "Absolute Vetiver", icon: Droplet, color: "text-emerald-400", desc: "Earthy, damp, and lingering. The ultimate fixative that ensures our scents last through the night." }
  ];

  
  // Perfume-centric Navigation Items
  const navItems: NavItem[] = [
    { 
      id: "home", 
      label: "Home", 
      hasDropdown: false
    },
    { id: "works", label: "Craftsmanship", hasDropdown: false },
    { id: "nose", label: "The Perfumer", hasDropdown: false },
    { id: "blends", label: "Olfactory Journey", hasDropdown: false },
    { id: "journal", label: "Editorial", hasDropdown: false }
  ];

  // Helper mapping fragrance categories to actual theme accents
  const getThemeConfig = () => {
    switch (accentColor) {
      case "amber":
        return {
          glow: "rgba(249, 115, 22, 0.15)",
          text: "text-amber-500",
          textBg: "bg-amber-500/10",
          bg: "bg-amber-600",
          hoverBg: "hover:bg-amber-550",
          border: "border-amber-500/20",
          borderHover: "border-amber-500/50",
          ring: "ring-amber-500/30",
          bullet: "bg-amber-500",
          accentHex: "#ea580c",
          vibeName: "Imperial Amber & Oud",
          vibeDesc: "Warm, lingering luxury built on resinous balsamic oils and ancient dark agarwood.",
          ingredientIcon: Flame
        };
      case "violet":
        return {
          glow: "rgba(168, 85, 247, 0.15)",
          text: "text-purple-400",
          textBg: "bg-purple-500/10",
          bg: "bg-purple-600",
          hoverBg: "hover:bg-purple-550",
          border: "border-purple-500/20",
          borderHover: "border-purple-500/50",
          ring: "ring-purple-500/30",
          bullet: "bg-purple-500",
          accentHex: "#9333ea",
          vibeName: "Velvet Violet & Iris",
          vibeDesc: "Sophisticated, powdery floral arrangements anchored with luxury Florentine Orris butter.",
          ingredientIcon: Flower2
        };
      case "marine":
        return {
          glow: "rgba(59, 130, 246, 0.15)",
          text: "text-blue-400",
          textBg: "bg-blue-500/10",
          bg: "bg-blue-600",
          hoverBg: "hover:bg-blue-550",
          border: "border-blue-500/20",
          borderHover: "border-blue-500/50",
          ring: "ring-blue-500/30",
          bullet: "bg-blue-500",
          accentHex: "#2563eb",
          vibeName: "Aegean Marine & Citrus",
          vibeDesc: "Ethereal breeze laden with Sicilian Bergamot, sea minerals, and sun-bleached driftwood.",
          ingredientIcon: Wind
        };
      case "vetiver":
        return {
          glow: "rgba(16, 185, 129, 0.15)",
          text: "text-emerald-400",
          textBg: "bg-emerald-500/10",
          bg: "bg-emerald-600",
          hoverBg: "hover:bg-emerald-555",
          border: "border-emerald-500/20",
          borderHover: "border-emerald-500/50",
          ring: "ring-emerald-500/30",
          bullet: "bg-emerald-500",
          accentHex: "#10b981",
          vibeName: "Sacred Vetiver & Oakmoss",
          vibeDesc: "Damp morning forest air combined with cold-pressed patchouli and absolute vetiver stalks.",
          ingredientIcon: Droplet
        };
    }
  };

  const themeConfig = getThemeConfig();
  const IconIngredient = themeConfig.ingredientIcon;

  // Calculate simulated concentration based on user note sliders
  const totalConcentration = Math.round((topNoteIntensity + heartNoteIntensity + baseNoteIntensity) / 3);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-amber-500 selection:text-black font-sans w-full">
      
      {/* BACKGROUND VIDEO ALIGNED TO THE RIGHT CORNER WITH SCREEN BLENDING AND CONVENTIONAL GRADIENT BLENDER */}
      <AnimatePresence>
        {activeTab === "Home" && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute right-0 top-[20vh] w-full md:w-[42%] h-[60vh] md:h-[75vh] md:right-12 pointer-events-none z-0 overflow-hidden mix-blend-screen"
          >
            <video 
              ref={videoRef}
              src="https://res.cloudinary.com/dnaqcoofz/video/upload/q_auto/f_auto/v1781758941/Perfume_bottle_with_rising_smoke_202606181301_hb0wdi.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-100"
            />
            {/* Soft feathering gradients to dissolve the box boundary entirely while preserving perfume bottle label clarity */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60" />
            {/* Central mask simulator - widened viewport significantly to keep the Dolce & Gabbana bottle imprint crisp and fully visible */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,#000000_95%)] opacity-50" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER / NAVIGATION BAR */}
      <motion.nav 
        id="navbar-container" 
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1], delay: 2.8 }}
        className="sticky top-0 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-50 backdrop-blur-md bg-black/30"
      >
        
        {/* Brand / Logo */}
        <div 
          id="logo-wrapper"
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => window.location.reload()}
        >
          <div className="relative w-9 h-9 items-center justify-center flex">
            <span className="absolute inset-0 rounded-lg bg-gradient-to-tr from-amber-600/30 via-amber-500/20 to-amber-300/10 opacity-80 blur-xs group-hover:scale-110 transition-transform duration-700" />
            <img src={fluxoraLogo} alt="Fluxora Logo" className="w-full h-full relative z-10 object-contain drop-shadow-md" />
          </div>
          <span className="text-xl font-light tracking-[0.2em] uppercase font-sans text-white">
            Fluxora
          </span>
        </div>

        {/* Center Nav Items */}
        <div 
          id="nav-links-pills"
          className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-2 bg-white/5 backdrop-blur-md rounded-full px-3 py-2 border border-white/10"
          onMouseLeave={() => setShowFeaturesDropdown(false)}
        >
          {navItems.map((item) => {
            const isSelected = activeTab === item.label;
            return (
              <div 
                key={item.id} 
                className="relative"
              >
                <button
                  id={`nav-link-${item.id}`}
                  onClick={() => setActiveTab(item.label)}
                  className={`whitespace-nowrap text-xs tracking-[0.1em] uppercase px-5 py-2 rounded-full font-light transition-all duration-700 flex items-center gap-1 cursor-pointer ${
                    isSelected 
                      ? "text-white bg-white/10" 
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              </div>
            );
          })}
        </div>


      </motion.nav>



      {/* HERO SECTION MAIN BODY */}
      <AnimatePresence mode="wait">
        {activeTab === "Home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full"
          >
            <main className="relative max-w-7xl mx-auto px-6 pt-16 pb-32 z-10 min-h-[90vh]">
        
        {/* LEFT-ALIGNED LAYOUT WITH DELIBERATELY SLOWED PREMIUM ENTRANCE */}
        <motion.div
          id="hero-content-parent"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 3.2, ease: [0.16, 1, 0.3, 1], delay: 1.1 }}
          className="max-w-4xl mr-auto flex flex-col items-start"
        >
          
          {/* Massively Beautiful & Clean Display Heading - Crafted for Luxury Haute Parfumerie */}
          <h1
            id="hero-header-text"
            className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem] xl:text-[6.2rem] leading-[1.1] pb-1 tracking-tight font-display text-left font-normal max-w-4xl"
          >
            <span className="italic font-light text-neutral-300 pr-4">Liquid</span>Smoke
            <br />
            <span className="inline-flex flex-wrap items-baseline gap-x-4 mt-2">
              <span className="text-zinc-500 font-sans tracking-[0.2em] uppercase text-2xl lg:text-3xl relative top-[-10px]">Haute</span>
              <span className="italic font-normal text-white tracking-tight select-none pb-2">
                Parfumerie
              </span>
            </span>
          </h1>

          <p className="mt-8 text-lg text-neutral-400 max-w-2xl leading-relaxed font-light tracking-wide">
            Discover our exclusive collection of bespoke fragrances crafted with the finest ingredients. Elevate your sensory aura with our signature liquid smoke extractions.
          </p>

          <div className="mt-12">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="group relative inline-flex items-center justify-center gap-4 bg-transparent border-[0.5px] border-white/30 text-white font-light px-10 py-4 rounded-full hover:border-white hover:bg-white/5 transition-colors duration-700 cursor-pointer overflow-hidden backdrop-blur-sm"
            >
              <span className="text-xs uppercase tracking-[0.2em] font-sans">Discover The Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-700 text-neutral-400 group-hover:text-white" />
            </motion.button>
          </div>







        </motion.div>

      </main>

      {/* 1. SIGNATURE COLLECTION */}
      <section className="relative w-full bg-[#050505] py-40 px-6 border-t border-white/5 z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6"
          >
            <div>
              <span className="block text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 font-sans">Chapter I</span>
              <h2 className="text-5xl md:text-6xl font-display text-white mb-6 font-normal">The Signature Collection</h2>
              <p className="text-neutral-400 max-w-xl text-lg font-light leading-relaxed">Three pillars of olfactory excellence. Each extraction is an exploration of distinct, luxurious raw materials sourced globally.</p>
            </div>
            <button className="group flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-neutral-400 border-b-[0.5px] border-white/20 pb-2 hover:text-white hover:border-white transition-all duration-700 cursor-pointer">
              Explore All <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-700" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
            {/* Oud Imperial */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col items-center bg-transparent border-[0.5px] border-white/10 rounded-none p-10 hover:border-white/30 hover:bg-white/5 transition-colors duration-700 cursor-pointer overflow-hidden col-span-12 md:col-span-5 md:mt-32"
            >
              <div className="relative w-full aspect-[3/4] mb-10 overflow-hidden">
                <img src="/oud_imperial.png" alt="Oud Imperial Perfume" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1.5s] ease-out" />
              </div>
              <h3 className="text-3xl font-display text-white mb-3 font-normal">Oud Imperial</h3>
              <p className="text-amber-500/80 text-xs tracking-[0.2em] uppercase mb-8 font-sans">Warm & Resinous</p>
              <div className="w-full flex justify-between text-[10px] text-neutral-500 border-t-[0.5px] border-white/10 pt-6 font-sans uppercase tracking-[0.1em]">
                <span>Top: Saffron</span>
                <span>Heart: Agarwood</span>
                <span>Base: Amber</span>
              </div>
            </motion.div>

            {/* Velvet Iris */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="group relative flex flex-col items-center bg-transparent border-[0.5px] border-white/10 rounded-none p-10 hover:border-white/30 hover:bg-white/5 transition-colors duration-700 cursor-pointer overflow-hidden col-span-12 md:col-span-6 md:col-start-7"
            >
              <div className="relative w-full aspect-square mb-10 overflow-hidden">
                <img src="/velvet_iris.png" alt="Velvet Iris Perfume" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1.5s] ease-out" />
              </div>
              <h3 className="text-3xl font-display text-white mb-3 font-normal">Velvet Iris</h3>
              <p className="text-purple-400/80 text-xs tracking-[0.2em] uppercase mb-8 font-sans">Powdery & Floral</p>
              <div className="w-full flex justify-between text-[10px] text-neutral-500 border-t-[0.5px] border-white/10 pt-6 font-sans uppercase tracking-[0.1em]">
                <span>Top: Bergamot</span>
                <span>Heart: Orris</span>
                <span>Base: Musk</span>
              </div>
            </motion.div>

            {/* Aegean Marine */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="group relative flex flex-col items-center bg-transparent border-[0.5px] border-white/10 rounded-none p-10 hover:border-white/30 hover:bg-white/5 transition-colors duration-700 cursor-pointer overflow-hidden col-span-12 md:col-span-5 md:col-start-4 md:-mt-16 z-10"
            >
              <div className="relative w-full aspect-[4/5] mb-10 overflow-hidden">
                <img src="/aegean_marine.png" alt="Aegean Marine Perfume" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1.5s] ease-out" />
              </div>
              <h3 className="text-3xl font-display text-white mb-3 font-normal">Aegean Marine</h3>
              <p className="text-blue-400/80 text-xs tracking-[0.2em] uppercase mb-8 font-sans">Fresh & Mineral</p>
              <div className="w-full flex justify-between text-[10px] text-neutral-500 border-t-[0.5px] border-white/10 pt-6 font-sans uppercase tracking-[0.1em]">
                <span>Top: Sea Salt</span>
                <span>Heart: Cypress</span>
                <span>Base: Driftwood</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. THE ART OF EXTRACTION (MOVED TO CRAFTSMANSHIP) */}

      {/* 3. THE OLFACTORY PYRAMID */}
      <section className="relative w-full bg-[#050505] py-40 px-6 border-t border-white/5 z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-start">
          
          {/* Sticky Left Column */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-32">
            <span className="block text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 font-sans">Chapter III</span>
            <h2 className="text-5xl md:text-6xl font-display text-white mb-6 font-normal">The Olfactory Pyramid</h2>
            <p className="text-neutral-400 text-lg font-light leading-relaxed">Understanding the architecture of a Fluxora fragrance. A symphony of notes designed to evolve with your body chemistry over time.</p>
          </div>

          {/* Scrolling Right Column (Vertical Stack) */}
          <div className="w-full lg:w-2/3 flex flex-col gap-12 lg:gap-32">
            {/* Top Notes */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-10 p-10 bg-transparent border-[0.5px] border-white/10 hover:border-white/30 transition-colors duration-700"
            >
              <div className="w-20 h-20 shrink-0 rounded-full bg-transparent flex items-center justify-center border-[0.5px] border-white/20 group-hover:border-white/50 group-hover:scale-110 transition-all duration-700">
                <Wind className="w-8 h-8 text-neutral-400 group-hover:text-white transition-colors duration-700" />
              </div>
              <div>
                <h3 className="text-3xl font-display text-white mb-4 font-normal">Top Notes</h3>
                <p className="text-neutral-400 mb-6 font-light leading-relaxed max-w-lg">The first impression. Fleeting, vibrant, and energetic components that evaporate quickly.</p>
                <div className="flex flex-wrap gap-4 text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-sans">
                  <span>Sicilian Bergamot</span>
                  <span className="text-white/20">•</span>
                  <span>Pink Pepper</span>
                  <span className="text-white/20">•</span>
                  <span>Wild Mint</span>
                </div>
              </div>
            </motion.div>

            {/* Heart Notes */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-10 p-10 bg-transparent border-[0.5px] border-white/10 hover:border-white/30 transition-colors duration-700"
            >
              <div className="w-20 h-20 shrink-0 rounded-full bg-transparent flex items-center justify-center border-[0.5px] border-white/40 group-hover:border-white group-hover:scale-110 transition-all duration-700">
                <Flower2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-3xl font-display text-white mb-4 font-normal">Heart Notes</h3>
                <p className="text-neutral-400 mb-6 font-light leading-relaxed max-w-lg">The core aura. Rich, full-bodied botanicals that emerge just as the top notes dissipate.</p>
                <div className="flex flex-wrap gap-4 text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-sans">
                  <span>Florentine Iris</span>
                  <span className="text-white/20">•</span>
                  <span>Damask Rose</span>
                  <span className="text-white/20">•</span>
                  <span>Madagascar Ylang</span>
                </div>
              </div>
            </motion.div>

            {/* Base Notes */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-10 p-10 bg-transparent border-[0.5px] border-white/10 hover:border-white/30 transition-colors duration-700"
            >
              <div className="w-20 h-20 shrink-0 rounded-full bg-transparent flex items-center justify-center border-[0.5px] border-white/20 group-hover:border-white/50 group-hover:scale-110 transition-all duration-700">
                <Droplet className="w-8 h-8 text-neutral-400 group-hover:text-white transition-colors duration-700" />
              </div>
              <div>
                <h3 className="text-3xl font-display text-white mb-4 font-normal">Base Notes</h3>
                <p className="text-neutral-400 mb-6 font-light leading-relaxed max-w-lg">The lasting memory. Heavy, molecular compounds that bind to the skin for hours.</p>
                <div className="flex flex-wrap gap-4 text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-sans">
                  <span>Absolute Vetiver</span>
                  <span className="text-white/20">•</span>
                  <span>Dark Agarwood</span>
                  <span className="text-white/20">•</span>
                  <span>Oakmoss Extract</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. AURA VISUALIZER */}
      <section className="relative w-full bg-[#050505] py-40 px-6 overflow-hidden z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="text-center mb-24">
            <span className="block text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 font-sans">Chapter IV</span>
            <h2 className="text-5xl md:text-6xl font-display text-white mb-6 font-normal">Discover Your Aura</h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-light leading-relaxed">Hover over our signature profiles to visualize the sensory aura. Let the colors guide you to your perfect bespoke match.</p>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-16">
            
            {/* Left Controls */}
            <div className="flex flex-col gap-6 w-full lg:w-1/3 z-20">
              {[
                { id: "woody", label: "Woody & Resinous", desc: "Smoldering amber and dark agarwood." },
                { id: "floral", label: "Floral & Powdery", desc: "Delicate iris and damask rose." }
              ].map((item) => (
                <motion.div 
                  key={item.id}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  onMouseEnter={() => { setActiveAura(item.id as any); setIsHoveringOrb(true); }}
                  onMouseLeave={() => setIsHoveringOrb(false)}
                  onClick={() => { setActiveAura(item.id as any); setShowImage(true); }}
                  className={`relative p-8 border-[0.5px] transition-colors duration-700 cursor-pointer overflow-hidden backdrop-blur-md ${activeAura === item.id ? 'border-white/50 bg-white/10' : 'border-white/10 bg-transparent hover:border-white/30 hover:bg-white/5'}`}
                >
                  <h4 className="text-2xl font-display text-white mb-3 font-normal">{item.label}</h4>
                  <p className="text-sm text-neutral-400 font-light">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Center Orb Visualizer */}
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center pointer-events-none">
              <AnimatePresence>
                <motion.div
                  key={activeAura}
                  initial={{ scale: 0.8, opacity: 0, filter: "blur(20px)" }}
                  animate={{ scale: 1, opacity: 1, filter: "blur(40px)" }}
                  exit={{ scale: 1.1, opacity: 0, filter: "blur(60px)" }}
                  transition={{ type: "spring", stiffness: 60, damping: 20 }}
                  className="absolute w-full h-full rounded-full mix-blend-screen pointer-events-none"
                  style={{
                    background: 
                      activeAura === "woody" ? "radial-gradient(circle, rgba(217,119,6,0.8) 0%, rgba(180,83,9,0.4) 50%, transparent 80%)" :
                      activeAura === "floral" ? "radial-gradient(circle, rgba(147,51,234,0.8) 0%, rgba(107,33,168,0.4) 50%, transparent 80%)" :
                      activeAura === "fresh" ? "radial-gradient(circle, rgba(59,130,246,0.8) 0%, rgba(29,78,216,0.4) 50%, transparent 80%)" :
                      "radial-gradient(circle, rgba(220,38,38,0.8) 0%, rgba(153,27,27,0.4) 50%, transparent 80%)"
                  }}
                />
              </AnimatePresence>
              
              {/* Inner Core Content */}
              <AnimatePresence mode="wait">
                {!showImage ? (
                  <motion.div 
                    key="sparkle"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: [1, 1.05, 1] }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute z-10 w-32 h-32 rounded-full backdrop-blur-xl border border-white/20 bg-black/20 flex items-center justify-center shadow-2xl"
                  >
                    <motion.div
                      animate={{ opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Sparkle className="w-8 h-8 text-white/80" />
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key={`bottle-${activeAura}`}
                    initial={{ scale: 0.9, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="absolute z-10 flex flex-col items-center justify-center pointer-events-none"
                  >
                    <div className="relative w-32 h-48 md:w-40 md:h-56 rounded-xl overflow-hidden border border-white/20 shadow-2xl backdrop-blur-xl bg-black/40">
                      <img 
                        src={
                          activeAura === "woody" ? "/oud_imperial.png" : 
                          activeAura === "floral" ? "/velvet_iris.png" : 
                          activeAura === "fresh" ? "/aegean_marine.png" : 
                          "/oud_imperial.png"
                        } 
                        alt="Perfume Match" 
                        className="w-full h-full object-cover opacity-90 mix-blend-screen"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                      <div className="absolute bottom-4 left-0 w-full text-center">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/80 font-mono">
                          {activeAura === "woody" ? "Oud Imperial" : activeAura === "floral" ? "Velvet Iris" : activeAura === "fresh" ? "Aegean Marine" : "Oud Imperial"}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Controls */}
            <div className="flex flex-col gap-6 w-full lg:w-1/3 z-20">
              {[
                { id: "fresh", label: "Fresh & Aquatic", desc: "Ocean spray and sicilian bergamot." },
                { id: "spicy", label: "Dark & Spicy", desc: "Pink pepper and smoky vetiver." }
              ].map((item) => (
                <motion.div 
                  key={item.id}
                  whileHover={{ scale: 1.02, x: -4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  onMouseEnter={() => { setActiveAura(item.id as any); setIsHoveringOrb(true); }}
                  onMouseLeave={() => setIsHoveringOrb(false)}
                  onClick={() => { setActiveAura(item.id as any); setShowImage(true); }}
                  className={`relative p-8 border-[0.5px] transition-colors duration-700 cursor-pointer overflow-hidden backdrop-blur-md ${activeAura === item.id ? 'border-white/50 bg-white/10' : 'border-white/10 bg-transparent hover:border-white/30 hover:bg-white/5'}`}
                >
                  <h4 className="text-2xl font-display text-white mb-3 font-normal">{item.label}</h4>
                  <p className="text-sm text-neutral-400 font-light">{item.desc}</p>
                </motion.div>
              ))}
            </div>

          </div>

          <div className="mt-20">
            <button className="text-xs text-neutral-400 font-sans uppercase tracking-[0.2em] border-b-[0.5px] border-white/30 pb-2 hover:text-white hover:border-white transition-colors duration-700 cursor-pointer">
              Find Your Match
            </button>
          </div>

        </div>
      </section>
      
      </motion.div>
      )}

      {activeTab === "Craftsmanship" && (
        <motion.div
          key="craftsmanship"
          initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: "blur(10px)", y: -20 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-full relative z-10 min-h-screen pt-16 pb-40"
        >
          {/* THE ATELIER (Former Art of Extraction) */}
          <section className="relative w-full px-6 mb-32">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
              <motion.div 
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="flex-1 space-y-12"
              >
                <span className="block text-xs tracking-[0.3em] uppercase text-neutral-500 font-sans">The Atelier</span>
                <h2 className="text-5xl md:text-7xl font-display text-white leading-[1.1] font-normal">
                  Zero-Chemical Synthetics.<br/>
                  <span className="text-neutral-500 italic">Pure Botanical Matrix.</span>
                </h2>
                <p className="text-lg text-neutral-400 leading-loose max-w-lg font-light">
                  Our extractions begin at dawn. Sustainably harvested absolute vetiver from Madagascar and pure Iris root from Florence are cold-pressed and matured in dark oak. Every premium luxury bottle is individually hand-poured, waxed, and numbered by artisans in our Grasse atelier.
                </p>
                <div className="flex items-center gap-12 pt-8 border-t-[0.5px] border-white/10">
                  <div className="flex flex-col gap-2">
                    <span className="text-4xl font-display text-white font-normal">100%</span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-sans">Natural Oils</span>
                  </div>
                  <div className="w-[0.5px] h-12 bg-white/10" />
                  <div className="flex flex-col gap-2">
                    <span className="text-4xl font-display text-white font-normal">6 Mo.</span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-sans">Maceration</span>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="flex-1 w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden relative border-[0.5px] border-white/10 group"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-10 pointer-events-none" />
                <video 
                  ref={extractionVideoRef}
                  src="https://res.cloudinary.com/dnaqcoofz/video/upload/v1782269815/Perfume_bottle_reveal_black_back__202606241056_qwgx9a.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
                />
              </motion.div>
            </div>
          </section>

          {/* THE GLOBAL SOURCING LEDGER */}
          <motion.section 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full max-w-7xl mx-auto px-6 mb-40"
          >
            <div className="flex flex-col lg:flex-row gap-16 border-t border-white/10 pt-20">
              {/* Left: Location List */}
              <div className="w-full lg:w-1/3 flex flex-col gap-8">
                <span className="text-xs tracking-[0.3em] uppercase text-neutral-500 font-sans">Sourcing Ledger</span>
                <div className="flex flex-col">
                  {[
                    { id: "grasse", name: "Grasse, France", crop: "Jasmine Grandiflorum" },
                    { id: "madagascar", name: "Madagascar", crop: "Absolute Vanilla" },
                    { id: "calabria", name: "Calabria, Italy", crop: "Bergamot Extract" },
                    { id: "florence", name: "Florence, Italy", crop: "Orris Butter" }
                  ].map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => setActiveSourcing(loc.id)}
                      className={`text-left py-6 border-b-[0.5px] border-white/10 group transition-all duration-700 relative overflow-hidden ${
                        activeSourcing === loc.id ? "text-white" : "text-neutral-600 hover:text-neutral-300"
                      }`}
                    >
                      <div className="flex flex-col gap-2 relative z-10">
                        <span className="text-2xl font-display font-normal">{loc.name}</span>
                        <span className="text-[10px] uppercase tracking-[0.2em] font-sans">{loc.crop}</span>
                      </div>
                      {activeSourcing === loc.id && (
                        <motion.div 
                          layoutId="sourcing-active"
                          className="absolute inset-0 bg-white/5 pointer-events-none"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Right: Ingredient Detail Card */}
              <div className="w-full lg:w-2/3 flex items-center justify-center bg-[#050505] border-[0.5px] border-white/10 p-12 lg:p-20 relative overflow-hidden min-h-[400px]">
                {/* Dynamic Ingredient Glow Background */}
                <AnimatePresence>
                  <motion.div
                    key={`glow-${activeSourcing}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 0.15, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    className="absolute inset-0 z-0 pointer-events-none"
                    style={{
                      background: 
                        activeSourcing === "grasse" ? "radial-gradient(circle at center, rgba(147,51,234,0.8) 0%, transparent 70%)" :
                        activeSourcing === "madagascar" ? "radial-gradient(circle at center, rgba(217,119,6,0.8) 0%, transparent 70%)" :
                        activeSourcing === "calabria" ? "radial-gradient(circle at center, rgba(16,185,129,0.8) 0%, transparent 70%)" :
                        "radial-gradient(circle at center, rgba(59,130,246,0.8) 0%, transparent 70%)"
                    }}
                  />
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSourcing}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col w-full"
                  >
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-8 bg-white/5 backdrop-blur-md"
                    >
                      <Compass className="w-5 h-5 text-neutral-400" />
                    </motion.div>
                    {activeSourcing === "grasse" && (
                      <>
                        <h3 className="text-4xl md:text-5xl font-display text-white mb-6 font-normal">Midnight Jasmine</h3>
                        <p className="text-neutral-400 font-light leading-relaxed max-w-lg mb-8">
                          Hand-picked precisely at midnight when the olfactory profile is at its peak. It takes over 8,000 blooms to yield a single milliliter of our absolute.
                        </p>
                      </>
                    )}
                    {activeSourcing === "madagascar" && (
                      <>
                        <h3 className="text-4xl md:text-5xl font-display text-white mb-6 font-normal">Black Vanilla</h3>
                        <p className="text-neutral-400 font-light leading-relaxed max-w-lg mb-8">
                          Sourced from the deep forests of the Sambava region. The pods are sun-cured for nine months until they crystallize with pure vanillin.
                        </p>
                      </>
                    )}
                    {activeSourcing === "calabria" && (
                      <>
                        <h3 className="text-4xl md:text-5xl font-display text-white mb-6 font-normal">Winter Bergamot</h3>
                        <p className="text-neutral-400 font-light leading-relaxed max-w-lg mb-8">
                          Cold-pressed entirely by hand using the traditional 'spugna' sponge method to ensure the delicate zests are never bruised by machinery.
                        </p>
                      </>
                    )}
                    {activeSourcing === "florence" && (
                      <>
                        <h3 className="text-4xl md:text-5xl font-display text-white mb-6 font-normal">Orris Butter</h3>
                        <p className="text-neutral-400 font-light leading-relaxed max-w-lg mb-8">
                          The roots of the Iris Pallida are aged underground for three years, yielding a rare, powdery butter that costs more than solid gold.
                        </p>
                      </>
                    )}
                    <div className="flex gap-12 mt-auto pt-8 border-t-[0.5px] border-white/10">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-sans mb-1">Extraction</span>
                        <span className="text-sm text-white font-light">
                          {activeSourcing === "grasse" ? "Solvent" : activeSourcing === "madagascar" ? "Tincture" : activeSourcing === "calabria" ? "Cold Press" : "Distillation"}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-sans mb-1">Yield</span>
                        <span className="text-sm text-white font-light">
                          {activeSourcing === "grasse" ? "0.12%" : activeSourcing === "madagascar" ? "2.5%" : activeSourcing === "calabria" ? "0.50%" : "0.01%"}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.section>

          {/* THE DISTILLATION PROCESS TIMELINE */}
          <motion.section 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full bg-[#050505] py-32 px-6 border-t border-white/5"
          >
            <div className="max-w-7xl mx-auto flex flex-col">
              <div className="text-center mb-24">
                <span className="block text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 font-sans">The Process</span>
                <h2 className="text-5xl md:text-6xl font-display text-white mb-6 font-normal">From Soil to Skin</h2>
              </div>
              
              {/* Timeline Nav */}
              <div className="flex items-center justify-between relative mb-20">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-white/10 z-0" />
                {[
                  { step: 1, label: "Harvest" },
                  { step: 2, label: "Extraction" },
                  { step: 3, label: "Maceration" },
                  { step: 4, label: "Bottling" }
                ].map((item, idx) => (
                  <button
                    key={item.step}
                    onClick={() => setActiveProcessStep(idx)}
                    className="relative z-10 flex flex-col items-center gap-4 group cursor-pointer"
                  >
                    <div className="relative flex items-center justify-center w-4 h-4">
                      {activeProcessStep === idx && (
                        <motion.div
                          animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                          className="absolute inset-0 rounded-full bg-white/30"
                        />
                      )}
                      <div className={`w-4 h-4 rounded-full transition-all duration-700 relative z-10 ${
                        activeProcessStep === idx ? "bg-white scale-125 shadow-[0_0_15px_rgba(255,255,255,0.8)]" : 
                        activeProcessStep > idx ? "bg-white/50" : "bg-[#050505] border border-white/20 group-hover:border-white/60"
                      }`} />
                    </div>
                    <span className={`text-[10px] uppercase tracking-[0.2em] font-sans transition-colors duration-700 absolute top-8 w-24 text-center -ml-10 ${
                      activeProcessStep === idx ? "text-white" : "text-neutral-500"
                    }`}>{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Timeline Content */}
              <div 
                className="w-full bg-transparent border-[0.5px] border-white/10 relative p-12 md:p-20 min-h-[300px]"
                onMouseEnter={() => setIsHoveringTimeline(true)}
                onMouseLeave={() => setIsHoveringTimeline(false)}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProcessStep}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col md:flex-row items-center gap-12"
                  >
                    <div className="flex-1">
                      <motion.span 
                        initial={{ opacity: 0, y: 30, scale: 0.85 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        className="text-6xl md:text-8xl font-display text-white/10 font-normal absolute top-8 left-8 md:top-12 md:left-12 pointer-events-none"
                      >
                        0{activeProcessStep + 1}
                      </motion.span>
                      <div className="pl-0 md:pl-24 pt-16 md:pt-0">
                        <h3 className="text-3xl md:text-4xl font-display text-white mb-6 font-normal">
                          {activeProcessStep === 0 && "The Dawn Harvest"}
                          {activeProcessStep === 1 && "Cold Enfleurage"}
                          {activeProcessStep === 2 && "Dark Oak Maceration"}
                          {activeProcessStep === 3 && "The Final Pour"}
                        </h3>
                        <p className="text-neutral-400 font-light leading-relaxed mb-8">
                          {activeProcessStep === 0 && "Our botanicals are harvested strictly between 4:00 AM and 6:00 AM, before the morning sun evaporates the delicate volatile oils."}
                          {activeProcessStep === 1 && "A painstaking process of pressing flowers into odorless fat. This ancient technique extracts the purest molecular structures without the use of damaging heat."}
                          {activeProcessStep === 2 && "The raw essences are combined and left to rest in charred oak barrels. Over six months, the chaotic molecules bind and mature into a stable, deeply complex matrix."}
                          {activeProcessStep === 3 && "Each crystal bottle is hand-poured in our Grasse atelier, sealed with black wax, stamped with our insignia, and individually numbered."}
                        </p>
                      </div>
                    </div>
                    
                    {/* Technical Readout */}
                    <div className="w-full md:w-1/3 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12 flex flex-col gap-6">
                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-sans">Temperature</span>
                        <div className="flex items-center gap-3">
                          <Activity className="w-4 h-4 text-white/40" />
                          <motion.span 
                            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-xl font-display text-white"
                          >
                            {activeProcessStep === 0 && "14°C"}
                            {activeProcessStep === 1 && "22°C"}
                            {activeProcessStep === 2 && "18°C"}
                            {activeProcessStep === 3 && "24°C"}
                          </motion.span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-sans">Duration</span>
                        <div className="flex items-center gap-3">
                          <Terminal className="w-4 h-4 text-white/40" />
                          <motion.span 
                            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="text-xl font-display text-white"
                          >
                            {activeProcessStep === 0 && "2 Hours"}
                            {activeProcessStep === 1 && "72 Hours"}
                            {activeProcessStep === 2 && "6 Months"}
                            {activeProcessStep === 3 && "10 Mins"}
                          </motion.span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </motion.section>

        </motion.div>
      )}

      {activeTab === "The Perfumer" && (
        <motion.div
          key="perfumer"
          initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: "blur(10px)", y: -20 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-full relative z-10 min-h-screen pt-16 pb-40"
        >
          {/* SECTION 1: THE MANIFESTO (HERO) */}
          <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center px-6 overflow-hidden border-b-[0.5px] border-white/10">
            {/* Cinematic Background */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-black/70 z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1616854199516-724d1a0d8c07?q=80&w=2000&auto=format&fit=crop" 
                alt="Perfumer Lab" 
                className="w-full h-full object-cover grayscale opacity-40 mix-blend-screen"
              />
            </div>
            
            <div className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="block text-xs tracking-[0.3em] uppercase text-neutral-500 mb-8 font-sans"
              >
                The Master's Vision
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.5, delay: 0.8 }}
                className="text-4xl md:text-6xl lg:text-7xl font-display text-white mb-10 font-normal leading-tight"
              >
                "Scent is the invisible ink<br />
                <span className="italic text-neutral-400">with which we write our memories.</span>"
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 1.5 }}
                className="text-neutral-300 font-light text-lg md:text-xl max-w-2xl leading-relaxed"
              >
                I do not merely mix ingredients; I orchestrate emotions. Every bottle is a study in tension—light against shadow, fire against water, memory against desire.
              </motion.p>
            </div>
          </section>

          {/* SECTION 2: THE MASTER'S JOURNAL */}
          <section className="relative w-full bg-[#050505] py-32 px-6 border-b-[0.5px] border-white/10 z-10">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
              
              {/* Journal Entries List */}
              <div className="w-full lg:w-1/3 flex flex-col gap-6">
                <span className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-4 font-sans">The Travel Journal</span>
                {journalEntries.map((entry, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveJournalEntry(idx)}
                    className={`text-left p-6 border-[0.5px] transition-all duration-700 relative overflow-hidden group ${
                      activeJournalEntry === idx ? "border-white/40 bg-white/5" : "border-white/10 hover:border-white/20 bg-transparent"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className={`text-xl font-display transition-colors duration-700 ${activeJournalEntry === idx ? "text-white" : "text-neutral-400 group-hover:text-neutral-200"}`}>{entry.title}</span>
                      <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-neutral-600">{entry.date}</span>
                    </div>
                    <span className="text-xs text-neutral-500 font-sans tracking-wide">{entry.location}</span>
                  </button>
                ))}
              </div>

              {/* Journal Visualizer */}
              <div className="w-full lg:w-2/3 h-[500px] relative border-[0.5px] border-white/10 p-8 flex items-center justify-center overflow-hidden bg-black/40 backdrop-blur-sm">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeJournalEntry}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col md:flex-row gap-8 w-full h-full items-center"
                  >
                    <div className="w-full md:w-1/2 h-64 md:h-full relative overflow-hidden rounded-sm border-[0.5px] border-white/20">
                      <img 
                        src={journalEntries[activeJournalEntry].image} 
                        alt={journalEntries[activeJournalEntry].title}
                        className="w-full h-full object-cover grayscale mix-blend-screen opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col justify-center">
                      <Quote className="w-8 h-8 text-white/20 mb-6" />
                      <p className="text-neutral-300 font-light leading-loose text-lg italic">
                        {journalEntries[activeJournalEntry].content}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* SECTION 3: THE FRAGRANCE ORGAN */}
          <section className="relative w-full bg-[#050505] py-32 px-6 z-10">
            <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
              <span className="block text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 font-sans">L'Orgue à Parfums</span>
              <h2 className="text-5xl md:text-6xl font-display text-white mb-16 font-normal">The Signature Palette</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                {organNotes.map((note) => {
                  const Icon = note.icon;
                  const isHovered = hoveredOrganNote === note.id;
                  return (
                    <div
                      key={note.id}
                      onMouseEnter={() => setHoveredOrganNote(note.id)}
                      onMouseLeave={() => setHoveredOrganNote(null)}
                      className="relative h-[350px] border-[0.5px] border-white/10 flex flex-col items-center justify-center p-8 overflow-hidden group cursor-pointer bg-black/20"
                    >
                      {/* Hover Gradient Background */}
                      <div 
                        className={`absolute inset-0 transition-opacity duration-700 pointer-events-none opacity-0 group-hover:opacity-10`}
                        style={{
                          background: `radial-gradient(circle at center, var(--tw-gradient-stops))`
                        }}
                      />
                      
                      <motion.div 
                        animate={{ y: isHovered ? -20 : 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="flex flex-col items-center z-10"
                      >
                        <div className={`w-16 h-16 rounded-full border-[0.5px] border-white/20 flex items-center justify-center mb-6 transition-all duration-700 bg-white/5 backdrop-blur-md ${isHovered ? 'scale-110 border-white/50' : ''}`}>
                          <Icon className={`w-6 h-6 transition-colors duration-700 ${isHovered ? note.color : 'text-neutral-500'}`} />
                        </div>
                        <h3 className="text-2xl font-display text-white font-normal mb-2 text-center">{note.name}</h3>
                      </motion.div>

                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.4 }}
                            className="absolute bottom-8 left-0 right-0 px-8 text-center z-10"
                          >
                            <p className="text-sm text-neutral-400 font-light leading-relaxed">
                              {note.desc}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      {/* Subtle scanner line effect on hover */}
                      <div className="absolute left-0 right-0 h-[1px] bg-white/20 transform -translate-y-full opacity-0 group-hover:opacity-100 transition-all duration-1000 top-0 group-hover:top-full z-0" />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 4: THE INTERVIEW (Q&A) */}
          <section className="relative w-full bg-[#050505] py-32 px-6 border-t-[0.5px] border-white/10 z-10">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-20">
                <span className="block text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 font-sans">The Dialogue</span>
                <h2 className="text-4xl md:text-5xl font-display text-white font-normal">A Conversation with the Nose</h2>
              </div>
              
              <div className="flex flex-col gap-4">
                {interviewData.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="border-b-[0.5px] border-white/10 overflow-hidden"
                  >
                    <button
                      onClick={() => setActiveInterview(activeInterview === idx ? null : idx)}
                      className="w-full flex items-center justify-between py-8 text-left group cursor-pointer"
                    >
                      <span className={`text-xl md:text-2xl font-display transition-colors duration-700 ${activeInterview === idx ? "text-white" : "text-neutral-400 group-hover:text-white"}`}>
                        {item.q}
                      </span>
                      <ChevronDown className={`w-6 h-6 transition-transform duration-700 ${activeInterview === idx ? "rotate-180 text-white" : "text-neutral-500"}`} />
                    </button>
                    
                    <AnimatePresence>
                      {activeInterview === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: "easeInOut" }}
                        >
                          <div className="pb-8 pr-12">
                            <p className="text-neutral-400 font-light leading-relaxed text-lg italic border-l-[0.5px] border-white/20 pl-6">
                              "{item.a}"
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </motion.div>
      )}

      {activeTab === "Olfactory Journey" && (
        <motion.div
          key="journey"
          initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: "blur(10px)", y: -20 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-full relative z-10"
        >
          <OlfactoryJourneySection />
        </motion.div>
      )}

      {activeTab === "Editorial" && (
        <motion.div
          key="editorial"
          initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: "blur(10px)", y: -20 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-full relative z-10 bg-[#050505]"
        >
          <EditorialSection />
        </motion.div>
      )}
      </AnimatePresence>

    </div>
  );
}

function OlfactoryJourneySection() {

  const journeyCards = [
    {
      id: "01",
      tag: "The Application",
      title: "The First Spritz",
      subtitle: "Volatile Awakening",
      content: "The initial impact is sharp and ephemeral. Citrus zests and cold spices hit the air, waking the senses before quickly evaporating to reveal the true character beneath.",
      color: "text-blue-400"
    },
    {
      id: "02",
      tag: "The Maturation",
      title: "Heart Bloom",
      subtitle: "Skin Chemistry",
      content: "As the liquid warms to your pulse points, the heavy florals and warm spices emerge. This is where the perfume binds with your unique chemistry, making it entirely yours.",
      color: "text-purple-400"
    },
    {
      id: "03",
      tag: "The Dry Down",
      title: "Base Resonance",
      subtitle: "Deep Anchors",
      content: "Hours later, the foundation is laid bare. Heavy molecular compounds—resins, woods, and musks—cling to the skin, providing a rich, smoldering warmth that lasts through the night.",
      color: "text-amber-500"
    },
    {
      id: "04",
      tag: "The Sillage",
      title: "The Invisible Trail",
      subtitle: "Aura Projection",
      content: "The wake you leave behind. A carefully calibrated diffusion that fills a room softly without suffocating it, lingering in the air long after you have departed.",
      color: "text-neutral-300"
    },
    {
      id: "05",
      tag: "The Memory",
      title: "The Ghost",
      subtitle: "Indelible Mark",
      content: "The scent trapped in the collar of a cashmere coat. The olfactory memory that permanently associates you with a specific moment in time.",
      color: "text-emerald-400"
    }
  ];

  return (
    <div className="w-full relative bg-[#050505] py-24 pb-48">
      <div className="text-center mb-32 relative z-0">
        <span className="block text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 font-sans">The Scent Experience</span>
        <h2 className="text-4xl md:text-5xl font-display text-white font-normal">Olfactory Journey</h2>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col px-4 md:px-8">
        {journeyCards.map((card, i) => (
          <div 
            key={card.id} 
            className="sticky w-full h-[75vh] md:h-[70vh] bg-[#080808] border-t border-x border-white/20 shadow-[0_-20px_50px_rgba(0,0,0,0.9)] rounded-t-[40px] overflow-hidden grid grid-cols-1 md:grid-cols-[45%_55%]"
            style={{ 
              top: `calc(10vh + ${i * 40}px)`
            }}
          >
            {/* Tab Header (Visible when stacked) */}
            <div className="absolute top-0 left-0 w-full h-[40px] px-8 md:px-12 flex items-center z-50 border-b border-white/5 bg-[#080808]/90 backdrop-blur-md">
              <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-neutral-400">
                <span className="text-white mr-4">{card.id}</span> {card.tag}
              </span>
            </div>

            {/* Left Content */}
            <div className="relative p-10 md:p-16 flex flex-col justify-center overflow-hidden z-10 md:pl-20 mt-[40px]">
              <div className="absolute top-8 left-4 font-display font-light text-[140px] md:text-[200px] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.05)] select-none z-0">
                {card.id}
              </div>
              
              <div className="relative z-10 mt-12 md:mt-0">
                <div className="w-12 h-[1px] mb-8 bg-gradient-to-r from-white/40 to-transparent" />
                
                <h2 className="text-3xl md:text-5xl font-display text-white mb-4 font-normal leading-tight">
                  {card.title} <br/>
                  <span className={`italic font-light ${card.color}`}>{card.subtitle}</span>
                </h2>
                
                <p className="text-neutral-400 font-light leading-relaxed text-sm md:text-base max-w-sm mb-12">
                  {card.content}
                </p>
                
                <div className="flex items-center gap-4 text-[10px] tracking-[0.2em] uppercase text-neutral-600">
                  <div className="w-8 h-[1px] bg-white/10" />
                  Chapter {card.id}
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative hidden md:block border-l-[0.5px] border-white/10 bg-[#030303] overflow-hidden mt-[40px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:32px_32px]" />
              <div className="absolute inset-0 flex items-center justify-center opacity-40">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="w-[400px] h-[400px] rounded-full border border-white/5 bg-gradient-to-tr from-transparent to-white/5"
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute w-[200px] h-[200px] rounded-full border border-white/10 bg-gradient-to-bl from-transparent to-white/10 backdrop-blur-md"
                />
              </div>
              <div className="absolute bottom-8 left-8 px-4 py-2 border-[0.5px] border-white/20 bg-black/40 backdrop-blur-md text-[9px] tracking-[0.2em] uppercase text-white z-20">
                {card.title} / Analysis
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <OlfactoryEpilogue />
    </div>
  );
}

function OlfactoryEpilogue() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Animations
  const dropletOpacity = useTransform(scrollYProgress, [0, 0.1, 0.8, 1], [0, 1, 1, 0]);
  const dropletScale = useTransform(scrollYProgress, [0, 0.3, 1], [0.5, 1, 1.5]);

  const ring1Y = useTransform(scrollYProgress, [0.3, 0.6], [0, -200]);
  const ring2Y = useTransform(scrollYProgress, [0.3, 0.6], [0, 0]);
  const ring3Y = useTransform(scrollYProgress, [0.3, 0.6], [0, 200]);
  
  const text1Opacity = useTransform(scrollYProgress, [0.1, 0.2, 0.3, 0.4], [0, 1, 1, 0]);
  const text2Opacity = useTransform(scrollYProgress, [0.4, 0.5, 0.7, 0.8], [0, 1, 1, 0]);
  const text3Opacity = useTransform(scrollYProgress, [0.75, 0.85, 1, 1], [0, 1, 1, 1]);

  return (
    <div ref={containerRef} className="h-[400vh] w-full bg-black relative mt-32">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* The Droplet / Rings */}
        <motion.div style={{ opacity: dropletOpacity, scale: dropletScale }} className="relative z-10 flex items-center justify-center">
          {/* Base Note Ring */}
          <motion.div style={{ y: ring3Y }} className="absolute w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full translate-x-4 border border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] bg-amber-500/5 flex items-center justify-center backdrop-blur-sm">
             <motion.span style={{ opacity: text2Opacity }} className="absolute bottom-8 md:bottom-12 text-[9px] uppercase tracking-[0.3em] text-amber-500/50">Base Notes / Anchors</motion.span>
          </motion.div>
          {/* Heart Note Ring */}
          <motion.div style={{ y: ring2Y }} className="absolute w-[200px] md:w-[350px] h-[200px] md:h-[350px] rounded-full border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] bg-purple-500/10 flex items-center justify-center backdrop-blur-md">
             <motion.span style={{ opacity: text2Opacity }} className="absolute bottom-6 md:bottom-8 text-[9px] uppercase tracking-[0.3em] text-purple-400/60">Heart Notes / Alchemy</motion.span>
          </motion.div>
          {/* Top Note Ring */}
          <motion.div style={{ y: ring1Y }} className="absolute w-[100px] md:w-[200px] h-[100px] md:h-[200px] rounded-full -translate-x-6 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] bg-blue-400/5 backdrop-blur-xl flex items-center justify-center">
             <motion.span style={{ opacity: text2Opacity }} className="absolute top-6 md:top-8 text-[9px] uppercase tracking-[0.3em] text-blue-300/80">Top Notes / Awakening</motion.span>
          </motion.div>
        </motion.div>

        {/* Cinematic Text */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <motion.div style={{ opacity: text1Opacity }} className="absolute text-center">
            <h2 className="text-3xl md:text-6xl font-display text-white font-normal mb-4 tracking-tight">
              A single <span className="italic font-light">drop...</span>
            </h2>
          </motion.div>
          
          <motion.div style={{ opacity: text2Opacity }} className="absolute text-center px-4">
            <h2 className="text-3xl md:text-5xl font-display text-white font-normal leading-tight tracking-tight">
              ...contains an entire <br/><span className="italic font-light text-neutral-400">ecosystem of molecules...</span>
            </h2>
          </motion.div>

          <motion.div style={{ opacity: text3Opacity }} className="absolute text-center px-4">
            <h2 className="text-4xl md:text-7xl font-display text-white font-normal mb-8">
              The Architecture <br/>of Memory
            </h2>
            <div className="w-px h-24 bg-gradient-to-b from-white/50 to-transparent mx-auto mb-8" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-500 font-sans">Olfactory Journey Complete</span>
          </motion.div>
        </div>

        {/* Background Ambient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:64px_64px] pointer-events-none z-0" />
      </div>
    </div>
  );
}

function EditorialSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const horizontalX = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const archiveArticles = [
    { title: "The Anatomy of Oud", tag: "Analysis", img: "/oud_imperial.png" },
    { title: "Synthetics vs Naturals", tag: "Debate", img: "/velvet_iris.png" },
    { title: "Grasse: The Dying Art", tag: "Sourcing", img: "/aegean_marine.png" },
    { title: "Minimalism in Scent", tag: "Design", img: "/oud_imperial.png" }
  ];

  return (
    <div className="w-full relative bg-[#050505] text-white">
      
      {/* SECTION 1: Asymmetric Bento Grid (Hero) */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-40">
        <div className="mb-20">
          <span className="block text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 font-sans">The Journal</span>
          <h2 className="text-5xl md:text-7xl font-display font-normal tracking-tight">Editorial</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Main Hero Article */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 group cursor-pointer relative"
          >
            <div className="w-full aspect-[16/10] overflow-hidden bg-white/5 mb-8">
              <img src="/velvet_iris.png" alt="Featured" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out mix-blend-screen opacity-80" />
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-sans block mb-4">Featured / Vol. IV</span>
            <h3 className="text-4xl md:text-5xl font-display font-normal mb-4">The Silence of <span className="italic font-light">Iris</span></h3>
            <p className="text-neutral-400 font-light max-w-lg leading-relaxed">Extracting the butter of the Iris pallida takes three years. Why patience remains the ultimate luxury in modern perfumery.</p>
          </motion.div>

          {/* Side Articles */}
          <div className="md:col-span-4 flex flex-col gap-8 md:gap-12 md:mt-32">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 bg-[#0a0a0a] border-[0.5px] border-white/10 group cursor-pointer hover:border-white/30 transition-colors duration-700"
            >
              <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 font-sans block mb-8">Interview</span>
              <h4 className="text-2xl font-display font-normal mb-6">"Perfection is when there is nothing left to <span className="italic">remove.</span>"</h4>
              <div className="w-8 h-[1px] bg-white/20" />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 bg-[#0a0a0a] border-[0.5px] border-white/10 group cursor-pointer hover:border-white/30 transition-colors duration-700 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,119,6,0.1),transparent_50%)] pointer-events-none" />
              <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 font-sans block mb-8">Sourcing</span>
              <h4 className="text-2xl font-display font-normal mb-6">The Ambergris Dilemma</h4>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">Navigating the ethical boundaries of oceanic sourcing.</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Cinematic Horizontal Scroll */}
      <div ref={containerRef} className="h-[300vh] w-full bg-[#020202]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center border-y border-white/5">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px]" />
          </div>

          <motion.div style={{ x: horizontalX }} className="flex min-w-max h-full">
            
            {/* Gallery Item 1 */}
            <div className="w-screen shrink-0 flex justify-center items-center">
              <div className="w-[80vw] md:w-[60vw] flex flex-col md:flex-row items-center gap-12 group">
                <div className="w-full md:w-3/5 aspect-[4/5] overflow-hidden bg-white/5 relative">
                   <img src="/oud_imperial.png" className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-70 group-hover:scale-105 transition-transform duration-[2s]" />
                   <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] pointer-events-none" />
                </div>
                <div className="w-full md:w-2/5">
                  <span className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 block font-sans">01 / The Raw Material</span>
                  <h3 className="text-5xl font-display mb-6 tracking-tight">Smoldering <br/><span className="italic font-light text-amber-500">Agarwood</span></h3>
                  <p className="text-neutral-400 font-light leading-relaxed">The infection that creates a masterpiece. Oud is born from defense, resulting in the most complex resin known to man.</p>
                </div>
              </div>
            </div>

            {/* Gallery Item 2 */}
            <div className="w-screen shrink-0 flex justify-center items-center">
              <div className="w-[80vw] md:w-[60vw] flex flex-col md:flex-row items-center gap-12 group">
                <div className="w-full md:w-3/5 aspect-[4/5] overflow-hidden bg-white/5 relative">
                   <img src="/aegean_marine.png" className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-70 group-hover:scale-105 transition-transform duration-[2s]" />
                   <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] pointer-events-none" />
                </div>
                <div className="w-full md:w-2/5">
                  <span className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 block font-sans">02 / The Extraction</span>
                  <h3 className="text-5xl font-display mb-6 tracking-tight">Cold <br/><span className="italic font-light text-blue-400">Enfleurage</span></h3>
                  <p className="text-neutral-400 font-light leading-relaxed">Reviving the ancient 18th-century technique of capturing delicate floral notes in odorless fat, preserving molecules that heat destroys.</p>
                </div>
              </div>
            </div>

            {/* Gallery Item 3 */}
            <div className="w-screen shrink-0 flex justify-center items-center">
              <div className="w-[80vw] md:w-[60vw] flex flex-col md:flex-row items-center gap-12 group">
                <div className="w-full md:w-3/5 aspect-[4/5] overflow-hidden bg-white/5 relative">
                   <img src="/velvet_iris.png" className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-70 group-hover:scale-105 transition-transform duration-[2s]" />
                   <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] pointer-events-none" />
                </div>
                <div className="w-full md:w-2/5">
                  <span className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 block font-sans">03 / The Form</span>
                  <h3 className="text-5xl font-display mb-6 tracking-tight">Liquid <br/><span className="italic font-light text-purple-400">Architecture</span></h3>
                  <p className="text-neutral-400 font-light leading-relaxed">The final vessel. A monolithic glass construct designed to trap light and preserve the molecular integrity of the juice.</p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>

      {/* SECTION 3: Brutalist Index (Archives) */}
      <div className="w-full bg-black py-40 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-32 flex justify-between items-end border-b-[0.5px] border-white/20 pb-8">
            <h2 className="text-4xl font-display font-light">The Archives</h2>
            <span className="text-xs tracking-[0.2em] uppercase text-neutral-500 font-sans">Index</span>
          </div>

          <div className="flex flex-col relative z-10">
            {archiveArticles.map((article, i) => (
              <motion.div 
                key={i}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group border-b-[0.5px] border-white/10 py-12 cursor-pointer flex flex-col md:flex-row md:items-center justify-between relative hover:bg-white/[0.02] transition-colors duration-500 px-4 -mx-4"
              >
                <div className="flex items-center gap-12 z-10">
                  <span className="text-sm font-sans text-neutral-600 tracking-[0.2em]">{(i+1).toString().padStart(2, '0')}</span>
                  <h3 className="text-4xl md:text-6xl font-display font-normal text-neutral-400 group-hover:text-white transition-colors duration-500 tracking-tight">{article.title}</h3>
                </div>
                <div className="z-10 mt-6 md:mt-0 ml-16 md:ml-0">
                  <span className="text-[10px] uppercase tracking-[0.2em] px-4 py-2 border-[0.5px] border-white/20 text-neutral-400 group-hover:border-white/50 group-hover:text-white transition-colors duration-500 rounded-full font-sans">
                    {article.tag}
                  </span>
                </div>

                {/* Hover Reveal Image */}
                <AnimatePresence>
                  {hoveredIndex === i && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.9, rotate: 5 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="absolute right-1/4 top-1/2 -translate-y-1/2 w-64 aspect-[3/4] z-0 pointer-events-none overflow-hidden hidden md:block border-[0.5px] border-white/20 shadow-2xl"
                    >
                      <img src={article.img} className="w-full h-full object-cover mix-blend-screen opacity-60" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

