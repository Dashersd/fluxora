export type AtmosphereOption =
  | "nocturnal-library"
  | "rain-stone"
  | "coastal-twilight"
  | "linen-gallery";

export type MaterialAffinityOption =
  | "charred-woods"
  | "powdery-roots"
  | "mineral-citrus"
  | "cracked-spice";

export type PresenceOption = "intimate" | "measured" | "enveloping";

export interface SommelierRequest {
  atmosphere: AtmosphereOption;
  materialAffinity: MaterialAffinityOption;
  presence: PresenceOption;
  memoryNote?: string;
}

export interface SommelierRecommendation {
  primaryFragranceId: "oud-imperial" | "velvet-iris" | "aegean-marine" | "smoked-vetiver";
  layeringFragranceId: "oud-imperial" | "velvet-iris" | "aegean-marine" | "smoked-vetiver";
  formulaTitle: string;
  perfumerNote: string;
  layeringRitual: string;
  wearWindow: string;
  batchReference: string;
  source: "gemini" | "atelier-engine";
}

type FragranceId = SommelierRecommendation["primaryFragranceId"];

export const SOMMELIER_OPTIONS = {
  atmospheres: [
    {
      id: "nocturnal-library" as const,
      label: "Nocturnal Library",
      detail: "Charred oak shelves, low candlelight, warm resinous stillness.",
    },
    {
      id: "rain-stone" as const,
      label: "Rain-Washed Stone",
      detail: "Wet volcanic slate, damp forest floor, quiet mineral air.",
    },
    {
      id: "coastal-twilight" as const,
      label: "Coastal Twilight",
      detail: "Cold salt spray over dark cliffs, wind-swept green cypress.",
    },
    {
      id: "linen-gallery" as const,
      label: "Quiet Linen Gallery",
      detail: "Cool architectural shadow, raw silk, hushed powdery iris.",
    },
  ],
  materials: [
    {
      id: "charred-woods" as const,
      label: "Charred Woods & Resin",
      detail: "Assam agarwood, saffron threads, warm Baltic amber.",
    },
    {
      id: "powdery-roots" as const,
      label: "Cool Powdery Roots",
      detail: "Aged Florentine orris butter, violet leaf, ambrette.",
    },
    {
      id: "mineral-citrus" as const,
      label: "Mineral Citrus & Salt",
      detail: "Hand-pressed winter bergamot, sea mist, coastal cypress.",
    },
    {
      id: "cracked-spice" as const,
      label: "Cracked Spice & Smoke",
      detail: "Roasted Madagascar vetiver, pink pepper, birch smoke.",
    },
  ],
  presences: [
    {
      id: "intimate" as const,
      label: "Intimate Skin Trail",
      detail: "Noticeable only within an arm's reach, composed and private.",
    },
    {
      id: "measured" as const,
      label: "Measured Poise",
      detail: "Balanced architectural diffusion that holds shape across hours.",
    },
    {
      id: "enveloping" as const,
      label: "Enveloping Presence",
      detail: "Deep nocturnal wake that lingers on wool and coats past midnight.",
    },
  ],
};

function sanitizeEmDashes(input: string): string {
  return input.replace(/[\u2014\u2013]/g, " - ").replace(/\s{2,}/g, " ").trim();
}

export function generateBatchReference(seedText: string): string {
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = (Math.abs(hash) % 8999) + 1000;
  return `FX-PRV-${num}`;
}

export function computeAtelierRecommendation(
  input: SommelierRequest
): SommelierRecommendation {
  const scores: Record<FragranceId, number> = {
    "oud-imperial": 0,
    "velvet-iris": 0,
    "aegean-marine": 0,
    "smoked-vetiver": 0,
  };

  // Atmosphere weights
  if (input.atmosphere === "nocturnal-library") {
    scores["oud-imperial"] += 4;
    scores["smoked-vetiver"] += 2;
  } else if (input.atmosphere === "rain-stone") {
    scores["smoked-vetiver"] += 4;
    scores["aegean-marine"] += 2;
  } else if (input.atmosphere === "coastal-twilight") {
    scores["aegean-marine"] += 4;
    scores["velvet-iris"] += 1;
  } else {
    scores["velvet-iris"] += 4;
    scores["aegean-marine"] += 2;
  }

  // Material affinity weights
  if (input.materialAffinity === "charred-woods") {
    scores["oud-imperial"] += 5;
    scores["smoked-vetiver"] += 2;
  } else if (input.materialAffinity === "powdery-roots") {
    scores["velvet-iris"] += 5;
    scores["oud-imperial"] += 1;
  } else if (input.materialAffinity === "mineral-citrus") {
    scores["aegean-marine"] += 5;
    scores["smoked-vetiver"] += 1;
  } else {
    scores["smoked-vetiver"] += 5;
    scores["oud-imperial"] += 2;
  }

  // Presence weights
  if (input.presence === "intimate") {
    scores["velvet-iris"] += 3;
    scores["aegean-marine"] += 1;
  } else if (input.presence === "measured") {
    scores["smoked-vetiver"] += 2;
    scores["aegean-marine"] += 2;
  } else {
    scores["oud-imperial"] += 3;
    scores["smoked-vetiver"] += 2;
  }

  // Optional memory keyword resonance
  const noteLower = (input.memoryNote ?? "").toLowerCase();
  if (/smoke|fire|wood|amber|oud|night|leather|warm|incense/.test(noteLower)) {
    scores["oud-imperial"] += 2;
  }
  if (/iris|silk|floral|rose|powder|paper|quiet|musk|velvet/.test(noteLower)) {
    scores["velvet-iris"] += 2;
  }
  if (/sea|salt|ocean|citrus|wind|fresh|cold|coast|blue|mint/.test(noteLower)) {
    scores["aegean-marine"] += 2;
  }
  if (/rain|earth|moss|pepper|spice|forest|vetiver|cedar|green/.test(noteLower)) {
    scores["smoked-vetiver"] += 2;
  }

  const ranked = (Object.entries(scores) as [FragranceId, number][]).sort(
    (a, b) => b[1] - a[1]
  );
  const primaryFragranceId = ranked[0][0];
  const layeringFragranceId = ranked[1][0];

  const formulaCatalog: Record<
    FragranceId,
    {
      title: string;
      note: string;
      window: string;
    }
  > = {
    "oud-imperial": {
      title: "Nocturne in Charred Oak",
      note: "Your palette gravitates toward dense, smoldering warmth anchored by raw botanical weight. Oud Imperial delivers six-month oak-aged agarwood tempered by red saffron for an unhurried evening signature.",
      window: "Autumn & Winter Evenings",
    },
    "velvet-iris": {
      title: "Study in Shadowed Orris",
      note: "You favor architectural restraint and tactile stillness over loud projection. Velvet Iris balances three-year Florentine orris butter against cool bergamot rind so the scent reads like brushed suede on skin.",
      window: "Year-Round Dusk & Gallery Hours",
    },
    "aegean-marine": {
      title: "Cold Basalt & Sea Wind",
      note: "Clarity and atmospheric tension define your profile. Aegean Marine pairs hand-pressed Calabrian bergamot with dark coastal cypress and mineral salinity that stays crisp without synthetic sweetness.",
      window: "Spring Morning through Coastal Dusk",
    },
    "smoked-vetiver": {
      title: "Volcanic Root & Spice",
      note: "Your preferences point directly to raw botanical earthiness sharpened by dry heat. Smoked Vetiver unites roasted Madagascar roots, cracked pink pepper, and faint birch smoke with disciplined structure.",
      window: "Cool Rainy Afternoons & Late Nights",
    },
  };

  const layeringNames: Record<FragranceId, string> = {
    "oud-imperial": "Oud Imperial",
    "velvet-iris": "Velvet Iris",
    "aegean-marine": "Aegean Marine",
    "smoked-vetiver": "Smoked Vetiver",
  };

  const chosen = formulaCatalog[primaryFragranceId];
  const ratioNote =
    input.presence === "intimate"
      ? `Apply one spray of ${layeringNames[primaryFragranceId]} to the collarbone, then veil with one light mist of ${layeringNames[layeringFragranceId]} behind the neck.`
      : input.presence === "enveloping"
        ? `Anchor with two sprays of ${layeringNames[primaryFragranceId]} over pulse points and finish with one spray of ${layeringNames[layeringFragranceId]} across wool or outerwear.`
        : `Place one spray of ${layeringNames[primaryFragranceId]} at the base of the throat and offset with one spray of ${layeringNames[layeringFragranceId]} on the outer wrist without rubbing.`;

  const memoryEcho = input.memoryNote?.trim()
    ? ` Calibrated around your memory cue ("${sanitizeEmDashes(input.memoryNote.trim().slice(0, 72))}").`
    : "";

  return {
    primaryFragranceId,
    layeringFragranceId,
    formulaTitle: chosen.title,
    perfumerNote: sanitizeEmDashes(`${chosen.note}${memoryEcho}`),
    layeringRitual: sanitizeEmDashes(ratioNote),
    wearWindow: chosen.window,
    batchReference: generateBatchReference(
      `${input.atmosphere}-${input.materialAffinity}-${input.presence}-${input.memoryNote ?? ""}`
    ),
    source: "atelier-engine",
  };
}
