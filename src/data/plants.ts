import { CategoryMeta, PlantEntry } from '../types/botany';
import { VEGETABLE_PLANTS } from './plantsVegetables';
import { FRUIT_PLANTS } from './plantsFruits';
import { FLOWER_PLANTS } from './plantsFlowers';
import { MEDICINAL_PLANTS } from './plantsMedicinal';
import { EXTENDED_VEGETABLES } from './extendedVegetables';
import { EXTENDED_FRUITS } from './extendedFruits';
import { EXTENDED_FLOWERS } from './extendedFlowers';
import { EXTENDED_MEDICINAL } from './extendedMedicinal';

export const HERO_IMAGE = '/src/assets/images/hero_botanical_almanac_1797146465870.jpg';
export const FERTILIZER_IMAGE = '/src/assets/images/fertilizer_soil_craft_1797146466776.jpg';

export const ALL_VEGETABLES: PlantEntry[] = [...VEGETABLE_PLANTS, ...EXTENDED_VEGETABLES];
export const ALL_FRUITS: PlantEntry[] = [...FRUIT_PLANTS, ...EXTENDED_FRUITS];
export const ALL_FLOWERS: PlantEntry[] = [...FLOWER_PLANTS, ...EXTENDED_FLOWERS];
export const ALL_MEDICINAL: PlantEntry[] = [...MEDICINAL_PLANTS, ...EXTENDED_MEDICINAL];

export const PLANTS: PlantEntry[] = [
  ...ALL_VEGETABLES,
  ...ALL_FRUITS,
  ...ALL_FLOWERS,
  ...ALL_MEDICINAL,
];

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'medicinal',
    label: 'Medicinal Plants',
    shortLabel: 'Medicinal',
    headline: 'Therapeutic Herbs & Apothecary Roots',
    description:
      'Bioactive rhizomes, adaptogens, and aromatic leaves cultivated for traditional remedies, essential oils, and phytochemical potency.',
    image: '/src/assets/images/category_medicinal_1797146465624.jpg',
    specimenCountLabel: `${ALL_MEDICINAL.length} specimens · Medicinal uses, soil & nutrition`,
  },
  {
    id: 'fruits',
    label: 'Fruits',
    shortLabel: 'Fruits',
    headline: 'Orchard Crops, Melons & Berry Vines',
    description:
      'Tropical tree fruits, antioxidant-rich berries, and seeded orchard harvests profiled with full mineral and edible seed data.',
    image: '/src/assets/images/category_fruits_1797146465945.jpg',
    specimenCountLabel: `${ALL_FRUITS.length} specimens · Soil, climate & 100g fruit profiles`,
  },
  {
    id: 'flowers',
    label: 'Flowers',
    shortLabel: 'Flowers',
    headline: 'Pollinator Blooms & Seed-Bearing Ornamentals',
    description:
      'Companion blossoms, oilseed heads, and culinary petals supporting pollinator ecology, herbal infusions, and edible seed harvests.',
    image: '/src/assets/images/category_flowers_1797146465928.jpg',
    specimenCountLabel: `${ALL_FLOWERS.length} specimens · Bloom care & edible seed tables`,
  },
  {
    id: 'vegetables',
    label: 'Vegetables',
    shortLabel: 'Vegetables',
    headline: 'Field Gourds, Nightshades & Leafy Greens',
    description:
      'Nutrient-dense kitchen garden staples from deep-rooting pumpkins and okra to mineral-packed greens and vine crops.',
    image: '/src/assets/images/category_vegetables_1797146465584.jpg',
    specimenCountLabel: `${ALL_VEGETABLES.length} specimens · Full crop & seed nutrition`,
  },
];
