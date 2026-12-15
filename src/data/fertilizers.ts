import { FertilizerEntry } from '../types/botany';

export const FERTILIZERS: FertilizerEntry[] = [
  // ===================== ORGANIC FERTILIZERS =====================
  {
    id: 'farmyard-manure',
    name: 'Well-Rotten Farmyard Manure (FYM)',
    type: 'organic',
    npkRatio: '~0.5 - 0.3 - 0.5 + Humus',
    sourceOrComposition: 'Composted livestock bedding & decomposed cattle/goat manure',
    releaseSpeed: 'Slow & steady (3–6 months)',
    applicationTiming: 'Basal soil incorporation 2–3 weeks before sowing or annual orchard trenching',
    dosageGuide: '2–4 kg per sq. meter for vegetable beds; 15–40 kg per mature fruit tree',
    soilImpact: 'Builds soil structure, boosts water-holding capacity, and feeds beneficial soil microbes',
    description:
      'Foundational bulk organic amendment that transforms sandy or compacted clay soils into moisture-retentive, biologically active loam.',
    benefits: [
      'Improves aeration and crumb structure across heavy and sandy soils',
      'Supplies trace micronutrients alongside gradual nitrogen release',
      'Supports earthworm and mycorrhizal fungal colonization',
    ],
    cautions:
      'Always use thoroughly aged, dark, earthy-smelling manure; fresh uncomposted manure can burn seedlings and cause forked root crops like carrots.',
    recommendedPlants: [
      { plantId: 'pumpkin', applicationNote: 'Mix 3–4 kg into each raised planting hill prior to sowing.' },
      { plantId: 'okra', applicationNote: 'Blend 2.5 kg/m² into top 15 cm before direct seeding.' },
      { plantId: 'watermelon', applicationNote: 'Enrich sandy melon hills for steady moisture retention.' },
      { plantId: 'mango', applicationNote: 'Apply 25–40 kg in circular drip-line trenches post-harvest.' },
      { plantId: 'pomegranate', applicationNote: 'Top-dress annual orchard basins prior to monsoon.' },
      { plantId: 'sunflower', applicationNote: 'Work into soil bed to support thick flower stalks.' },
      { plantId: 'rose', applicationNote: 'Apply as winter mulch after pruning.' },
      { plantId: 'turmeric', applicationNote: 'Incorporate generously into raised beds for plump rhizomes.' },
      { plantId: 'ashwagandha', applicationNote: 'Light basal incorporation improves root harvest clean-up.' },
    ],
  },
  {
    id: 'vermicompost',
    name: 'Vermicompost (Earthworm Castings)',
    type: 'organic',
    npkRatio: '~1.5 - 1.0 - 1.5 + Humic Acids',
    sourceOrComposition: 'Microbially rich castings produced by Eisenia fetida red wigglers',
    releaseSpeed: 'Moderate-gentle (immediately bioavailable without burning)',
    applicationTiming: 'At transplanting, sowing, or every 30–45 days as a surface top-dress',
    dosageGuide: '250–500 g per vegetable plant; 1–2 kg per sq. meter for leafy greens',
    soilImpact: 'Neutralizes slight pH extremes and inoculates root zones with beneficial enzymes',
    description:
      'Nutrient-dense, odorless fine black humus packed with plant-growth-promoting rhizobacteria, humic acids, and chelated trace minerals.',
    benefits: [
      'Zero risk of root burn even on tender seedlings and herbs',
      'Improves seed germination rates and transplant survival',
      'Enhances flavor and essential oil concentration in culinary herbs',
    ],
    cautions:
      'Avoid leaving exposed on dry sun-baked surfaces; lightly scratch into top soil or cover with mulch to keep microbes alive.',
    recommendedPlants: [
      { plantId: 'pumpkin', applicationNote: 'Side-dress 500 g around vine crowns at runner stage.' },
      { plantId: 'tomato', applicationNote: 'Add 250 g directly into each transplant hole.' },
      { plantId: 'spinach', applicationNote: 'Rake 1.5 kg/m² into seedbed for tender lush leaves.' },
      { plantId: 'bell-pepper', applicationNote: 'Top-dress at transplant and flowering.' },
      { plantId: 'strawberry', applicationNote: 'Blend into raised ridges before setting runners.' },
      { plantId: 'papaya', applicationNote: 'Apply 2 kg around drip line every 60 days.' },
      { plantId: 'marigold', applicationNote: 'Lightly enrich beds for compact, bloom-heavy shrubs.' },
      { plantId: 'hibiscus', applicationNote: 'Feed 500 g at planting and mid-summer.' },
      { plantId: 'tulsi', applicationNote: 'Top-dress every 45 days after pinching leaves.' },
      { plantId: 'aloe-vera', applicationNote: 'Scratch 100 g into top gritty soil each spring.' },
      { plantId: 'ginger', applicationNote: 'Mulch rhizome rows at planting and 45 days.' },
      { plantId: 'peppermint', applicationNote: 'Apply in spring to replenish container humus.' },
    ],
  },
  {
    id: 'bone-meal',
    name: 'Steamed Bone Meal',
    type: 'organic',
    npkRatio: '3 - 15 - 0 (+ 22% Calcium)',
    sourceOrComposition: 'Finely ground steamed animal bone phosphate',
    releaseSpeed: 'Slow (2–4 months)',
    applicationTiming: 'Pre-planting root-zone incorporation or early spring bulb/shrub feed',
    dosageGuide: '30–60 g per shrub/root bed; 2 tbsp per vegetable transplant hole',
    soilImpact: 'Effective in acidic to neutral soils (pH < 7.0); phosphorus availability drops in alkaline clay',
    description:
      'Premier organic phosphorus and calcium amendment that fuels deep root branching, blossom initiation, and strong stem architecture.',
    benefits: [
      'Promotes early root establishment and robust flowering trusses',
      'Delivers natural calcium to fortify cell walls',
      'Never leaches rapidly into groundwater',
    ],
    cautions:
      'Works best when soil pH is below 7.0; wear gloves/mask when handling fine powder and work into soil so pets do not dig.',
    recommendedPlants: [
      { plantId: 'tomato', applicationNote: 'Mix 2 tbsp into transplant hole for strong flower set.' },
      { plantId: 'carrot', applicationNote: 'Incorporate deeply before sowing for straight taproots.' },
      { plantId: 'mango', applicationNote: 'Apply 500 g around drip line in autumn ahead of flowering.' },
      { plantId: 'lotus', applicationNote: 'Press 30 g into clay planting balls for continuous summer blooms.' },
      { plantId: 'lavender', applicationNote: 'Light 30 g spring feed promotes firm woody flowering stems.' },
      { plantId: 'rose', applicationNote: 'Work 60 g around bush base at spring bud swell.' },
      { plantId: 'aloe-vera', applicationNote: '1 tbsp during spring repotting supports strong roots.' },
    ],
  },
  {
    id: 'neem-cake',
    name: 'Neem Cake (Cold-Pressed Meal)',
    type: 'organic',
    npkRatio: '5 - 1 - 1.5 (+ Azadirachtin)',
    sourceOrComposition: 'De-oiled seed kernel residue of Azadirachta indica',
    releaseSpeed: 'Slow nitrogen release (6–8 weeks) + nitrification inhibitor',
    applicationTiming: 'Basal soil mix prior to planting or root-flush top-dress',
    dosageGuide: '80–150 g per sq. meter; 1 kg per mature orchard tree',
    soilImpact: 'Reduces root-knot nematodes, grubs, and soil fungal wilt while slowing nitrogen leaching',
    description:
      'Dual-purpose organic nitrogen fertilizer and natural soil bio-protectant cherished in sustainable vegetable and rhizome farming.',
    benefits: [
      'Suppresses parasitic root-knot nematodes and soil grubs',
      'Slows bacterial conversion of ammonium so nitrogen feeds crops longer',
      'Safe for beneficial earthworms at standard agricultural rates',
    ],
    cautions:
      'Keep in airtight dry storage; do not exceed recommended rates in small seedlings pots as concentrated oil residue can inhibit early germination.',
    recommendedPlants: [
      { plantId: 'okra', applicationNote: 'Mix 100 g/m² into soil to protect taproots from nematodes.' },
      { plantId: 'pomegranate', applicationNote: 'Apply 1 kg per tree at spring root flush.' },
      { plantId: 'turmeric', applicationNote: 'Apply at planting and 60 days to guard rhizomes from soft rot.' },
      { plantId: 'ashwagandha', applicationNote: 'Blend 80 g/m² at sowing to deter damping-off.' },
    ],
  },
  {
    id: 'wood-ash',
    name: 'Hardwood Ash (Natural Potash)',
    type: 'organic',
    npkRatio: '0 - 1.5 - 6 (+ Calcium & Magnesium)',
    sourceOrComposition: 'Clean untreated hardwood stove/hearth ash',
    releaseSpeed: 'Fast-acting mineral potassium & liming effect',
    applicationTiming: 'Flowering, tuber bulking, or root-crop earthing-up',
    dosageGuide: '80–150 g per sq. meter; lightly raked into moist soil',
    soilImpact: 'Raises soil pH (alkalizing); ideal for slightly acidic soils needing potassium',
    description:
      'Traditional mineral-rich organic potash source that boosts fruit sugar content, seed filling, rind toughness, and rhizome density.',
    benefits: [
      'Enhances flower brightness, starch storage, and fruit sweetness',
      'Corrects overly acidic soil while supplying soluble calcium and boron',
      'Deters soft-bodied slugs around young stems when kept dry',
    ],
    cautions:
      'Never use ash from painted, treated wood, or coal; avoid on acid-loving plants or alkaline soils with pH > 7.5.',
    recommendedPlants: [
      { plantId: 'pumpkin', applicationNote: 'Work 100–150 g around vines at bloom to boost flesh sugars and seed fill.' },
      { plantId: 'carrot', applicationNote: 'Rake 80 g/m² into bed prior to sowing for sweet taproots.' },
      { plantId: 'sunflower', applicationNote: 'Apply 100 g/m² at bud stage for sturdy stalks and plump seeds.' },
      { plantId: 'lavender', applicationNote: 'Use sparingly in acidic regions to nudge pH upward.' },
      { plantId: 'turmeric', applicationNote: 'Apply 120 g/m² at 90-day earthing-up for high curcuminoid density.' },
      { plantId: 'ginger', applicationNote: 'Side-dress 100 g/m² at 90 days for dense rhizome hands.' },
    ],
  },
  {
    id: 'seaweed-extract',
    name: 'Liquid Seaweed & Kelp Extract',
    type: 'organic',
    npkRatio: '0.5 - 0.2 - 2 (+ 60+ Trace Minerals)',
    sourceOrComposition: 'Cold-processed Ascophyllum nodosum marine kelp',
    releaseSpeed: 'Immediate foliar and root-drench uptake',
    applicationTiming: 'Pre-bloom, transplant recovery, and heat/cold stress periods',
    dosageGuide: '4–5 ml per liter of water every 2–3 weeks',
    soilImpact: 'Stimulates fine root hair branching via natural cytokinins and auxins',
    description:
      'Bio-stimulant tonic rich in chelated ocean micronutrients, alginates, and natural plant hormones that strengthen crop resilience.',
    benefits: [
      'Reduces transplant shock and enhances drought or frost resilience',
      'Deepens floral petal and herb essential oil concentration',
      'Increases blossom retention under high summer temperatures',
    ],
    cautions:
      'Do not spray under midday hot sun; apply early morning or dusk to prevent leaf-margin scorching.',
    recommendedPlants: [
      { plantId: 'strawberry', applicationNote: 'Drench/spray at first flower buds for high berry set.' },
      { plantId: 'hibiscus', applicationNote: 'Apply every 3 weeks during bloom for deep crimson calyces.' },
      { plantId: 'tulsi', applicationNote: 'Monthly root drench enhances aromatic essential oil levels.' },
    ],
  },
  {
    id: 'fish-emulsion',
    name: 'Hydrolyzed Fish Emulsion',
    type: 'organic',
    npkRatio: '5 - 1 - 1',
    sourceOrComposition: 'Cold-enzymatically digested marine fish protein & amino acids',
    releaseSpeed: 'Fast (3–7 days)',
    applicationTiming: 'Active vegetative leafing stage',
    dosageGuide: '15–30 ml per 4 liters water as soil drench every 2–3 weeks',
    soilImpact: 'Feeds soil bacteria rapidly and supports lush vegetative green growth',
    description:
      'Fast-acting liquid organic nitrogen fertilizer ideal for leafy vegetables, culinary mints, and young orchard foliage flushes.',
    benefits: [
      'Delivers rapid chlorophyll boost without harsh synthetic salts',
      'Rich in amino acids and marine calcium',
      'Safe for shallow feeder roots like avocado when properly diluted',
    ],
    cautions:
      'Strong natural marine odor dissipates within 24 hours of watering into soil; store sealed away from wildlife.',
    recommendedPlants: [
      { plantId: 'spinach', applicationNote: 'Drench 2 weeks after emergence for deep emerald leaves.' },
      { plantId: 'avocado', applicationNote: 'Feed during spring and summer leaf flushes.' },
      { plantId: 'peppermint', applicationNote: 'Apply after each leaf harvest to trigger vigorous regrowth.' },
    ],
  },

  // ===================== INORGANIC FERTILIZERS =====================
  {
    id: 'npk-10-10-10',
    name: 'Balanced NPK 10-10-10 Granular',
    type: 'inorganic',
    npkRatio: '10 - 10 - 10',
    sourceOrComposition: 'Synthesized ammonium nitrate/sulfate, monoammonium phosphate & potassium chloride',
    releaseSpeed: 'Fast to Moderate (1–4 weeks)',
    applicationTiming: 'Early vegetative establishment and split seasonal feeding',
    dosageGuide: '25–40 g per vine hill; 150–200 g per young fruit tree',
    soilImpact: 'Immediately soluble ions; requires adequate soil irrigation after spreading',
    description:
      'All-purpose mineral compound delivering equal percentages of Nitrogen (leaf), Phosphorus (root/flower), and Potassium (fruit/immunity).',
    benefits: [
      'Predictable, uniform nutrient ratios for rapid deficiency correction',
      'Supports heavy-feeding cucurbits and fruit trees during peak growth',
      'Easy metered broadcasting or side-dressing',
    ],
    cautions:
      'Keep granules 10–15 cm away from plant stems and water thoroughly immediately after application to avoid salt burn.',
    recommendedPlants: [
      { plantId: 'pumpkin', applicationNote: 'Side-dress 30–40 g per hill as vines begin running.' },
      { plantId: 'papaya', applicationNote: 'Apply 150 g bi-monthly for continuous trunk fruiting.' },
      { plantId: 'avocado', applicationNote: 'Split 200 g across 3 warm-season applications for young trees.' },
      { plantId: 'lotus', applicationNote: 'Wrap 15 g in paper tablet and press into clay monthly once aerial leaves appear.' },
    ],
  },
  {
    id: 'urea',
    name: 'Urea (46-0-0 Nitrogen)',
    type: 'inorganic',
    npkRatio: '46 - 0 - 0',
    sourceOrComposition: 'Concentrated synthetic carbamide nitrogen prills',
    releaseSpeed: 'Very Fast (3–5 days after soil hydrolysis)',
    applicationTiming: 'Vegetative leafing and post-cut regrowth in leafy greens',
    dosageGuide: '10 g per sq. meter dissolved or lightly incorporated before irrigation',
    soilImpact: 'Temporarily raises pH around prill then mildly acidifies over time; volatile if left dry on surface',
    description:
      'The highest-concentration solid nitrogen fertilizer, driving rapid protein synthesis, stem elongation, and leafy canopy expansion.',
    benefits: [
      'Rapidly corrects pale-yellow nitrogen chlorosis in leafy crops',
      'Economical, concentrated nitrogen delivery for high-demand harvests',
    ],
    cautions:
      'Excess urea delays flowering and attracts aphids; never apply directly against foliage or dry on hot soil surfaces (ammonia volatilization loss).',
    recommendedPlants: [
      { plantId: 'spinach', applicationNote: 'Light 10 g/m² feed after first leaf harvest stimulates rapid second cut.' },
    ],
  },
  {
    id: 'dap',
    name: 'DAP — Diammonium Phosphate (18-46-0)',
    type: 'inorganic',
    npkRatio: '18 - 46 - 0',
    sourceOrComposition: 'Water-soluble ammonium phosphate mineral granules',
    releaseSpeed: 'Fast',
    applicationTiming: 'Basal band placement at sowing or transplanting',
    dosageGuide: '15–20 g per sq. meter or planting hill',
    soilImpact: 'Excellent starter phosphorus; slightly lowers rhizosphere pH over time',
    description:
      'High-analysis starter fertilizer pairing ammoniacal nitrogen with concentrated water-soluble phosphorus for vigorous early root formation.',
    benefits: [
      'Accelerates taproot penetration and seedling vigor in cool spring soils',
      'Supports large flower head and pod initiation in summer crops',
    ],
    cautions:
      'Do not place directly touching germinating seeds; band 5 cm below and beside seed rows.',
    recommendedPlants: [
      { plantId: 'okra', applicationNote: 'Band 15 g/m² at sowing for early taproot anchoring.' },
      { plantId: 'watermelon', applicationNote: 'Incorporate 20 g per planting hill at sowing.' },
      { plantId: 'sunflower', applicationNote: 'Apply 15 g/m² at sowing for wide flower head diameter.' },
    ],
  },
  {
    id: 'muriate-of-potash',
    name: 'Muriate of Potash — MOP (0-0-60)',
    type: 'inorganic',
    npkRatio: '0 - 0 - 60',
    sourceOrComposition: 'Refined potassium chloride mineral salt',
    releaseSpeed: 'Fast',
    applicationTiming: 'Flowering, fruit bulking, and seed maturation',
    dosageGuide: '20–25 g per vine plant; 250–400 g per mature orchard tree',
    soilImpact: 'Pure soluble potassium; water deeply to move potassium into active root zone',
    description:
      'Concentrated potassium mineral driving sugar translocation, fruit weight, rind thickness, drought tolerance, and plump seed kernels.',
    benefits: [
      'Dramatically improves fruit Brix sweetness, color, and shelf life',
      'Maximizes kernel weight in seed-bearing gourds and melons',
      'Reduces premature orchard fruit drop',
    ],
    cautions:
      'Avoid over-application in saline soils or chloride-sensitive crops; keep granules off wet leaves.',
    recommendedPlants: [
      { plantId: 'pumpkin', applicationNote: 'Side-dress 20–25 g during fruit swell for dense flesh and plump pepitas.' },
      { plantId: 'watermelon', applicationNote: 'Apply 25 g at fruit set for crisp red sweetness and full seeds.' },
      { plantId: 'pomegranate', applicationNote: 'Apply 250 g per tree during fruit sizing to prevent rind cracking.' },
      { plantId: 'mango', applicationNote: 'Feed 400 g at marble-fruit stage to cut fruit drop and raise sweetness.' },
    ],
  },
  {
    id: 'npk-5-10-10',
    name: 'Bloom & Fruit NPK 5-10-10',
    type: 'inorganic',
    npkRatio: '5 - 10 - 10',
    sourceOrComposition: 'Low-nitrogen, high-phosphorus and potassium mineral blend',
    releaseSpeed: 'Moderate (2–4 weeks)',
    applicationTiming: 'Bud emergence, flowering, and continuous fruiting',
    dosageGuide: '20–30 g per plant every 3 weeks during fruiting/bloom',
    soilImpact: 'Balanced mineral salt profile favoring reproductive over vegetative growth',
    description:
      'Specially proportioned fruiting and flowering fertilizer that channels energy into blossoms, fruits, and roots rather than soft excess foliage.',
    benefits: [
      'Prevents leafy overgrowth at the expense of flowers or tomatoes',
      'Enhances root girth in carrots and berry count in strawberries',
    ],
    cautions:
      'Water thoroughly after application and pair with organic mulch to buffer soil moisture.',
    recommendedPlants: [
      { plantId: 'tomato', applicationNote: 'Side-dress 25 g every 3 weeks from flowering through harvest.' },
      { plantId: 'carrot', applicationNote: 'Apply 20 g/m² 4 weeks after thinning for stout root girth.' },
      { plantId: 'strawberry', applicationNote: 'Feed 20 g/m² during active fruiting cycles.' },
      { plantId: 'marigold', applicationNote: 'Apply 20 g/m² at bud initiation for dense blossoms.' },
      { plantId: 'hibiscus', applicationNote: 'Feed 30 g per shrub at flowering onset.' },
    ],
  },
  {
    id: 'calcium-nitrate',
    name: 'Calcium Nitrate (15.5-0-0 + 19% Ca)',
    type: 'inorganic',
    npkRatio: '15.5 - 0 - 0 (+ 19% Calcium)',
    sourceOrComposition: 'Water-soluble granular calcium ammonium nitrate complex',
    releaseSpeed: 'Immediate',
    applicationTiming: 'Early fruit set in solanaceous crops (tomatoes, peppers)',
    dosageGuide: '15 g per plant dissolved in water or side-dressed weekly/biweekly',
    soilImpact: 'Does not acidify soil; provides immediately plant-available calcium ions',
    description:
      'Essential water-soluble calcium and nitrate source specifically formulated to eliminate blossom-end rot and strengthen fruit cell walls.',
    benefits: [
      'Prevents dark sunken blossom-end rot in tomatoes and bell peppers',
      'Supplies nitrate nitrogen readily absorbed even in cool soils',
    ],
    cautions:
      'Hygroscopic — store sealed in dry containers; never mix concentrated solutions directly with high-phosphate or sulfate liquids.',
    recommendedPlants: [
      { plantId: 'tomato', applicationNote: 'Apply 15 g per plant at early fruit set to prevent blossom-end rot.' },
      { plantId: 'bell-pepper', applicationNote: 'Feed 15 g during early pod swell for firm thick fruit walls.' },
    ],
  },
  {
    id: 'epsom-salt',
    name: 'Magnesium Sulfate — Epsom Salt',
    type: 'inorganic',
    npkRatio: '0 - 0 - 0 (+ 9.8% Mg, 12.9% S)',
    sourceOrComposition: 'Pure hydrated magnesium sulfate heptahydrate crystals',
    releaseSpeed: 'Immediate foliar or root-zone solubility',
    applicationTiming: 'Flowering onset and summer chlorophyll maintenance',
    dosageGuide: '10–15 g per 4 liters water as drench or foliar spray',
    soilImpact: 'Neutral pH; corrects interveinal yellowing on older leaves without altering soil acidity',
    description:
      'Targeted secondary-nutrient mineral supplying the central magnesium atom of every chlorophyll molecule plus sulfur for enzyme function.',
    benefits: [
      'Reverses interveinal leaf yellowing in peppers, roses, and avocados',
      'Stimulates new basal cane shoots in roses and improves fruit set',
    ],
    cautions:
      'Only apply when magnesium deficiency or crop need is indicated; overuse can compete with calcium uptake.',
    recommendedPlants: [
      { plantId: 'bell-pepper', applicationNote: 'Drench or spray 10 g / 4 L water at flowering initiation.' },
      { plantId: 'avocado', applicationNote: 'Apply 2 tbsp around drip line in summer sandy soils.' },
      { plantId: 'rose', applicationNote: 'Water 15 g per bush during spring flush for lush basal canes.' },
    ],
  },
];
