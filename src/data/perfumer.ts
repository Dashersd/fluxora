import type {
  InterviewEntry,
  JournalEntry,
  OrganIngredient,
} from "../types/fluxora";

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "kyoto",
    title: "Midnight in Kyoto",
    date: "October 14",
    location: "Kyoto, Japan",
    keyIngredient: "Wet Hinoki & Temple Incense",
    content:
      "The temple cypress is damp from sudden autumn rain. Wet hinoki wood and curling temple incense create a cool stillness that stays in the ribs. That quiet contrast forms the woody spine of our dark extractions.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop",
    fallbackImage: "https://picsum.photos/seed/fluxora-kyoto-hinoki/900/1100",
    imageAlt: "Dark rain-soaked Kyoto hinoki temple architecture in evening mist",
  },
  {
    id: "grasse",
    title: "The Grasse Morning",
    date: "May 02",
    location: "Grasse, France",
    keyIngredient: "Jasmine Grandiflorum",
    content:
      "Before sunrise, Jasmine Grandiflorum is at its most electric. We pick in blue-hour darkness, guided solely by scent. The cold-pressed absolute we drew this season carries an uncanny green brightness.",
    image: "https://images.unsplash.com/photo-1595123550441-d377e017de6a?q=80&w=1000&auto=format&fit=crop",
    fallbackImage: "https://picsum.photos/seed/fluxora-grasse-jasmine/900/1100",
    imageAlt: "Pre-dawn botanical blossoms glistening with dew in Grasse twilight",
  },
  {
    id: "calabria",
    title: "Calabrian Dusk",
    date: "August 28",
    location: "Calabria, Italy",
    keyIngredient: "Bitter Winter Bergamot",
    content:
      "Bergamot requires relentless coastal wind and limestone heat to sharpen its peel. Hours spent beside the press revealed an oil with clean bitterness, strong enough to slice straight through aged agarwood.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
    fallbackImage: "https://picsum.photos/seed/fluxora-calabria-coast/900/1100",
    imageAlt: "Coastal Calabrian shoreline and twilight horizon where winter bergamot ripens",
  },
];

export const ORGAN_INGREDIENTS: OrganIngredient[] = [
  {
    id: "iris",
    name: "Iris Pallida",
    botanicalName: "Iris pallida Lam.",
    origin: "Florence, Italy",
    role: "Heart Fixative",
    description:
      "A cool, suede-like floral root aged three years underground. Grounds sharp citrus openings with tactile, powdery composure.",
    iconKey: "iris",
  },
  {
    id: "oud",
    name: "Black Agarwood",
    botanicalName: "Aquilaria malaccensis",
    origin: "Assam, India",
    role: "Resinous Spine",
    description:
      "The dark, smoldering backbone of our signature extracts. Dense, balsamic, and layered with subtle leather and dry wood smoke.",
    iconKey: "oud",
  },
  {
    id: "bergamot",
    name: "Winter Bergamot",
    botanicalName: "Citrus bergamia",
    origin: "Calabria, Italy",
    role: "Luminous Opening",
    description:
      "Cold-pressed from late-autumn fruit to retain crisp bitter zest. Introduces light and architectural lift over heavy base notes.",
    iconKey: "bergamot",
  },
  {
    id: "vetiver",
    name: "Absolute Vetiver",
    botanicalName: "Chrysopogon zizanioides",
    origin: "Sambava, Madagascar",
    role: "Deep Anchor",
    description:
      "Earthy, damp, and smoky. Distilled slowly from wild roots to hold volatile accords against skin well into the following morning.",
    iconKey: "vetiver",
  },
];

export const INTERVIEW_ENTRIES: InterviewEntry[] = [
  {
    id: "tension",
    question: "What defines a Fluxora fragrance?",
    answer:
      "Tension. A memorable scent is never a single harmonious chord; it is a disciplined contradiction. We set the dense warmth of aged oud directly against the cold cut of winter bergamot. That pull between opposites creates our signature.",
  },
  {
    id: "maceration",
    question: "Why insist on macerating every batch for six months?",
    answer:
      "Time is the finest solvent available to a perfumer. Even with rare botanical oils, a freshly blended concentrate remains disjointed. Six months inside dark oak allows volatile molecules to settle, marry, and round into a single voice.",
  },
  {
    id: "botanicals",
    question: "How do you approach raw ingredients inside the atelier?",
    answer:
      "Our studio operates as a botanical apothecary rather than a chemical plant. We rely on traceable harvests, cold-pressed zests, slow enfleurage, and natural resin tinctures so every harvest retains living nuance.",
  },
  {
    id: "wearing",
    question: "Where should a high-concentration extrait be worn?",
    answer:
      "Apply lightly to warm pulse points and never rub the wrists together. Friction fractures the opening molecules before they can breathe. One spray at the collarbone and one behind the neck will evolve for fourteen hours.",
  },
];
