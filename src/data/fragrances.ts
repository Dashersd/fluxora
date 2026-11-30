import type { AuraProfile, Fragrance, NavItem, PyramidStage } from "../types/fluxora";

export const NAV_ITEMS: NavItem[] = [
  {
    id: "home",
    slug: "home",
    label: "Home",
    summary: "Signature collection and sensory aura visualizer",
  },
  {
    id: "craftsmanship",
    slug: "craftsmanship",
    label: "Craftsmanship",
    summary: "Grasse atelier, sourcing ledger, and distillation",
  },
  {
    id: "perfumer",
    slug: "perfumer",
    label: "The Perfumer",
    summary: "Manifesto, travel dispatches, and fragrance organ",
  },
  {
    id: "journey",
    slug: "journey",
    label: "Olfactory Journey",
    summary: "From volatile awakening to indelible base resonance",
  },
  {
    id: "editorial",
    slug: "editorial",
    label: "Editorial",
    summary: "Essays, raw material studies, and house archives",
  },
];

export const FRAGRANCES: Fragrance[] = [
  {
    id: "oud-imperial",
    slug: "oud-imperial",
    name: "Oud Imperial",
    family: "Warm & Resinous",
    auraKey: "woody",
    tagline: "Charred Assam agarwood suspended in liquid saffron and amber resin.",
    description:
      "Built around aged dark agarwood and cold-pressed saffron threads, Oud Imperial settles into a dry, smoldering amber trail that clings to wool and skin well past midnight.",
    story:
      "Macerated for six full months inside lightly charred French oak vessels, this extraction balances the dense heat of wild resin with a brief, metallic crack of red saffron.",
    image: "/oud_imperial.png",
    imageAlt: "Oud Imperial glass flacon with brushed gold cap resting on dark stone amidst warm smoke",
    aspectClass: "aspect-[4/5]",
    concentration: "32% Extrait de Parfum",
    maceration: "6 Months in Charred Oak",
    origin: "Grasse & Assam",
    batchCode: "FX-26-014",
    price50ml: "$265",
    price100ml: "$390",
    intensity: 92,
    longevityHours: "14 to 16 hrs",
    sillage: "Enveloping",
    pyramid: {
      top: ["Red Saffron", "Black Cardamom", "Bitter Orange Peel"],
      heart: ["Assam Agarwood", "Labdanum Resin", "Smoked Incense"],
      base: ["Baltic Amber", "Sandalwood Heart", "Charred Oak"],
    },
    auraGlow:
      "radial-gradient(circle, rgba(212,163,102,0.58) 0%, rgba(154,84,28,0.28) 48%, transparent 74%)",
    auraRingTint: "rgba(212, 163, 102, 0.38)",
  },
  {
    id: "velvet-iris",
    slug: "velvet-iris",
    name: "Velvet Iris",
    family: "Powdery & Floral",
    auraKey: "floral",
    tagline: "Three-year Florentine orris butter veiled in shadowed violet leaf and white musk.",
    description:
      "An architectural floral stripped of sweetness. Velvet Iris opens with crisp bergamot rind before surrendering to cool, suede-like iris rhizome butter and warm ambrette seed.",
    story:
      "The rhizomes of Iris pallida rest underground for three winters before curing in Tuscan stone cellars. The resulting butter lends a hushed, tactile cashmere depth.",
    image: "/velvet_iris.png",
    imageAlt: "Velvet Iris sculpted purple glass perfume flacon resting on dark slate surrounded by iris petals",
    aspectClass: "aspect-square",
    concentration: "28% Extrait de Parfum",
    maceration: "6 Months in Stone Amphora",
    origin: "Florence & Grasse",
    batchCode: "FX-26-021",
    price50ml: "$250",
    price100ml: "$370",
    intensity: 76,
    longevityHours: "10 to 12 hrs",
    sillage: "Intimate",
    pyramid: {
      top: ["Calabrian Bergamot", "Crushed Violet Leaf", "Angelica Seed"],
      heart: ["Florentine Orris Butter", "Damask Rose", "Heliotrope"],
      base: ["Ambrette Seed", "Soft White Musk", "Atlas Cedar"],
    },
    auraGlow:
      "radial-gradient(circle, rgba(168,124,205,0.55) 0%, rgba(102,58,146,0.26) 48%, transparent 74%)",
    auraRingTint: "rgba(168, 124, 205, 0.35)",
  },
  {
    id: "aegean-marine",
    slug: "aegean-marine",
    name: "Aegean Marine",
    family: "Fresh & Mineral",
    auraKey: "fresh",
    tagline: "Cold salt spray over dark coastal stone, crushed cypress needle, and bleached cedar.",
    description:
      "Sharp, mineral, and bracingly clear. Aegean Marine captures the moment winter sea wind strikes wet basalt cliffs, anchored by resinous Mediterranean cypress and dry driftwood.",
    story:
      "Hand-pressed Calabrian citrus oils are blended with natural botanical marine tinctures and wild green cypress harvested along steep Aegean slopes at first light.",
    image: "/aegean_marine.png",
    imageAlt: "Aegean Marine frosted translucent blue perfume bottle perched on wet dark river stones",
    aspectClass: "aspect-[4/5]",
    concentration: "24% Eau de Parfum Intense",
    maceration: "4 Months in Dark Glass",
    origin: "Calabria & Cyclades",
    batchCode: "FX-26-009",
    price50ml: "$235",
    price100ml: "$345",
    intensity: 70,
    longevityHours: "9 to 11 hrs",
    sillage: "Crisp & Airy",
    pyramid: {
      top: ["Sea Salt Mist", "Winter Bergamot", "Wild Crushed Mint"],
      heart: ["Aegean Cypress", "Blue Rosemary", "Wet Mineral Accord"],
      base: ["Sun-Bleached Driftwood", "White Ambergris Accord", "Haitian Vetiver"],
    },
    auraGlow:
      "radial-gradient(circle, rgba(108,162,214,0.55) 0%, rgba(44,96,158,0.25) 48%, transparent 74%)",
    auraRingTint: "rgba(108, 162, 214, 0.36)",
  },
  {
    id: "smoked-vetiver",
    slug: "smoked-vetiver",
    name: "Smoked Vetiver",
    family: "Dark & Spicy",
    auraKey: "spicy",
    tagline: "Wild Madagascar vetiver root seared with cracked pink pepper and black clove.",
    description:
      "Earthy, nocturnal, and electric. Smoked Vetiver pairs the damp soil intensity of cold-distilled vetiver roots with dry pink peppercorn and dark birch smoke.",
    story:
      "Distilled over slow wood fires in small copper stills, our vetiver absolute retains its raw root earthiness while cold spices sharpen the opening arc.",
    image: "/oud_imperial.png",
    imageToneClass: "hue-rotate-[-22deg] saturate-[1.15] brightness-[0.86] contrast-[1.08]",
    imageAlt: "Smoked Vetiver dark spiced crystal flacon resting on charred volcanic stone",
    aspectClass: "aspect-square",
    concentration: "30% Extrait de Parfum",
    maceration: "6 Months in Charred Oak",
    origin: "Madagascar & Grasse",
    batchCode: "FX-26-033",
    price50ml: "$255",
    price100ml: "$380",
    intensity: 86,
    longevityHours: "12 to 15 hrs",
    sillage: "Structured",
    pyramid: {
      top: ["Madagascar Pink Pepper", "Black Clove Bud", "Grapefruit Zest"],
      heart: ["Roasted Vetiver Root", "Hinoki Bark", "Guaiac Wood"],
      base: ["Oakmoss Absolute", "Birch Tar Smoke", "Dark Patchouli"],
    },
    auraGlow:
      "radial-gradient(circle, rgba(196,92,68,0.56) 0%, rgba(128,44,32,0.26) 48%, transparent 74%)",
    auraRingTint: "rgba(196, 92, 68, 0.38)",
  },
];

export const SIGNATURE_FRAGRANCES = FRAGRANCES.slice(0, 3);

export const OLFACTORY_PYRAMID: PyramidStage[] = [
  {
    id: "top",
    title: "Top Notes",
    timeframe: "0 to 20 min",
    volatility: "High Volatility",
    description:
      "The first architectural impression. Crisp citrus rinds and cold spices brighten the air immediately upon contact, clearing space for the heart to unfold.",
    ingredients: ["Sicilian Bergamot", "Pink Peppercorn", "Wild Crushed Mint"],
  },
  {
    id: "heart",
    title: "Heart Notes",
    timeframe: "20 min to 4 hrs",
    volatility: "Core Structure",
    description:
      "The emotional body of the composition. Pressed florals, dense roots, and balsamic resins emerge as warmth rises from the pulse points.",
    ingredients: ["Florentine Orris", "Damask Rose", "Madagascar Ylang"],
  },
  {
    id: "base",
    title: "Base Notes",
    timeframe: "4 to 16 hrs",
    volatility: "Slow Fixative",
    description:
      "The lasting signature. Heavy botanical molecules bind closely with skin chemistry, leaving a dark, smoldering trail long after evening falls.",
    ingredients: ["Absolute Vetiver", "Assam Agarwood", "Oakmoss Extract"],
  },
];

export const AURA_PROFILES: AuraProfile[] = [
  {
    id: "woody",
    label: "Woody & Resinous",
    shortDesc: "Smoldering Baltic amber and charred Assam agarwood.",
    fragranceId: "oud-imperial",
    matchedName: "Oud Imperial",
    notesPreview: ["Saffron", "Agarwood", "Amber"],
    radialGradient:
      "radial-gradient(circle, rgba(212,163,102,0.72) 0%, rgba(152,88,30,0.34) 48%, transparent 75%)",
    accentRing: "rgba(212, 163, 102, 0.45)",
    bottleImage: "/oud_imperial.png",
    bottleAlt: "Oud Imperial matched perfume flacon",
  },
  {
    id: "floral",
    label: "Floral & Powdery",
    shortDesc: "Aged Florentine orris butter and twilight damask rose.",
    fragranceId: "velvet-iris",
    matchedName: "Velvet Iris",
    notesPreview: ["Bergamot", "Orris", "White Musk"],
    radialGradient:
      "radial-gradient(circle, rgba(164,118,204,0.68) 0%, rgba(92,52,140,0.32) 48%, transparent 75%)",
    accentRing: "rgba(164, 118, 204, 0.42)",
    bottleImage: "/velvet_iris.png",
    bottleAlt: "Velvet Iris matched perfume flacon",
  },
  {
    id: "fresh",
    label: "Fresh & Aquatic",
    shortDesc: "Cold mineral sea spray and hand-pressed winter bergamot.",
    fragranceId: "aegean-marine",
    matchedName: "Aegean Marine",
    notesPreview: ["Sea Salt", "Cypress", "Driftwood"],
    radialGradient:
      "radial-gradient(circle, rgba(98,158,214,0.68) 0%, rgba(36,86,148,0.30) 48%, transparent 75%)",
    accentRing: "rgba(98, 158, 214, 0.42)",
    bottleImage: "/aegean_marine.png",
    bottleAlt: "Aegean Marine matched perfume flacon",
  },
  {
    id: "spicy",
    label: "Dark & Spicy",
    shortDesc: "Cracked Madagascar pink pepper and roasted vetiver root.",
    fragranceId: "smoked-vetiver",
    matchedName: "Smoked Vetiver",
    notesPreview: ["Pink Pepper", "Vetiver", "Birch Smoke"],
    radialGradient:
      "radial-gradient(circle, rgba(196,92,68,0.68) 0%, rgba(124,42,30,0.32) 48%, transparent 75%)",
    accentRing: "rgba(196, 92, 68, 0.44)",
    bottleImage: "/oud_imperial.png",
    bottleToneClass: "hue-rotate-[-22deg] saturate-[1.15] brightness-[0.86] contrast-[1.08]",
    bottleAlt: "Smoked Vetiver matched perfume flacon",
  },
];
