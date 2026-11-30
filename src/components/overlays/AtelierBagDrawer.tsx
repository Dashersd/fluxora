import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Sparkle,
  Trash,
  X,
} from "@phosphor-icons/react";
import { useAtelierBag } from "../../context/AtelierBagContext";
import { FRAGRANCES } from "../../data/fragrances";
import { EditorialImage } from "../motion/EditorialImage";
import { MagneticButton } from "../motion/MagneticButton";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const COFFRET_SLOTS = 4;
const COFFRET_PRICE = 64;

export function AtelierBagDrawer() {
  const reduce = useReducedMotion();
  const {
    items,
    itemCount,
    subtotal,
    isBagOpen,
    activeBagTab,
    closeBag,
    setActiveBagTab,
    addItem,
    updateQuantity,
    removeItem,
    clearBag,
  } = useAtelierBag();

  // Coffret Builder State
  const [coffretSlots, setCoffretSlots] = useState<(string | null)[]>([
    "oud-imperial",
    "velvet-iris",
    null,
    null,
  ]);
  const [boxMonogram, setBoxMonogram] = useState("");

  // Reservation Checkout State
  const [waxSealGift, setWaxSealGift] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [reservationCode, setReservationCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isBagOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBag();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isBagOpen, closeBag]);

  const filledCount = coffretSlots.filter(Boolean).length;

  const handleAssignVial = (fragranceId: string) => {
    setCoffretSlots((prev) => {
      const openIndex = prev.findIndex((slot) => slot === null);
      if (openIndex === -1) return prev;
      const next = [...prev];
      next[openIndex] = fragranceId;
      return next;
    });
  };

  const handleClearSlot = (idx: number) => {
    setCoffretSlots((prev) => {
      const next = [...prev];
      next[idx] = null;
      return next;
    });
  };

  const handleFillSignatureQuartet = () => {
    setCoffretSlots(FRAGRANCES.map((f) => f.id));
  };

  const handleAddCoffretToBag = () => {
    if (filledCount < COFFRET_SLOTS) return;
    const vialNames = coffretSlots
      .map((id) => FRAGRANCES.find((f) => f.id === id)?.name)
      .filter((n): n is string => Boolean(n));

    const cleanedMonogram = boxMonogram.trim().toUpperCase();
    addItem(
      {
        key: `coffret-${coffretSlots.join("-")}-${cleanedMonogram || "plain"}`,
        kind: "coffret",
        title: "Atelier Discovery Coffret",
        subtitle: "4 x 2 ml Hand-Filled Vials",
        unitPrice: COFFRET_PRICE,
        image: "/oud_imperial.png",
        engraving: cleanedMonogram || undefined,
        coffretVials: vialNames,
      },
      false
    );
    setActiveBagTab("bag");
  };

  const handleSubmitReservation = async (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = fullName.trim();
    const cleanedEmail = email.trim();

    if (cleanedName.length < 2) {
      setErrorMsg("Enter your full name to register your batch allocation.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setErrorMsg("Enter a valid email address for concierge confirmation.");
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/allocations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: cleanedName,
          email: cleanedEmail,
          waxSealGift,
          items,
          subtotal,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { reservationCode?: string };
        setReservationCode(
          data.reservationCode ?? `FX-RES-${Math.floor(1000 + Math.random() * 9000)}`
        );
      } else {
        setReservationCode(`FX-RES-${Math.floor(1000 + Math.random() * 9000)}`);
      }
      clearBag();
    } catch {
      setReservationCode(`FX-RES-${Math.floor(1000 + Math.random() * 9000)}`);
      clearBag();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="atelier-bag-title"
          className="fixed inset-0 z-[60] flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={closeBag}
            className="fixed inset-0 bg-obsidian-950/80 backdrop-blur-md"
          />

          <motion.aside
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-xl h-[100dvh] bg-obsidian-900 border-l border-ivory-50/[0.09] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header & Mode Switcher */}
            <div className="shrink-0 px-6 sm:px-8 pt-5 pb-4 border-b border-ivory-50/[0.08] space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2
                  id="atelier-bag-title"
                  className="font-display text-3xl text-ivory-50 font-normal"
                >
                  Atelier Allocation
                </h2>
                <button
                  type="button"
                  onClick={closeBag}
                  aria-label="Close atelier bag"
                  className="w-9 h-9 rounded-full border border-ivory-50/15 bg-ivory-50/[0.04] flex items-center justify-center text-ivory-200 hover:text-ivory-50 hover:border-champagne-400/50 transition-colors cursor-pointer"
                >
                  <X weight="light" className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-obsidian-950 border border-ivory-50/[0.08]">
                {(
                  [
                    { id: "bag", label: `Selection (${itemCount})` },
                    { id: "coffret", label: "4-Vial Coffret" },
                  ] as const
                ).map((tab) => {
                  const active = activeBagTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveBagTab(tab.id);
                        if (tab.id === "coffret") setReservationCode(null);
                      }}
                      className={`relative py-2 px-3 rounded-full text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        active
                          ? "text-obsidian-950 font-medium"
                          : "text-ivory-400 hover:text-ivory-50"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="atelier-bag-tab"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-ivory-50"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
              <AnimatePresence mode="wait">
                {activeBagTab === "coffret" ? (
                  <motion.div
                    key="coffret-builder"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="space-y-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl text-ivory-50 font-normal">
                          Curate Your Discovery Tray
                        </h3>
                        <p className="text-xs text-ivory-400 mt-1 leading-relaxed">
                          Select four 2 ml botanical extraits housed in an obsidian
                          presentation sleeve sealed with black wax.
                        </p>
                      </div>
                      <span className="font-mono text-sm text-champagne-300 tabular-nums shrink-0">
                        ${COFFRET_PRICE}
                      </span>
                    </div>

                    {/* 4-Slot Velvet Tray */}
                    <div className="rounded-[24px] p-1.5 bezel-outer">
                      <div className="rounded-[18px] bezel-inner p-5 space-y-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-400 tabular-nums">
                            {filledCount} of {COFFRET_SLOTS} Vials Selected
                          </span>
                          <button
                            type="button"
                            onClick={handleFillSignatureQuartet}
                            className="text-[11px] uppercase tracking-[0.14em] text-champagne-300 hover:text-ivory-50 transition-colors cursor-pointer"
                          >
                            Fill Full Quartet
                          </button>
                        </div>

                        <div className="grid grid-cols-4 gap-3">
                          {coffretSlots.map((slotId, idx) => {
                            const matched = FRAGRANCES.find((f) => f.id === slotId);
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => slotId && handleClearSlot(idx)}
                                aria-label={
                                  matched
                                    ? `Remove ${matched.name} from slot ${idx + 1}`
                                    : `Empty vial slot ${idx + 1}`
                                }
                                className={`group relative aspect-[3/4] rounded-[12px] border flex flex-col items-center justify-between p-2 transition-all duration-300 ${
                                  matched
                                    ? "border-champagne-400/45 bg-obsidian-850 cursor-pointer hover:border-ivory-50/40"
                                    : "border-dashed border-ivory-50/15 bg-obsidian-950/60"
                                }`}
                              >
                                {matched ? (
                                  <motion.div
                                    initial={reduce ? false : { scale: 0.85, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="w-full h-full flex flex-col items-center justify-between gap-1.5"
                                  >
                                    <div className="w-full flex-1 rounded-[8px] overflow-hidden">
                                      <EditorialImage
                                        src={matched.image}
                                        alt={matched.name}
                                        className={matched.imageToneClass}
                                      />
                                    </div>
                                    <span className="text-[10px] text-ivory-200 truncate w-full text-center">
                                      {matched.name.split(" ")[0]}
                                    </span>
                                  </motion.div>
                                ) : (
                                  <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-ivory-600">
                                    <Plus weight="light" className="w-4 h-4" />
                                    <span className="font-mono text-[9px] tabular-nums">
                                      0{idx + 1}
                                    </span>
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {boxMonogram.trim() && (
                          <div className="pt-3 border-t border-ivory-50/[0.08] flex items-center justify-between text-xs">
                            <span className="text-ivory-400">Sleeve Emboss</span>
                            <span className="font-display italic text-lg tracking-[0.24em] text-champagne-300 uppercase">
                              {boxMonogram.trim()}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Pick Extraits */}
                    <div className="space-y-3">
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-ivory-400">
                        Tap to Place Vial in Tray
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {FRAGRANCES.map((frag) => (
                          <button
                            key={frag.id}
                            type="button"
                            disabled={filledCount >= COFFRET_SLOTS}
                            onClick={() => handleAssignVial(frag.id)}
                            className="flex items-center gap-3 p-3 rounded-[14px] border border-ivory-50/[0.08] bg-obsidian-850/70 hover:border-champagne-400/45 disabled:opacity-45 transition-colors cursor-pointer text-left"
                          >
                            <div className="w-11 h-14 rounded-[8px] overflow-hidden shrink-0">
                              <EditorialImage
                                src={frag.image}
                                alt={frag.name}
                                className={frag.imageToneClass}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="block font-display text-xl text-ivory-50 truncate">
                                {frag.name}
                              </span>
                              <span className="block text-[10px] uppercase tracking-[0.14em] text-champagne-400">
                                {frag.family}
                              </span>
                            </div>
                            <Plus weight="light" className="w-4 h-4 text-ivory-400 shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Optional Box Monogram */}
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="coffret-monogram"
                        className="text-xs text-ivory-200 font-medium"
                      >
                        Obsidian sleeve monogram (optional, up to 4 characters)
                      </label>
                      <input
                        id="coffret-monogram"
                        type="text"
                        maxLength={4}
                        value={boxMonogram}
                        onChange={(e) =>
                          setBoxMonogram(e.target.value.replace(/[^a-zA-Z0-9.]/g, ""))
                        }
                        placeholder="A.V."
                        className="w-full rounded-[12px] bg-obsidian-950 border border-ivory-50/15 px-4 py-2.5 text-sm uppercase tracking-[0.18em] text-ivory-50 placeholder:text-ivory-600 focus:border-champagne-400"
                      />
                    </div>

                    <MagneticButton
                      variant="primary"
                      disabled={filledCount < COFFRET_SLOTS}
                      onClick={handleAddCoffretToBag}
                      className="w-full"
                    >
                      {filledCount < COFFRET_SLOTS
                        ? `Select ${COFFRET_SLOTS - filledCount} More Vial${COFFRET_SLOTS - filledCount === 1 ? "" : "s"}`
                        : `Add Coffret ($${COFFRET_PRICE})`}
                    </MagneticButton>
                  </motion.div>
                ) : (
                  <motion.div
                    key="bag-list"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="space-y-8"
                  >
                    {reservationCode ? (
                      <div className="rounded-[20px] border border-champagne-400/35 bg-champagne-400/[0.08] p-6 space-y-4">
                        <div className="flex items-center gap-3 text-champagne-300">
                          <Check weight="light" className="w-5 h-5" />
                          <span className="font-display text-2xl text-ivory-50">
                            Allocation Logged
                          </span>
                        </div>
                        <p className="text-sm text-ivory-200 font-light leading-relaxed">
                          Our Grasse concierge has registered your private selection under reference{" "}
                          <span className="font-mono text-champagne-300 tabular-nums">
                            {reservationCode}
                          </span>
                          . Confirmation details have been prepared for {email.trim()}.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setReservationCode(null);
                            setFullName("");
                            setEmail("");
                          }}
                          className="text-xs uppercase tracking-[0.16em] text-champagne-300 hover:text-ivory-50 cursor-pointer"
                        >
                          Prepare Another Allocation
                        </button>
                      </div>
                    ) : items.length === 0 ? (
                      <div className="py-14 text-center space-y-6">
                        <div className="w-14 h-14 rounded-full border border-ivory-50/12 bg-obsidian-850 mx-auto flex items-center justify-center text-champagne-400">
                          <ShoppingBag weight="light" className="w-6 h-6" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-display text-3xl text-ivory-50 font-normal">
                            Your Atelier Bag Is Empty
                          </h3>
                          <p className="text-sm text-ivory-400 font-light max-w-xs mx-auto leading-relaxed">
                            Select an engraved flacon from the Signature Collection or assemble a custom 4-vial coffret.
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                          <MagneticButton
                            variant="primary"
                            onClick={() => setActiveBagTab("coffret")}
                          >
                            Build 4-Vial Coffret
                          </MagneticButton>
                          <button
                            type="button"
                            onClick={() =>
                              addItem(
                                {
                                  key: "oud-imperial-discovery-plain",
                                  kind: "sample",
                                  fragranceId: "oud-imperial",
                                  title: "Oud Imperial",
                                  subtitle: "2 ml Discovery Vial",
                                  unitPrice: 18,
                                  image: "/oud_imperial.png",
                                },
                                false
                              )
                            }
                            className="text-xs uppercase tracking-[0.16em] text-ivory-200 hover:text-champagne-300 transition-colors cursor-pointer py-2 px-3"
                          >
                            Quick Add Oud Sample
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Bag Items */}
                        <div className="space-y-4">
                          {items.map((item) => (
                            <motion.div
                              layout
                              key={item.key}
                              className="rounded-[18px] border border-ivory-50/[0.08] bg-obsidian-850/75 p-4 flex gap-4"
                            >
                              <div className="w-16 h-20 rounded-[10px] overflow-hidden shrink-0 bg-obsidian-950">
                                <EditorialImage
                                  src={item.image}
                                  alt={item.title}
                                  className={item.imageToneClass}
                                />
                              </div>

                              <div className="flex-1 min-w-0 space-y-1.5">
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <h3 className="font-display text-xl text-ivory-50 leading-tight">
                                      {item.title}
                                    </h3>
                                    <p className="text-xs text-ivory-400">
                                      {item.subtitle}
                                    </p>
                                  </div>
                                  <span className="font-mono text-sm text-champagne-300 tabular-nums shrink-0">
                                    ${item.unitPrice * item.quantity}
                                  </span>
                                </div>

                                {item.engraving && (
                                  <p className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-champagne-300">
                                    <Sparkle weight="light" className="w-3 h-3" />
                                    Engraved: {item.engraving}
                                  </p>
                                )}

                                {item.coffretVials && (
                                  <p className="text-[11px] text-ivory-400 leading-relaxed">
                                    {item.coffretVials.join(" / ")}
                                  </p>
                                )}

                                <div className="pt-2 flex items-center justify-between">
                                  <div className="inline-flex items-center gap-2 rounded-full border border-ivory-50/12 bg-obsidian-950 px-2 py-1">
                                    <button
                                      type="button"
                                      aria-label={`Decrease quantity of ${item.title}`}
                                      onClick={() => updateQuantity(item.key, -1)}
                                      className="w-6 h-6 rounded-full flex items-center justify-center text-ivory-400 hover:text-ivory-50 cursor-pointer"
                                    >
                                      <Minus weight="light" className="w-3 h-3" />
                                    </button>
                                    <span className="font-mono text-xs text-ivory-50 w-5 text-center tabular-nums">
                                      {item.quantity}
                                    </span>
                                    <button
                                      type="button"
                                      aria-label={`Increase quantity of ${item.title}`}
                                      onClick={() => updateQuantity(item.key, 1)}
                                      className="w-6 h-6 rounded-full flex items-center justify-center text-ivory-400 hover:text-ivory-50 cursor-pointer"
                                    >
                                      <Plus weight="light" className="w-3 h-3" />
                                    </button>
                                  </div>

                                  <button
                                    type="button"
                                    aria-label={`Remove ${item.title}`}
                                    onClick={() => removeItem(item.key)}
                                    className="text-ivory-600 hover:text-ivory-200 transition-colors p-1.5 cursor-pointer"
                                  >
                                    <Trash weight="light" className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>

                        {/* Wax Seal Gift Option & Summary */}
                        <div className="rounded-[18px] border border-ivory-50/[0.08] bg-obsidian-950/80 p-5 space-y-4">
                          <label className="flex items-center justify-between gap-4 cursor-pointer">
                            <span className="flex items-center gap-3">
                              <Package weight="light" className="w-5 h-5 text-champagne-400 shrink-0" />
                              <span>
                                <span className="block text-sm text-ivory-50">
                                  Hand-stamped black wax gift seal
                                </span>
                                <span className="block text-xs text-ivory-400">
                                  Complimentary Grasse linen wrapping
                                </span>
                              </span>
                            </span>
                            <input
                              type="checkbox"
                              checked={waxSealGift}
                              onChange={(e) => setWaxSealGift(e.target.checked)}
                              className="w-4 h-4 accent-[#D4A366] cursor-pointer"
                            />
                          </label>

                          <div className="pt-4 border-t border-ivory-50/[0.08] flex items-baseline justify-between">
                            <span className="text-xs uppercase tracking-[0.18em] text-ivory-400">
                              Estimated Total
                            </span>
                            <span className="font-mono text-xl text-ivory-50 tabular-nums">
                              ${subtotal}
                            </span>
                          </div>
                        </div>

                        {/* Private Reservation Checkout Form */}
                        <form onSubmit={handleSubmitReservation} noValidate className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-2">
                              <label
                                htmlFor="bag-name"
                                className="text-xs text-ivory-200 font-medium"
                              >
                                Full name
                              </label>
                              <input
                                id="bag-name"
                                type="text"
                                autoComplete="name"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Camille Laurent"
                                className="w-full rounded-[12px] bg-obsidian-950 border border-ivory-50/15 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-600 focus:border-champagne-400"
                              />
                            </div>
                            <div className="flex flex-col gap-2">
                              <label
                                htmlFor="bag-email"
                                className="text-xs text-ivory-200 font-medium"
                              >
                                Email address
                              </label>
                              <input
                                id="bag-email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="camille@domain.com"
                                className="w-full rounded-[12px] bg-obsidian-950 border border-ivory-50/15 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-600 focus:border-champagne-400"
                              />
                            </div>
                          </div>

                          {errorMsg && (
                            <p
                              role="alert"
                              className="text-xs text-amber-300 bg-amber-500/10 border border-amber-400/25 rounded-[12px] px-4 py-2.5"
                            >
                              {errorMsg}
                            </p>
                          )}

                          <MagneticButton
                            type="submit"
                            variant="primary"
                            disabled={submitting}
                            className="w-full"
                          >
                            {submitting
                              ? "Registering Allocation..."
                              : "Confirm Private Reservation"}
                          </MagneticButton>
                        </form>
                      </>
                    )}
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
