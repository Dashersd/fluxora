import type { DistillationStage, SourcingOrigin } from "../types/fluxora";

export const ATELIER_METRICS = [
  { value: "100%", label: "Botanical Oils" },
  { value: "6 Mo.", label: "Oak Maceration" },
  { value: "420", label: "Bottles per Batch" },
];

export const SOURCING_ORIGINS: SourcingOrigin[] = [
  {
    id: "grasse",
    region: "Grasse, France",
    crop: "Jasmine Grandiflorum",
    title: "Midnight Jasmine",
    coordinates: "43.6584 N, 6.9224 E",
    harvestWindow: "August to October",
    description:
      "Picked by hand between midnight and dawn when volatile indole and floral esters reach peak intensity. Over eight thousand fresh blossoms yield a single milliliter of our concrete absolute.",
    extractionMethod: "Cold Solvent Enfleurage",
    yieldRate: "0.12%",
    ambientGlow:
      "radial-gradient(circle at 75% 25%, rgba(212, 163, 102, 0.16) 0%, transparent 65%)",
  },
  {
    id: "madagascar",
    region: "Sambava, Madagascar",
    crop: "Planifolia Black Vanilla",
    title: "Black Vanilla",
    coordinates: "14.2667 S, 50.1667 E",
    harvestWindow: "June to August",
    description:
      "Cultivated beneath dense coastal canopies in northern Madagascar. Whole pods are sun-cured and sweat-blanketed for nine months until fine natural vanillin crystals frost the dark skins.",
    extractionMethod: "Botanical Tincture",
    yieldRate: "2.40%",
    ambientGlow:
      "radial-gradient(circle at 75% 25%, rgba(212, 163, 102, 0.2) 0%, transparent 65%)",
  },
  {
    id: "calabria",
    region: "Reggio Calabria, Italy",
    crop: "Winter Bergamot",
    title: "Winter Bergamot",
    coordinates: "38.1113 N, 15.6476 E",
    harvestWindow: "November to February",
    description:
      "Cold-pressed using traditional hand expression so delicate green zest oils never scorch against steel blades. The coastal wind lends a dry, biting clarity that cuts cleanly through heavy resins.",
    extractionMethod: "Hand Cold Press",
    yieldRate: "0.48%",
    ambientGlow:
      "radial-gradient(circle at 75% 25%, rgba(160, 184, 154, 0.14) 0%, transparent 65%)",
  },
  {
    id: "florence",
    region: "Chianti Hills, Florence",
    crop: "Iris Pallida Rhizome",
    title: "Orris Butter",
    coordinates: "43.7696 N, 11.2558 E",
    harvestWindow: "Three-Year Cure",
    description:
      "Harvested roots of Iris pallida rest in cool stone drying rooms for thirty-six months before steam distillation. As irones develop slowly, the root transforms into a powdery, suede-textured butter.",
    extractionMethod: "Slow Steam Distillation",
    yieldRate: "0.02%",
    ambientGlow:
      "radial-gradient(circle at 75% 25%, rgba(182, 156, 206, 0.14) 0%, transparent 65%)",
  },
];

export const DISTILLATION_STAGES: DistillationStage[] = [
  {
    stepNumber: "01",
    shortLabel: "Harvest",
    title: "The Dawn Harvest",
    description:
      "Botanicals are gathered strictly between 4:00 AM and 6:00 AM, before direct sunlight strips away the lightest volatile aromatic compounds from petals and green rind.",
    temperature: "14°C",
    duration: "2 Hours",
    vessel: "Woven Chestnut Baskets",
  },
  {
    stepNumber: "02",
    shortLabel: "Extraction",
    title: "Cold Enfleurage",
    description:
      "Fragile blossoms are laid onto glass chassis coated with purified botanical wax. Over repeated cycles, the aromatic soul transfers cold without thermal distortion.",
    temperature: "22°C",
    duration: "72 Hours",
    vessel: "Glass Chassis Frames",
  },
  {
    stepNumber: "03",
    shortLabel: "Maceration",
    title: "Dark Oak Maceration",
    description:
      "Raw absolutes and organic grape spirit rest together in charred French oak casks. Over six unhurried months, distinct molecular edges fuse into a cohesive nocturnal accord.",
    temperature: "18°C",
    duration: "6 Months",
    vessel: "Charred Oak Casks",
  },
  {
    stepNumber: "04",
    shortLabel: "Bottling",
    title: "The Final Pour",
    description:
      "Each heavy crystal flacon is chilled, gravity-filtered without stripping natural waxes, hand-poured in Grasse, sealed with matte black wax, and numbered by batch.",
    temperature: "20°C",
    duration: "Small Batch",
    vessel: "Flint Crystal Flacons",
  },
];
