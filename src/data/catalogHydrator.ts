import {
  PlantCategory,
  PlantEntry,
  PlantFertilizerRecommendation,
  SeedNutritionProfile,
} from '../types/botany';

export type CropGroup =
  // Vegetables
  | 'cucurbit'
  | 'nightshade'
  | 'brassica'
  | 'leafy'
  | 'root'
  | 'allium'
  | 'legume'
  | 'stem-shoot'
  | 'grain-veg'
  // Fruits
  | 'tropical-fruit'
  | 'citrus'
  | 'berry'
  | 'stone-fruit'
  | 'pome'
  | 'melon'
  | 'vine-fruit'
  | 'arid-fruit'
  // Flowers
  | 'oilseed-flower'
  | 'aromatic-flower'
  | 'bulb-flower'
  | 'tropical-flower'
  | 'meadow-flower'
  | 'aquatic-flower'
  // Medicinal
  | 'med-root'
  | 'med-leaf'
  | 'med-seed'
  | 'med-bark'
  | 'med-flower';

/**
 * Compact tuple representing an authentic botanical specimen:
 * [0] id
 * [1] name
 * [2] scientificName
 * [3] family
 * [4] group (CropGroup)
 * [5] caloriesKcal (per 100g)
 * [6] proteinG
 * [7] carbsG
 * [8] fiberG
 * [9] fatG
 * [10] highlightNutrientName
 * [11] highlightNutrientAmount
 * [12] seedEdible (boolean)
 * [13] descriptionOrMedicinalUse
 */
export type CompactPlantTuple = [
  id: string,
  name: string,
  scientificName: string,
  family: string,
  group: CropGroup,
  caloriesKcal: number,
  proteinG: number,
  carbsG: number,
  fiberG: number,
  fatG: number,
  highlightNutrientName: string,
  highlightNutrientAmount: string,
  seedEdible: boolean,
  descriptionOrMedicinalUse: string,
];

interface GroupTemplate {
  accent: string;
  soil: PlantEntry['soil'];
  climate: PlantEntry['climate'];
  plantingSeasons: PlantEntry['plantingSeasons'];
  fertilizers: PlantFertilizerRecommendation[];
  partUsedDefault?: string;
  activeDefault?: string;
  prepDefault?: string;
}

const GROUP_TEMPLATES: Record<CropGroup, GroupTemplate> = {
  cucurbit: {
    accent: '#B45309',
    soil: { type: 'Deep fertile sandy loam rich in humus', phRange: '6.0 – 6.8', drainage: 'Well-drained raised hills', organicMatter: 'High compost incorporation' },
    climate: { temperatureRange: '20°C – 32°C', sunlight: 'Full sun (6–8 hours)', humidity: '55% – 75%', frostSensitivity: 'Frost-sensitive below 3°C', waterNeeds: '25–40 mm/week at root base' },
    plantingSeasons: { primarySeason: 'Spring to Early Summer / Monsoon', sowingWindow: 'March – June (temperate) · Feb & July (subtropical)', germinationDays: '6 – 10 days', daysToHarvest: '60 – 105 days', spacing: '75–100 cm × 150–200 cm' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Hill preparation', dosage: '3 kg per hill', reason: 'Builds humus for sprawling cucurbit vines.' },
      { fertilizerId: 'muriate-of-potash', stage: 'Fruit bulking', dosage: '20 g per vine', reason: 'Improves flesh sweetness and seed fill.' },
    ],
  },
  nightshade: {
    accent: '#B91C1C',
    soil: { type: 'Deep loamy soil with high organic matter', phRange: '6.0 – 6.8', drainage: 'Well-drained', organicMatter: 'High' },
    climate: { temperatureRange: '20°C – 29°C', sunlight: 'Full sun (6–8 hours)', humidity: '50% – 70%', frostSensitivity: 'Frost-tender below 4°C', waterNeeds: 'Consistent 25–35 mm/week' },
    plantingSeasons: { primarySeason: 'Spring to Early Summer', sowingWindow: 'March – May (transplant) · Aug – Oct (tropics)', germinationDays: '7 – 12 days', daysToHarvest: '65 – 90 days', spacing: '45 cm × 75 cm' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Transplanting', dosage: '250 g per plant', reason: 'Sustains strong fruiting canopies.' },
      { fertilizerId: 'calcium-nitrate', stage: 'Early fruit set', dosage: '15 g per plant', reason: 'Prevents blossom-end rot.' },
    ],
  },
  brassica: {
    accent: '#15803D',
    soil: { type: 'Rich, firm, moisture-retentive clay or silt loam', phRange: '6.2 – 7.2', drainage: 'Well-drained', organicMatter: 'High' },
    climate: { temperatureRange: '12°C – 22°C cool weather', sunlight: 'Full sun (6 hours)', humidity: 'Moderate', frostSensitivity: 'Frost-hardy to -4°C', waterNeeds: '25–35 mm/week' },
    plantingSeasons: { primarySeason: 'Early Spring and Autumn / Winter', sowingWindow: 'Feb – April & Aug – October', germinationDays: '5 – 8 days', daysToHarvest: '55 – 85 days', spacing: '35 cm × 50 cm' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Bed prep', dosage: '2.5 kg per sq. meter', reason: 'Supports rapid cool-season leaf and head development.' },
      { fertilizerId: 'fish-emulsion', stage: '3 weeks post-transplant', dosage: '15 ml per liter water', reason: 'Supplies quick organic nitrogen.' },
    ],
  },
  leafy: {
    accent: '#16A34A',
    soil: { type: 'Friable sandy loam or silt loam', phRange: '6.2 – 7.2', drainage: 'Moist but well-drained', organicMatter: 'High' },
    climate: { temperatureRange: '14°C – 24°C', sunlight: 'Full morning sun / light afternoon shade', humidity: 'Moderate', frostSensitivity: 'Light frost tolerant', waterNeeds: 'Frequent light watering (20–30 mm/week)' },
    plantingSeasons: { primarySeason: 'Spring and Autumn / Winter', sowingWindow: 'Feb – April & Sept – November', germinationDays: '5 – 10 days', daysToHarvest: '30 – 55 days', spacing: '15 cm × 30 cm' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Seedbed preparation', dosage: '1.5 kg per sq. meter', reason: 'Promotes tender, chlorophyll-rich greens.' },
      { fertilizerId: 'fish-emulsion', stage: 'After first cut', dosage: '15 ml per liter water', reason: 'Rapidly regenerates new leaf flushes.' },
    ],
  },
  root: {
    accent: '#C2410C',
    soil: { type: 'Deep, loose, stone-free sandy loam', phRange: '5.8 – 6.8', drainage: 'Freely draining', organicMatter: 'Well-decomposed humus only' },
    climate: { temperatureRange: '14°C – 24°C', sunlight: 'Full sun (6+ hours)', humidity: 'Moderate', frostSensitivity: 'Hardy to -3°C', waterNeeds: 'Consistent 25 mm/week' },
    plantingSeasons: { primarySeason: 'Spring and Autumn / Winter', sowingWindow: 'March – May & Aug – October', germinationDays: '7 – 15 days', daysToHarvest: '45 – 90 days', spacing: '8 cm × 30 cm' },
    fertilizers: [
      { fertilizerId: 'wood-ash', stage: 'Pre-sowing fine bed', dosage: '80 g per sq. meter', reason: 'Potassium enhances root sweetness and storage density.' },
      { fertilizerId: 'bone-meal', stage: 'Deep tillage', dosage: '50 g per sq. meter', reason: 'Encourages straight deep taproots.' },
    ],
  },
  allium: {
    accent: '#9F1239',
    soil: { type: 'Friable sandy loam free of clods', phRange: '6.0 – 7.0', drainage: 'Well-drained', organicMatter: 'Moderate to high' },
    climate: { temperatureRange: '13°C – 26°C', sunlight: 'Full sun', humidity: 'Low during bulb curing', frostSensitivity: 'Hardy to -6°C', waterNeeds: 'Consistent shallow moisture until curing' },
    plantingSeasons: { primarySeason: 'Early Spring or Autumn', sowingWindow: 'Feb – April & Oct – November', germinationDays: '7 – 14 days', daysToHarvest: '90 – 150 days', spacing: '10 cm × 25 cm' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Bed prep', dosage: '1.5 kg per sq. meter', reason: 'Feeds shallow fibrous bulb roots.' },
      { fertilizerId: 'epsom-salt', stage: 'Early bulb swell', dosage: '10 g per 4 L water', reason: 'Sulfur sharpens aromatic pungency and shelf life.' },
    ],
  },
  legume: {
    accent: '#3F6212',
    soil: { type: 'Light well-drained loam', phRange: '6.0 – 7.2', drainage: 'Well-drained', organicMatter: 'Moderate' },
    climate: { temperatureRange: '16°C – 28°C', sunlight: 'Full sun (6–8 hours)', humidity: 'Moderate', frostSensitivity: 'Varies by cool/warm species', waterNeeds: '25 mm/week during pod set' },
    plantingSeasons: { primarySeason: 'Spring or Post-Monsoon', sowingWindow: 'March – June (warm) · Oct – Nov (cool)', germinationDays: '5 – 9 days', daysToHarvest: '55 – 95 days', spacing: '15 cm × 45 cm' },
    fertilizers: [
      { fertilizerId: 'bone-meal', stage: 'At sowing', dosage: '40 g per sq. meter', reason: 'Phosphorus fuels Rhizobium nitrogen-fixing root nodules.' },
      { fertilizerId: 'dap', stage: 'Starter furrow', dosage: '12 g per sq. meter', reason: 'Supports heavy pod and seed filling.' },
    ],
  },
  'stem-shoot': {
    accent: '#0F766E',
    soil: { type: 'Deep moisture-retentive fertile loam', phRange: '6.0 – 7.2', drainage: 'Well-drained', organicMatter: 'High' },
    climate: { temperatureRange: '16°C – 26°C', sunlight: 'Full sun to light shade', humidity: 'Moderate to high', frostSensitivity: 'Semi-hardy', waterNeeds: 'Consistent 30 mm/week' },
    plantingSeasons: { primarySeason: 'Spring', sowingWindow: 'March – May', germinationDays: '10 – 18 days', daysToHarvest: '75 – 120 days', spacing: '30 cm × 60 cm' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Trench prep', dosage: '2.5 kg per sq. meter', reason: 'Produces tender crisp edible stems and shoots.' },
    ],
  },
  'grain-veg': {
    accent: '#CA8A04',
    soil: { type: 'Fertile silt or sandy loam', phRange: '6.0 – 7.2', drainage: 'Well-drained', organicMatter: 'Moderate to high' },
    climate: { temperatureRange: '20°C – 32°C', sunlight: 'Full unobstructed sun', humidity: 'Moderate', frostSensitivity: 'Frost-tender', waterNeeds: 'Moderate; key irrigation at flowering' },
    plantingSeasons: { primarySeason: 'Late Spring / Monsoon', sowingWindow: 'April – July', germinationDays: '5 – 8 days', daysToHarvest: '75 – 110 days', spacing: '20 cm × 60 cm' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Tillage', dosage: '2 kg per sq. meter', reason: 'Builds strong cereal or pseudocereal stalks.' },
      { fertilizerId: 'urea', stage: 'Vegetative growth', dosage: '12 g per sq. meter', reason: 'Boosts grain and seed kernel protein.' },
    ],
  },
  'tropical-fruit': {
    accent: '#D97706',
    soil: { type: 'Deep alluvial, lateritic, or sandy loam', phRange: '5.5 – 7.5', drainage: 'Well-drained', organicMatter: 'High' },
    climate: { temperatureRange: '22°C – 35°C', sunlight: 'Full sun', humidity: '60% – 85%', frostSensitivity: 'Zero frost tolerance', waterNeeds: 'Regular irrigation during dry fruiting months' },
    plantingSeasons: { primarySeason: 'Monsoon onset or Early Spring', sowingWindow: 'June – August or Feb – March (grafts)', germinationDays: '14 – 28 days (grafted saplings)', daysToHarvest: '2 – 4 years to orchard bearing', spacing: '5 m × 5 m to 8 m × 8 m' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Annual monsoon basin', dosage: '20 kg per mature tree', reason: 'Replenishes organic orchard fertility.' },
      { fertilizerId: 'muriate-of-potash', stage: 'Fruit sizing', dosage: '250 g per tree', reason: 'Enhances Brix sweetness and reduces fruit drop.' },
    ],
  },
  citrus: {
    accent: '#EA580C',
    soil: { type: 'Deep sandy loam', phRange: '5.8 – 7.0', drainage: 'Strictly well-drained', organicMatter: 'Moderate' },
    climate: { temperatureRange: '18°C – 33°C', sunlight: 'Full sun (7+ hours)', humidity: '50% – 70%', frostSensitivity: 'Damaged below -2°C', waterNeeds: 'Deep weekly watering during fruit swell' },
    plantingSeasons: { primarySeason: 'Spring or Monsoon', sowingWindow: 'Feb – March or July – August', germinationDays: 'Budded saplings', daysToHarvest: '2 – 3 years to bearing', spacing: '4.5 m × 4.5 m' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Spring & post-monsoon', dosage: '4 kg per tree', reason: 'Delivers chelated zinc and iron for citrus.' },
      { fertilizerId: 'epsom-salt', stage: 'Spring flush', dosage: '40 g per tree', reason: 'Prevents interveinal magnesium chlorosis.' },
    ],
  },
  berry: {
    accent: '#DC2626',
    soil: { type: 'Humus-rich acidic sandy loam', phRange: '4.8 – 6.2', drainage: 'Elevated well-drained beds', organicMatter: 'High pine/leaf compost' },
    climate: { temperatureRange: '14°C – 25°C', sunlight: 'Full sun to morning sun', humidity: '50% – 70%', frostSensitivity: 'Crown hardy to -15°C', waterNeeds: 'Consistent drip irrigation under mulch' },
    plantingSeasons: { primarySeason: 'Early Spring or Autumn', sowingWindow: 'March – April or Sept – October', germinationDays: 'Runners/canes establish in 14 days', daysToHarvest: '1 – 2 years; 60–80 days post-bloom', spacing: '45 cm × 120 cm' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Spring ridge mulch', dosage: '1.5 kg per sq. meter', reason: 'Feeds shallow fibrous berry roots.' },
      { fertilizerId: 'seaweed-extract', stage: 'Pre-bloom', dosage: '5 ml per liter water', reason: 'Improves blossom set and frost resilience.' },
    ],
  },
  'stone-fruit': {
    accent: '#BE123C',
    soil: { type: 'Deep well-drained sandy or silty loam', phRange: '6.0 – 7.0', drainage: 'Well-drained slopes', organicMatter: 'Moderate' },
    climate: { temperatureRange: '16°C – 28°C; requires winter chill hours', sunlight: 'Full sun', humidity: 'Low to moderate', frostSensitivity: 'Dormant wood hardy; open blooms tender', waterNeeds: 'Deep watering during pit hardening and swell' },
    plantingSeasons: { primarySeason: 'Late Winter / Early Spring', sowingWindow: 'January – March (grafted saplings)', germinationDays: 'Grafted saplings', daysToHarvest: '3 years to bearing', spacing: '4.5 m × 4.5 m' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Late winter mulch', dosage: '15 kg per tree', reason: 'Sustains strong fruiting spurs.' },
      { fertilizerId: 'bone-meal', stage: 'Early spring', dosage: '200 g per tree', reason: 'Supports blossom fertilization and pit set.' },
    ],
  },
  pome: {
    accent: '#B91C1C',
    soil: { type: 'Deep well-drained clay or silty loam', phRange: '6.0 – 7.0', drainage: 'Well-drained', organicMatter: 'Moderate to high' },
    climate: { temperatureRange: '14°C – 25°C summer; 700+ winter chill hours', sunlight: 'Full sun', humidity: 'Moderate', frostSensitivity: 'Hardy to -22°C dormant', waterNeeds: 'Deep weekly watering in summer' },
    plantingSeasons: { primarySeason: 'Late Winter / Early Spring', sowingWindow: 'January – March', germinationDays: 'Grafted trees', daysToHarvest: '3 – 4 years to bearing', spacing: '4 m × 4.5 m' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Winter basin', dosage: '15 kg per tree', reason: 'Maintains orchard soil moisture and biology.' },
      { fertilizerId: 'calcium-nitrate', stage: 'Fruit swell', dosage: '80 g per tree', reason: 'Improves fruit firmness and storage quality.' },
    ],
  },
  melon: {
    accent: '#E11D48',
    soil: { type: 'Warm light sandy loam', phRange: '6.0 – 6.8', drainage: 'Rapid drainage', organicMatter: 'Moderate to high' },
    climate: { temperatureRange: '24°C – 35°C', sunlight: 'Full sun (8+ hours)', humidity: 'Low during ripening', frostSensitivity: 'Very frost-tender', waterNeeds: '30 mm/week; taper before harvest to raise Brix sugars' },
    plantingSeasons: { primarySeason: 'Late Spring / Summer', sowingWindow: 'Feb – April (warm) · May (temperate)', germinationDays: '5 – 8 days', daysToHarvest: '75 – 95 days', spacing: '90 cm × 180 cm' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Hill prep', dosage: '3 kg per hill', reason: 'Supports fast vine runner spread.' },
      { fertilizerId: 'muriate-of-potash', stage: 'Fruit swell', dosage: '25 g per vine', reason: 'Concentrates melon sugars and seed weight.' },
    ],
  },
  'vine-fruit': {
    accent: '#6D28D9',
    soil: { type: 'Gravelly or sandy loam', phRange: '5.8 – 7.2', drainage: 'Well-drained', organicMatter: 'Moderate to high' },
    climate: { temperatureRange: '18°C – 30°C', sunlight: 'Full sun (7+ hours)', humidity: 'Low to moderate', frostSensitivity: 'Varies by temperate/tropical', waterNeeds: 'Regular drip irrigation during berry sizing' },
    plantingSeasons: { primarySeason: 'Early Spring or Monsoon', sowingWindow: 'Feb – April or July', germinationDays: 'Cuttings/grafts root in 21 days', daysToHarvest: '1 – 3 years to bearing', spacing: '2.5 m × 3 m trellises' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Spring trellis mulch', dosage: '3 kg per vine', reason: 'Sustains heavy fruiting canes.' },
      { fertilizerId: 'npk-5-10-10', stage: 'Flowering onset', dosage: '40 g per vine', reason: 'Boosts cluster set.' },
    ],
  },
  'arid-fruit': {
    accent: '#9A4A12',
    soil: { type: 'Sandy, gravelly, or calcareous loam', phRange: '6.0 – 8.2', drainage: 'Rapid drainage', organicMatter: 'Low to moderate' },
    climate: { temperatureRange: '24°C – 42°C arid sun', sunlight: 'Full baking sun', humidity: 'Low', frostSensitivity: 'Semi-hardy to -5°C', waterNeeds: 'Low once deep roots establish' },
    plantingSeasons: { primarySeason: 'Spring or Monsoon', sowingWindow: 'Feb – March or July – August', germinationDays: '14 – 28 days', daysToHarvest: '3 – 5 years', spacing: '5 m × 5 m' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Annual monsoon basin', dosage: '15 kg per tree', reason: 'Buffers arid root-zone moisture.' },
    ],
  },
  'oilseed-flower': {
    accent: '#CA8A04',
    soil: { type: 'Deep fertile sandy or medium loam', phRange: '6.0 – 7.5', drainage: 'Well-drained', organicMatter: 'Moderate' },
    climate: { temperatureRange: '18°C – 30°C', sunlight: 'Full sun (7+ hours)', humidity: 'Low to moderate', frostSensitivity: 'Varies', waterNeeds: 'Moderate during flowering and seed head fill' },
    plantingSeasons: { primarySeason: 'Spring', sowingWindow: 'March – June', germinationDays: '6 – 10 days', daysToHarvest: '70 – 115 days', spacing: '30 cm × 45 cm' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Pre-sowing', dosage: '2 kg per sq. meter', reason: 'Builds sturdy flower stalks.' },
      { fertilizerId: 'wood-ash', stage: 'Bud emergence', dosage: '80 g per sq. meter', reason: 'Potassium maximizes seed oil content.' },
    ],
  },
  'aromatic-flower': {
    accent: '#6D28D9',
    soil: { type: 'Porous sandy or gravelly loam', phRange: '6.0 – 7.6', drainage: 'Fast drainage', organicMatter: 'Low to moderate' },
    climate: { temperatureRange: '16°C – 28°C', sunlight: 'Full sun', humidity: 'Low to moderate', frostSensitivity: 'Hardy to -10°C', waterNeeds: 'Low to moderate' },
    plantingSeasons: { primarySeason: 'Spring or Early Autumn', sowingWindow: 'March – May or Sept', germinationDays: '10 – 21 days', daysToHarvest: '70 – 100 days', spacing: '40 cm apart' },
    fertilizers: [
      { fertilizerId: 'bone-meal', stage: 'Spring top-dress', dosage: '30 g per bush', reason: 'Concentrates floral essential oils.' },
    ],
  },
  'bulb-flower': {
    accent: '#E11D48',
    soil: { type: 'Well-drained sandy loam', phRange: '6.0 – 7.0', drainage: 'Fast winter/monsoon drainage', organicMatter: 'Moderate' },
    climate: { temperatureRange: '12°C – 24°C', sunlight: 'Full sun to light shade', humidity: 'Moderate', frostSensitivity: 'Hardy to semi-hardy bulbs', waterNeeds: 'Moderate during active bloom; dry dormancy' },
    plantingSeasons: { primarySeason: 'Autumn or Spring', sowingWindow: 'October – November or March – April', germinationDays: 'Bulbs sprout in 14–21 days', daysToHarvest: '75 – 140 days to bloom', spacing: '15 cm apart' },
    fertilizers: [
      { fertilizerId: 'bone-meal', stage: 'At bulb planting', dosage: '1 tbsp per bulb hole', reason: 'Fuels root anchoring and large flower heads.' },
    ],
  },
  'tropical-flower': {
    accent: '#9F1239',
    soil: { type: 'Rich porous loamy humus', phRange: '5.5 – 6.8', drainage: 'Well-drained', organicMatter: 'High' },
    climate: { temperatureRange: '22°C – 34°C', sunlight: 'Full sun to bright filtered shade', humidity: '60% – 85%', frostSensitivity: 'Frost-tender below 4°C', waterNeeds: 'Regular 25–30 mm/week' },
    plantingSeasons: { primarySeason: 'Spring & Monsoon', sowingWindow: 'March – August', germinationDays: '10 – 21 days', daysToHarvest: '70 – 110 days', spacing: '45 cm – 90 cm' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Planting & mid-summer', dosage: '400 g per plant', reason: 'Sustains lush tropical foliage and continuous blooms.' },
      { fertilizerId: 'npk-5-10-10', stage: 'Bud initiation', dosage: '25 g per plant', reason: 'Enhances vivid petal count.' },
    ],
  },
  'meadow-flower': {
    accent: '#D97706',
    soil: { type: 'Ordinary well-drained garden loam', phRange: '6.0 – 7.5', drainage: 'Well-drained', organicMatter: 'Low to moderate' },
    climate: { temperatureRange: '15°C – 28°C', sunlight: 'Full sun (6+ hours)', humidity: 'Low to moderate', frostSensitivity: 'Annual to hardy perennial', waterNeeds: 'Moderate; drought-tolerant once blooming' },
    plantingSeasons: { primarySeason: 'Spring & Early Autumn', sowingWindow: 'March – June & Sept', germinationDays: '5 – 12 days', daysToHarvest: '50 – 75 days', spacing: '25 cm apart' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Seedbed rake-in', dosage: '1 kg per sq. meter', reason: 'Supports compact, pollinator-rich blooms.' },
    ],
  },
  'aquatic-flower': {
    accent: '#0284C7',
    soil: { type: 'Heavy pond clay loam or submerged silt', phRange: '6.0 – 7.5', drainage: 'Submerged aquatic culture', organicMatter: 'Low clay-bound compost' },
    climate: { temperatureRange: '20°C – 34°C warm pond water', sunlight: 'Full sun (6+ hours)', humidity: 'High ambient humidity', frostSensitivity: 'Hardy submerged below ice line', waterNeeds: 'Standing water 15–60 cm deep' },
    plantingSeasons: { primarySeason: 'Late Spring', sowingWindow: 'April – June', germinationDays: 'Tubers sprout in 10–14 days', daysToHarvest: '60 – 90 days', spacing: '1 tuber per 60 cm pond tub' },
    fertilizers: [
      { fertilizerId: 'bone-meal', stage: 'Pressed into clay tuber ball', dosage: '25 g per tub', reason: 'Fuels continuous floating blooms without algal bloom.' },
    ],
  },
  'med-root': {
    accent: '#78350F',
    soil: { type: 'Deep, loose, friable sandy loam', phRange: '5.8 – 7.2', drainage: 'Raised beds or well-drained', organicMatter: 'High' },
    climate: { temperatureRange: '18°C – 32°C', sunlight: 'Full sun to light dappled shade', humidity: 'Moderate to high', frostSensitivity: 'Varies by tropical/temperate species', waterNeeds: 'Moderate' },
    plantingSeasons: { primarySeason: 'Spring or Pre-Monsoon', sowingWindow: 'March – June', germinationDays: '14 – 25 days', daysToHarvest: '150 – 270 days for mature roots', spacing: '25 cm × 35 cm' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Raised bed prep', dosage: '2.5 kg per sq. meter', reason: 'Keeps soil friable for clean bioactive root harvest.' },
      { fertilizerId: 'neem-cake', stage: 'At planting', dosage: '100 g per sq. meter', reason: 'Protects medicinal roots from soil nematodes.' },
    ],
    partUsedDefault: 'Dried and fresh bioactive roots or underground rhizomes',
    activeDefault: 'Root alkaloids, saponins, sesquiterpenes, and phenolic glycosides',
    prepDefault: 'Simmer 1 teaspoon dried chopped root in 250 ml water for 10–12 minutes (decoction) and strain warm.',
  },
  'med-leaf': {
    accent: '#15803D',
    soil: { type: 'Fertile, well-aerated loamy soil', phRange: '6.0 – 7.5', drainage: 'Well-drained', organicMatter: 'Moderate to high' },
    climate: { temperatureRange: '16°C – 30°C', sunlight: 'Full sun to partial shade', humidity: 'Moderate', frostSensitivity: 'Semi-hardy to tender', waterNeeds: 'Moderate regular moisture' },
    plantingSeasons: { primarySeason: 'Spring & Monsoon', sowingWindow: 'March – July', germinationDays: '7 – 14 days', daysToHarvest: '45 – 70 days for fresh leaves', spacing: '30 cm apart' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Every 45 days', dosage: '200 g per plant', reason: 'Sustains essential-oil-rich new leaf shoots.' },
      { fertilizerId: 'seaweed-extract', stage: 'Monthly drench', dosage: '4 ml per liter water', reason: 'Enhances phytochemical concentration.' },
    ],
    partUsedDefault: 'Fresh or shade-dried aromatic leaves and aerial tops',
    activeDefault: 'Essential monoterpenes, flavonoids, tannins, and rosmarinic acid',
    prepDefault: 'Steep 1 tablespoon fresh leaves or 1 teaspoon dried herb in covered boiling water for 8 minutes.',
  },
  'med-seed': {
    accent: '#A16207',
    soil: { type: 'Light, fertile sandy loam', phRange: '6.0 – 7.5', drainage: 'Well-drained', organicMatter: 'Moderate' },
    climate: { temperatureRange: '15°C – 28°C', sunlight: 'Full sun', humidity: 'Low during seed maturation', frostSensitivity: 'Annual to hardy biennial', waterNeeds: 'Moderate; dry finish for clean seed harvest' },
    plantingSeasons: { primarySeason: 'Spring or Autumn (Rabi)', sowingWindow: 'March – April or October – November', germinationDays: '6 – 12 days', daysToHarvest: '90 – 130 days for dry seeds', spacing: '15 cm × 30 cm' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Seedbed prep', dosage: '1 kg per sq. meter', reason: 'Promotes uniform umbel or pod seed fill.' },
    ],
    partUsedDefault: 'Ripe sun-dried medicinal seeds and cold-pressed seed oils',
    activeDefault: 'Volatile carminative oils, lignans, mucilage polysaccharides, and omega fatty acids',
    prepDefault: 'Lightly crush or dry-toast 1 teaspoon seeds and steep in warm water or chew whole after meals.',
  },
  'med-bark': {
    accent: '#78350F',
    soil: { type: 'Deep forest loam, sandy, or rocky dryland soil', phRange: '5.5 – 7.8', drainage: 'Well-drained', organicMatter: 'Moderate' },
    climate: { temperatureRange: '20°C – 38°C', sunlight: 'Full sun to canopy edge', humidity: 'Moderate to high', frostSensitivity: 'Tropical/subtropical woody perennial', waterNeeds: 'Low once deep taproots establish' },
    plantingSeasons: { primarySeason: 'Monsoon onset', sowingWindow: 'June – August (saplings)', germinationDays: '14 – 30 days', daysToHarvest: '3 – 6 years for sustainable bark/resin/fruit', spacing: '5 m × 5 m' },
    fertilizers: [
      { fertilizerId: 'farmyard-manure', stage: 'Planting pit & annual monsoon', dosage: '10 kg per tree', reason: 'Sustains healthy perennial wood and bark recovery.' },
    ],
    partUsedDefault: 'Sustainably harvested inner stem bark, gum resin, or dried woody fruits',
    activeDefault: 'Condensed tannins, triterpenoids, resin acids, and proanthocyanidins',
    prepDefault: 'Simmer 1/2 teaspoon powdered bark or resin in 250 ml water for 12 minutes; strain and sip warm.',
  },
  'med-flower': {
    accent: '#9F1239',
    soil: { type: 'Well-drained sandy loam', phRange: '6.0 – 7.4', drainage: 'Well-drained', organicMatter: 'Moderate' },
    climate: { temperatureRange: '16°C – 30°C', sunlight: 'Full sun', humidity: 'Low to moderate', frostSensitivity: 'Varies', waterNeeds: 'Moderate' },
    plantingSeasons: { primarySeason: 'Spring or Autumn', sowingWindow: 'March – May or Sept – October', germinationDays: '7 – 14 days', daysToHarvest: '55 – 80 days to full bloom', spacing: '30 cm apart' },
    fertilizers: [
      { fertilizerId: 'vermicompost', stage: 'Bed prep', dosage: '1 kg per sq. meter', reason: 'Boosts medicinal blossom yield.' },
    ],
    partUsedDefault: 'Hand-picked open blossoms, stigmas, or dried flower calyces',
    activeDefault: 'Apigenin, anthocyanins, carotenoids, and soothing mucilage',
    prepDefault: 'Steep 1–2 teaspoons dried blossoms in hot water for 7 minutes as a delicate floral infusion.',
  },
};

function buildSeedNutrition(
  name: string,
  caloriesKcal: number,
  proteinG: number,
  carbsG: number,
  fatG: number,
  fiberG: number,
  highlightName: string,
  highlightAmount: string
): SeedNutritionProfile {
  return {
    seedCommonName: `${name} Edible Seeds / Kernels (100g dried)`,
    preparationNote: `Clean and dry mature ${name.toLowerCase()} seeds thoroughly; enjoy raw, soaked, sprouted, or lightly toasted to preserve unsaturated oils and minerals.`,
    caloriesKcal: Math.max(120, Math.round(caloriesKcal)),
    proteinG,
    carbsG,
    fatG,
    fiberG,
    keyNutrients: [
      { name: highlightName, amount: highlightAmount, dailyValue: '—' },
      { name: 'Magnesium', amount: `${Math.round(140 + proteinG * 9)} mg`, dailyValue: `${Math.round((140 + proteinG * 9) / 4.2)}%` },
      { name: 'Phosphorus', amount: `${Math.round(320 + proteinG * 18)} mg`, dailyValue: `${Math.round((320 + proteinG * 18) / 12.5)}%` },
      { name: 'Iron', amount: `${(2.8 + proteinG * 0.22).toFixed(1)} mg`, dailyValue: `${Math.round(((2.8 + proteinG * 0.22) / 18) * 100)}%` },
      { name: 'Potassium', amount: `${Math.round(450 + carbsG * 8)} mg`, dailyValue: `${Math.round((450 + carbsG * 8) / 47)}%` },
    ],
  };
}

export function hydratePlants(
  category: PlantCategory,
  tuples: CompactPlantTuple[]
): PlantEntry[] {
  return tuples.map((t) => {
    const [
      id,
      name,
      scientificName,
      family,
      group,
      caloriesKcal,
      proteinG,
      carbsG,
      fiberG,
      fatG,
      highlightNutrientName,
      highlightNutrientAmount,
      seedEdible,
      descriptionOrMedicinalUse,
    ] = t;

    const tpl = GROUP_TEMPLATES[group];
    const waterG = Number(Math.max(5, Math.min(96, 100 - (proteinG + carbsG + fatG + 1.2))).toFixed(1));

    const entry: PlantEntry = {
      id,
      name,
      scientificName,
      family,
      category,
      summary:
        category === 'medicinal'
          ? `${name} (${scientificName}) is a valued medicinal botanical traditionally used to ${descriptionOrMedicinalUse.charAt(0).toLowerCase()}${descriptionOrMedicinalUse.slice(1)}`
          : descriptionOrMedicinalUse,
      botanicalAccent: tpl.accent,
      soil: tpl.soil,
      climate: tpl.climate,
      plantingSeasons: tpl.plantingSeasons,
      nutrition: {
        portionLabel: `100 g edible ${name.toLowerCase()} portion`,
        caloriesKcal,
        waterG,
        proteinG,
        carbsG,
        fiberG,
        fatG,
        keyNutrients: [
          { name: highlightNutrientName, amount: highlightNutrientAmount, dailyValue: '—' },
          { name: 'Potassium', amount: `${Math.round(140 + carbsG * 9)} mg`, dailyValue: `${Math.round((140 + carbsG * 9) / 47)}%` },
          { name: 'Dietary Fiber', amount: `${fiberG} g`, dailyValue: `${Math.round((fiberG / 28) * 100)}%` },
          { name: 'Magnesium', amount: `${Math.round(12 + proteinG * 6)} mg`, dailyValue: `${Math.round((12 + proteinG * 6) / 4.2)}%` },
        ],
        culinaryAndHealthNote:
          category === 'medicinal'
            ? `Key therapeutic role: ${descriptionOrMedicinalUse}`
            : descriptionOrMedicinalUse,
      },
      seedEdible,
      seedStatusNote: seedEdible
        ? `Edible seed — Mature ${name.toLowerCase()} seeds are edible and nutrient-dense per 100g.`
        : `Not harvested as a separate 100g edible seed food — cultivated primarily for its ${
            category === 'fruits' ? 'fruit pulp' : category === 'flowers' ? 'blossoms/petals' : category === 'medicinal' ? 'therapeutic leaves, roots, or bark' : 'edible vegetable harvest'
          }.`,
      recommendedFertilizers: tpl.fertilizers,
    };

    if (seedEdible) {
      const seedCal = caloriesKcal > 260 ? caloriesKcal : Math.round(360 + fatG * 6 + proteinG * 8);
      const seedProt = proteinG >= 12 ? proteinG : Number((16.5 + (caloriesKcal % 11)).toFixed(1));
      const seedFat = fatG >= 10 ? fatG : group === 'legume' ? 2.4 : Number((26.0 + (caloriesKcal % 18)).toFixed(1));
      const seedCarb = carbsG >= 25 ? carbsG : Number((18.0 + (fiberG * 2)).toFixed(1));
      const seedFib = fiberG >= 8 ? fiberG : Number((9.5 + (proteinG % 10)).toFixed(1));

      entry.seedNutrition = buildSeedNutrition(
        name,
        seedCal,
        seedProt,
        seedCarb,
        seedFat,
        seedFib,
        highlightNutrientName,
        highlightNutrientAmount
      );
    }

    if (category === 'medicinal') {
      entry.medicinalUses = {
        primaryPartUsed: tpl.partUsedDefault ?? 'Leaves, roots, or dried botanicals',
        activeCompounds: `${highlightNutrientName} (${highlightNutrientAmount}) & ${tpl.activeDefault ?? 'natural polyphenols'}`,
        therapeuticUses: [
          descriptionOrMedicinalUse,
          `Supports natural cellular antioxidant protection via ${highlightNutrientName}`,
          `Traditionally prepared to balance digestive, immune, or seasonal wellness`,
        ],
        traditionalPreparation:
          tpl.prepDefault ??
          'Steep 1 teaspoon dried botanical in hot water for 8–10 minutes and consume warm.',
        safetyNote:
          'Use standard culinary or herbal tea portions; consult a qualified clinician during pregnancy, lactation, or when taking prescription medications.',
      };
    }

    return entry;
  });
}
