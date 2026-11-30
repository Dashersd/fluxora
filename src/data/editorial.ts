import type { EditorialArticle, ExhibitionPlate } from "../types/fluxora";

export const FEATURED_ARTICLES: EditorialArticle[] = [
  {
    id: "silence-of-iris",
    title: "The Silence of Iris",
    category: "Featured Essay",
    date: "November 12, 2026",
    readTime: "4 min read",
    featured: true,
    excerpt:
      "Extracting the butter of Iris pallida takes three unhurried years. Why patience remains the defining measure of haute parfumerie.",
    image: "/velvet_iris.png",
    imageAlt: "Velvet Iris flacon surrounded by deep violet iris petals on black slate",
    pullQuote:
      "Fresh iris root has no scent of value. Only three winters of patient drying unlock its cool, suede-like stillness.",
    paragraphs: [
      "Walk through the terraced hillsides outside Florence in early autumn and the Iris pallida fields appear unremarkable. Unlike jasmine or rose, the blossoms themselves are never distilled for fine perfumery. All of the architectural value lies hidden underground in the pale rhizome.",
      "Once lifted from rocky clay soil, each rhizome is peeled by hand and laid across breathable linen racks. Over thirty-six months, slow oxidation converts odorless iridal compounds into irones. Rush the cure with artificial heat and the delicate violet-suede nuance vanishes forever.",
      "When steam finally passes through the milled root powder, the distillate solidifies on cooling into a pale wax called orris butter. Nearly a metric ton of dried root yields barely two kilograms of butter. Inside Velvet Iris, that quiet weight serves as the hinge between sparkling bergamot and deep skin musk.",
    ],
  },
  {
    id: "nothing-left-to-remove",
    title: "Perfection Is What Remains",
    category: "Atelier Notes",
    date: "October 29, 2026",
    readTime: "3 min read",
    excerpt:
      "Why our perfumer trims every formula down to twelve raw botanical voices rather than crowding the pyramid with fifty.",
    image: "https://images.unsplash.com/photo-1616854199516-724d1a0d8c07?q=80&w=1400&auto=format&fit=crop",
    fallbackImage: "https://picsum.photos/seed/fluxora-atelier-organ/1200/800",
    imageAlt: "Dark apothecary vessels inside the Fluxora Grasse studio",
    pullQuote:
      "Clarity in fragrance comes from subtraction. Every note left in the vessel must earn the air it occupies.",
    paragraphs: [
      "Modern commercial fragrances routinely list thirty or forty overlapping aroma chemicals to create immediate top-note impact on a paper blotter. Within twenty minutes, those layers collapse into indistinct sweetness.",
      "Inside the Fluxora atelier, trials begin broad and end austere. Over months of blotter tests and skin wearings, supporting accords are removed one by one until removing a single drop breaks the tension of the fragrance.",
      "What remains is spaciousness. When oud, saffron, and charred oak have room to breathe against skin temperature, each phase of wear registers cleanly from morning until late night.",
    ],
  },
  {
    id: "ambergris-dilemma",
    title: "The Mineral Coastline",
    category: "Sourcing Study",
    date: "September 18, 2026",
    readTime: "3 min read",
    excerpt:
      "Navigating the craft of oceanic salinity without animal extraction through botanical sea moss, cypress, and coastal resins.",
    image: "/aegean_marine.png",
    imageAlt: "Aegean Marine frosted perfume flacon on wet dark basalt stones",
    pullQuote:
      "True marine character smells of cold limestone, wet wind, and sun-dried wood rather than synthetic melon.",
    paragraphs: [
      "For centuries, perfumeries prized beach-cast ambergris for its salty, radiant fixative glow. Yet sourcing remains unpredictable and ethically fraught. Rather than substituting sterile aquatic synthetics, our studio turned back to coastal botany.",
      "By combining natural rockrose labdanum, wild Mediterranean cypress needles, and crisp mineral tinctures derived from sun-dried seaweed absolutes, Aegean Marine recreates the exact atmospheric chill of winter waves hitting volcanic rock.",
      "The result carries none of the metallic sweetness found in conventional aquatic scents. Instead, it dries down clean, dry, and architectural against warm skin.",
    ],
  },
];

export const EXHIBITION_PLATES: ExhibitionPlate[] = [
  {
    id: "agarwood",
    topic: "The Raw Material",
    titleLead: "Smoldering",
    titleItalic: "Agarwood",
    description:
      "Born when wild Aquilaria heartwood defends itself against nature, producing a dark, balsamic resin prized for centuries across ateliers.",
    detailLabel: "Origin",
    detailValue: "Assam & Grasse",
    image: "/oud_imperial.png",
    imageAlt: "Oud Imperial golden amber flacon wrapped in fine incense smoke",
  },
  {
    id: "enfleurage",
    topic: "The Extraction",
    titleLead: "Cold",
    titleItalic: "Enfleurage",
    description:
      "Reviving the eighteenth-century Grasse craft of infusing delicate petals into cold purified wax, preserving volatile notes that boiling destroys.",
    detailLabel: "Temperature",
    detailValue: "22°C Ambient",
    image: "/aegean_marine.png",
    imageAlt: "Aegean Marine flacon resting in clear shallow mineral water",
  },
  {
    id: "architecture",
    topic: "The Vessel",
    titleLead: "Liquid",
    titleItalic: "Architecture",
    description:
      "Heavy flint crystal poured into monolithic geometries designed to refract low light while shielding delicate natural oils from oxidation.",
    detailLabel: "Finish",
    detailValue: "Hand-Waxed Seal",
    image: "/velvet_iris.png",
    imageAlt: "Velvet Iris heavy crystal flacon with brushed metal cap",
  },
];

export const ARCHIVE_ARTICLES: EditorialArticle[] = [
  {
    id: "anatomy-of-oud",
    title: "The Anatomy of Oud",
    category: "Analysis",
    date: "August 06, 2026",
    readTime: "5 min read",
    excerpt:
      "Tracing the molecular complexity of natural Assam agarwood oil across smoke, dried fig, and warm leather facets.",
    image: "/oud_imperial.png",
    imageAlt: "Oud Imperial flacon study",
    paragraphs: [
      "Natural agarwood oil contains over one hundred and fifty distinct sesquiterpenes and chromones, making it one of the most chemically intricate botanical materials on earth.",
      "In small-batch distillation, wood chips are soaked in rainwater before slow copper-still vapor extraction over five days. The first fractions carry bright woody spice; the final drops yield thick, dark balsamic depth.",
      "Rather than masking agarwood's raw character behind sugary vanilla, Oud Imperial frames it with cold saffron and dry charred oak so every facet remains legible.",
    ],
  },
  {
    id: "botanicals-vs-synthetics",
    title: "Botanicals in Modern Perfumery",
    category: "Perspective",
    date: "July 19, 2026",
    readTime: "4 min read",
    excerpt:
      "Why seasonal harvest variation is not a defect to erase, but the living signature of true artisanal extraction.",
    image: "/velvet_iris.png",
    imageAlt: "Velvet Iris botanical study",
    paragraphs: [
      "Industrial fragrance houses prize absolute uniformity: a bottle bought in Tokyo must smell identical to one mixed ten years earlier. Natural botanicals refuse that rigidity.",
      "A dry Calabrian autumn makes bergamot sharper; heavy spring rain softens Grasse jasmine. Like fine vintage wine, small-batch botanical perfumery celebrates these subtle annual inflections.",
      "Every Fluxora flacon carries its batch code on the collar so collectors can trace both harvest season and oak maceration period.",
    ],
  },
  {
    id: "grasse-craft",
    title: "Grasse: Quiet Endurance",
    category: "Sourcing",
    date: "June 03, 2026",
    readTime: "4 min read",
    excerpt:
      "Inside the family-owned terraced plots preserving hand-harvested jasmine and centifolia rose in southern France.",
    image: "https://images.unsplash.com/photo-1595123550441-d377e017de6a?q=80&w=1000&auto=format&fit=crop",
    fallbackImage: "https://picsum.photos/seed/fluxora-grasse-fields/900/1100",
    imageAlt: "Dawn botanical blossom harvest in Grasse",
    paragraphs: [
      "Perched above the Mediterranean coast, Grasse enjoys a rare microclimate where cool alpine air meets sea warmth. For four centuries, that elevation nurtured the finest floral crops in Europe.",
      "Today, only a handful of independent growers maintain terraced jasmine and rose plots harvested entirely by hand. Fluxora partners directly with multi-generational fields on multi-year commitments.",
      "That direct relationship ensures pickers work at unhurried pre-dawn intervals and petals reach our extraction tables within ninety minutes of leaving the stem.",
    ],
  },
  {
    id: "minimalism-in-scent",
    title: "Restraint in Scent Design",
    category: "Design",
    date: "May 11, 2026",
    readTime: "3 min read",
    excerpt:
      "How negative space works in perfumery just as it works in architecture and print typography.",
    image: "/oud_imperial.png",
    imageToneClass: "hue-rotate-[-22deg] saturate-[1.15] brightness-[0.86] contrast-[1.08]",
    imageAlt: "Smoked Vetiver crystal bottle on dark stone",
    paragraphs: [
      "Great rooms rely on empty air between stone walls; great fragrances rely on crisp pauses between dense accords. Without breathing room, rich materials blur into monotony.",
      "In Smoked Vetiver, cracked pink pepper and bitter grapefruit peel act as architectural apertures. They pull air into the dense roasted root base so the trail stays buoyant rather than heavy.",
      "Restraint demands confidence in raw materials. When each ingredient is pressed at peak ripeness, nothing needs to shout.",
    ],
  },
];
