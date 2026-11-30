export type NavTabId =
  | "Home"
  | "Craftsmanship"
  | "The Perfumer"
  | "Olfactory Journey"
  | "Editorial";

export type AuraKey = "woody" | "floral" | "fresh" | "spicy";

export interface NavItem {
  id: string;
  slug: string;
  label: NavTabId;
  summary: string;
}

export interface NoteLayer {
  tier: "Top" | "Heart" | "Base";
  notes: string[];
  duration: string;
  description: string;
}

export interface Fragrance {
  id: string;
  slug: string;
  name: string;
  family: string;
  auraKey: AuraKey;
  tagline: string;
  description: string;
  story: string;
  image: string;
  imageAlt: string;
  imageToneClass?: string;
  aspectClass: string;
  concentration: string;
  maceration: string;
  origin: string;
  batchCode: string;
  price50ml: string;
  price100ml: string;
  intensity: number;
  longevityHours: string;
  sillage: string;
  pyramid: {
    top: string[];
    heart: string[];
    base: string[];
  };
  auraGlow: string;
  auraRingTint: string;
}

export interface PyramidStage {
  id: "top" | "heart" | "base";
  title: string;
  timeframe: string;
  volatility: string;
  description: string;
  ingredients: string[];
}

export interface AuraProfile {
  id: AuraKey;
  label: string;
  shortDesc: string;
  fragranceId: string;
  matchedName: string;
  notesPreview: string[];
  radialGradient: string;
  accentRing: string;
  bottleImage: string;
  bottleAlt: string;
  bottleToneClass?: string;
}

export interface SourcingOrigin {
  id: string;
  region: string;
  crop: string;
  title: string;
  coordinates: string;
  harvestWindow: string;
  description: string;
  extractionMethod: string;
  yieldRate: string;
  ambientGlow: string;
}

export interface DistillationStage {
  stepNumber: string;
  shortLabel: string;
  title: string;
  description: string;
  temperature: string;
  duration: string;
  vessel: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  date: string;
  location: string;
  content: string;
  image: string;
  fallbackImage?: string;
  imageAlt: string;
  keyIngredient: string;
}

export interface OrganIngredient {
  id: string;
  name: string;
  botanicalName: string;
  origin: string;
  role: string;
  description: string;
  iconKey: "iris" | "oud" | "bergamot" | "vetiver";
}

export interface InterviewEntry {
  id: string;
  question: string;
  answer: string;
}

export interface JourneyChapter {
  id: string;
  stageLabel: string;
  title: string;
  subtitle: string;
  elapsed: string;
  volatilityLevel: string;
  content: string;
  keyNotes: string[];
  image: string;
  fallbackImage?: string;
  imageAlt: string;
  imageToneClass?: string;
}

export interface EditorialArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  fallbackImage?: string;
  imageToneClass?: string;
  imageAlt: string;
  featured?: boolean;
  paragraphs: string[];
  pullQuote?: string;
}

export interface ExhibitionPlate {
  id: string;
  topic: string;
  titleLead: string;
  titleItalic: string;
  description: string;
  detailLabel: string;
  detailValue: string;
  image: string;
  fallbackImage?: string;
  imageAlt: string;
  imageToneClass?: string;
}
