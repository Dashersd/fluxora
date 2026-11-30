import type { JourneyChapter } from "../types/fluxora";

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "01",
    stageLabel: "The Application",
    title: "The First Spritz",
    subtitle: "Volatile Awakening",
    elapsed: "00:00 - 00:20",
    volatilityLevel: "High Lift",
    content:
      "The initial mist is crisp and immediate. Cold-pressed citrus rinds and cracked spices lift into the air, sharpening the senses before parting to reveal the heavier structure beneath.",
    keyNotes: ["Winter Bergamot", "Pink Pepper", "Sea Salt"],
    image: "/aegean_marine.png",
    imageAlt: "Aegean Marine frosted crystal flacon symbolizing crisp volatile top notes",
  },
  {
    id: "02",
    stageLabel: "The Maturation",
    title: "Heart Bloom",
    subtitle: "Skin Chemistry",
    elapsed: "00:20 - 04:00",
    volatilityLevel: "Mid Core",
    content:
      "As the concentrate warms across pulse points, Florentine orris, damask rose, and cypress oil open slowly. Here the composition binds with individual skin warmth and becomes distinctly yours.",
    keyNotes: ["Florentine Orris", "Damask Rose", "Aegean Cypress"],
    image: "/velvet_iris.png",
    imageAlt: "Velvet Iris flacon representing powdery floral heart notes",
  },
  {
    id: "03",
    stageLabel: "The Dry Down",
    title: "Base Resonance",
    subtitle: "Deep Anchors",
    elapsed: "04:00 - 12:00",
    volatilityLevel: "Dense Fixative",
    content:
      "Hours later, the structural foundation stands bare. Resins, dark woods, and roasted vetiver roots cling steadily to the skin, radiating dry, smoldering warmth through the night.",
    keyNotes: ["Assam Agarwood", "Baltic Amber", "Vetiver Root"],
    image: "/oud_imperial.png",
    imageAlt: "Oud Imperial flacon surrounded by warm smoke representing resinous base resonance",
  },
  {
    id: "04",
    stageLabel: "The Sillage",
    title: "The Invisible Trail",
    subtitle: "Measured Projection",
    elapsed: "Continuous",
    volatilityLevel: "Balanced Wake",
    content:
      "The quiet wake left across a room. Calibrated through six months of oak aging so the trail announces presence with poise rather than volume, lingering softly after departure.",
    keyNotes: ["Oakmoss", "Hinoki Bark", "Ambrette"],
    image: "/oud_imperial.png",
    imageToneClass: "hue-rotate-[-22deg] saturate-[1.15] brightness-[0.86] contrast-[1.08]",
    imageAlt: "Smoked Vetiver dark crystal flacon representing measured smoky sillage",
  },
  {
    id: "05",
    stageLabel: "The Memory",
    title: "The Ghost",
    subtitle: "Indelible Mark",
    elapsed: "24+ Hours",
    volatilityLevel: "Lasting Imprint",
    content:
      "The faint amber trace resting in the collar of a wool coat days later. An olfactory anchor that binds a single evening permanently to memory.",
    keyNotes: ["Charred Oak", "Birch Smoke", "White Musk"],
    image: "/velvet_iris.png",
    imageToneClass: "saturate-[0.55] brightness-[0.82] contrast-[1.12]",
    imageAlt: "Velvet Iris flacon in quiet chiaroscuro representing lasting olfactory memory",
  },
];
