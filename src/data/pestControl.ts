import { PestDiseaseEntry } from '../types/botany';
import { MEDIA_ASSETS } from './media';

export const PEST_DISEASE_ENTRIES: PestDiseaseEntry[] = [
  {
    id: 'powdery-mildew',
    name: 'Powdery Mildew Infection',
    scientificOrPathogen: 'Podosphaera xanthii / Erysiphe spp. (Fungal)',
    category: 'disease',
    targetPart: 'Leaves, Stems & Vine Buds',
    severity: 'High',
    image: MEDIA_ASSETS.diseasePowderyMildew,
    imageCaption:
      'Fig. P1 — Squash and pumpkin leaves showing characteristic dusty white fungal colonies and yellowing margins.',
    overview:
      'A surface-colonizing fungal infection that thrives in warm days paired with cool, humid nights and stagnant canopy air. It blocks leaf photosynthesis, weakens vine vigor, and causes premature fruit sunscald or poorly sweetened melons and pumpkins.',
    plantSigns: [
      'Talcum-like white or pale-gray dusty patches spreading across upper and lower leaf surfaces.',
      'Chlorotic yellowing margins followed by dry, brittle, upward-curling leaves.',
      'Stunted shoot tips, premature defoliation, and poorly flavored or sun-scalded developing fruits.',
    ],
    fruitImpactNote:
      'While the white mycelium rarely consumes hard fruit skin directly, early leaf loss exposes pumpkins, melons, and grapes to sunburn and drops fruit sugar accumulation.',
    preventionSteps: [
      {
        method: 'Canopy Spacing & Airflow Pruning',
        timing: 'At planting & mid-vine growth',
        detail:
          'Space cucurbits and roses generously; remove older lower leaves touching damp soil to eliminate humid microclimates.',
      },
      {
        method: 'Preventive Potassium Bicarbonate or Milk Mist',
        timing: 'Every 7–10 days in humid weather',
        detail:
          'Spray diluted potassium bicarbonate (1 tbsp/gal) or 40% skim milk solution in morning sun to raise leaf-surface pH above fungal germination range.',
      },
      {
        method: 'Basal Drip Irrigation Only',
        timing: 'Throughout growing season',
        detail:
          'Water soil directly at root zones before noon; never wet foliage in late afternoon or evening.',
      },
    ],
    organicRemedy:
      'Apply wettable sulfur or cold-pressed neem oil (never combine sulfur and oil within 14 days) at first white pinpoint spots, and discard heavily coated leaves in sealed waste rather than garden compost.',
    affectedPlantIds: ['pumpkin', 'cucumber', 'zucchini', 'watermelon', 'okra', 'rose', 'tulsi'],
  },
  {
    id: 'early-blight-leaf-spot',
    name: 'Early Blight & Concentric Leaf Spot',
    scientificOrPathogen: 'Alternaria solani (Fungal)',
    category: 'disease',
    targetPart: 'Lower Foliage, Stems & Fruit Calyx',
    severity: 'High',
    visualPlateVariant: 'blight-spots',
    imageCaption:
      'Plate P2 — Botanical pathology plate of concentric target-ring necrotic lesions with yellow halos on solanaceous foliage.',
    overview:
      'An aggressive soil-borne fungus splashed onto lower leaves by rain or overhead watering. Once established on aging foliage, spores climb up the canopy and infect stems and maturing fruits near the calyx.',
    plantSigns: [
      'Dark brown circular lesions with concentric "bullseye" rings appearing first on oldest lower leaves.',
      'Bright yellow chlorotic halos expanding around each necrotic target spot before leaves drop.',
      'Sunken dark leathery lesions near the stem end of green or ripening tomatoes and eggplants.',
    ],
    fruitImpactNote:
      'Spores wash from blighted leaves directly onto fruit shoulders, producing sunken velvety black decay near the stem scar.',
    preventionSteps: [
      {
        method: 'Straw Mulch Splash Barrier',
        timing: 'Immediately after transplanting',
        detail:
          'Lay 5–8 cm of clean dry straw or leaf mulch beneath tomatoes and peppers so rain cannot bounce soil spores onto lower stems.',
      },
      {
        method: 'Lower-Stem Pruning & Staking',
        timing: 'Once plants reach 45 cm height',
        detail:
          'Strip the bottom 25–30 cm of leaves on staked tomatoes and eggplants to keep foliage cleanly above soil splash zones.',
      },
      {
        method: '3-Year Solanaceae Rotation',
        timing: 'Seasonal crop planning',
        detail:
          'Never plant tomatoes, potatoes, or eggplants in the same bed within three consecutive seasons.',
      },
    ],
    organicRemedy:
      'Prune spotted lower leaves using alcohol-sanitized shears and mist remaining foliage with copper octanoate or Bacillus subtilis biofungicide prior to forecasted rain.',
    affectedPlantIds: ['tomato', 'potato', 'eggplant', 'bell-pepper'],
  },
  {
    id: 'root-rot-damping-off',
    name: 'Root Rot & Collar Wilt',
    scientificOrPathogen: 'Pythium / Phytophthora / Fusarium spp. (Oomycete & Fungal)',
    category: 'disease',
    targetPart: 'Roots, Rhizomes & Soil-Line Stem',
    severity: 'Critical',
    visualPlateVariant: 'root-rot',
    imageCaption:
      'Plate P3 — Root cross-section showing waterlogged cortical decay, stem collar constriction, and midday vascular wilt.',
    overview:
      'Waterlogged, poorly aerated soils trigger oomycete and fungal root pathogens that suffocate feeder roots and block vascular water transport—even while soil remains saturated.',
    plantSigns: [
      'Plants wilt dramatically during midday warmth despite moist or wet soil around the crown.',
      'Soft, brown-to-black water-soaked roots whose outer sheath slips off easily when gently tugged.',
      'Pinched, darkened stem collar at the soil line in young seedlings or rotting rhizomes in turmeric and ginger.',
    ],
    fruitImpactNote:
      'Infected trees and vines drop immature fruit prematurely or produce shriveled, undersized yields due to collapsed water and mineral transport.',
    preventionSteps: [
      {
        method: 'Raised Beds & Coarse Drainage',
        timing: 'Before planting or rhizome sowing',
        detail:
          'Amend heavy clay with coarse river sand, coco-coir, and aged compost; plant papaya, avocado, and ginger on 20–30 cm raised ridges.',
      },
      {
        method: 'Neem Cake & Trichoderma Inoculation',
        timing: 'At bed preparation',
        detail:
          'Incorporate Trichoderma viride enriched vermicompost and cold-pressed neem cake around root zones to outcompete Pythium.',
      },
      {
        method: 'Cycle Irrigation by Moisture Depth',
        timing: 'Daily field check',
        detail:
          'Allow the top 3–4 cm of soil to dry slightly between deep waterings so oxygen reaches feeder roots.',
      },
    ],
    organicRemedy:
      'Uproot severely collapsed plants immediately with surrounding soil, stop irrigation until beds drain, and drench neighboring root zones with biological Trichoderma + Bacillus amyloliquefaciens.',
    affectedPlantIds: ['turmeric', 'ginger', 'papaya', 'avocado', 'aloe-vera', 'bell-pepper'],
  },
  {
    id: 'cucumber-leaf-beetles',
    name: 'Striped Cucumber & Metallic Leaf Beetles',
    scientificOrPathogen: 'Acalymma vittatum & Chrysomelidae (Coleoptera)',
    category: 'beetle-insect',
    targetPart: 'Leaves, Blossoms, Stems & Young Rinds',
    severity: 'High',
    image: MEDIA_ASSETS.pestBeetleDamage,
    imageCaption:
      'Fig. P4 — Striped cucumber beetle and metallic green leaf beetles chewing irregular holes and skeletonizing leaf veins.',
    overview:
      'Voracious chewing beetles that overwinter in garden debris and emerge in warm spring weather. Beyond stripping leaf surface area, cucumber beetles carry bacterial wilt (Erwinia tracheiphila) in their digestive tract and infect vines through feeding wounds.',
    plantSigns: [
      'Irregular ragged holes chewed between leaf veins, leaving delicate lace-like skeletonized foliage.',
      'Swarms of yellow-and-black striped or iridescent green beetles hiding inside blossoms and beneath leaves.',
      'Sudden single-runner wilting (bacterial wilt) following beetle feeding on stems and petioles.',
    ],
    fruitImpactNote:
      'Adult beetles scar the tender rind of young pumpkins, cucumbers, and melons, while their soil-dwelling larvae tunnel into roots and fruit bellies resting on damp ground.',
    preventionSteps: [
      {
        method: 'Floating Spunbond Row Covers',
        timing: 'From seed emergence until first female bloom',
        detail:
          'Seal young vines under breathable fine-mesh insect netting anchored cleanly along bed edges; uncover when blossoms open for bees.',
      },
      {
        method: 'Kaolin Clay Particle Film Barrier',
        timing: 'Post-bloom & after heavy rain',
        detail:
          'Coat leaves, stems, and developing fruit skins with food-grade kaolin clay—it irritates beetle tarsi and deters egg-laying without harming bees.',
      },
      {
        method: 'Perimeter Trap Cropping & Straw Mulch',
        timing: '2 weeks prior to main crop',
        detail:
          'Plant Blue Hubbard squash or French marigolds along field edges to draw beetles away from cash crops; mulch beneath melons to block larval soil entry.',
      },
    ],
    organicRemedy:
      'Hand-knock sluggish beetles into soapy water at dawn when cool temperatures slow flight, and spot-apply cold-pressed neem oil or spinosad strictly in the evening after pollinators leave.',
    affectedPlantIds: ['pumpkin', 'cucumber', 'watermelon', 'muskmelon', 'french-bean', 'eggplant'],
  },
  {
    id: 'aphids-whiteflies-vectors',
    name: 'Aphids, Whiteflies & Honeydew Sooty Mold',
    scientificOrPathogen: 'Aphis gossypii / Bemisia tabaci (Sap-Sucking Hemiptera)',
    category: 'beetle-insect',
    targetPart: 'Tender Shoots, Underside Leaves & Buds',
    severity: 'Moderate',
    visualPlateVariant: 'aphid-curl',
    imageCaption:
      'Plate P5 — Curled apical shoots with sap-sucking colonies on leaf undersides and sticky black sooty mold coating.',
    overview:
      'Rapidly multiplying sap-feeders that cluster beneath young shoot tips, draining plant phloem and transmitting mosaic viruses. Their sugary honeydew waste coats lower leaves and fruits in black sooty mold.',
    plantSigns: [
      'Distorted, tightly curled or puckered new shoots and flower buds crowded with soft-bodied insects.',
      'Sticky glossy honeydew droplets on upper leaves and fruits, turning into powdery black sooty mold.',
      'Ant trails marching steadily up stems to farm aphid colonies and guard them from predators.',
    ],
    fruitImpactNote:
      'Sooty mold blackens citrus, mango, guava, and okra skins, reducing sunlight capture and ruining market quality even when flesh remains intact.',
    preventionSteps: [
      {
        method: 'Balanced Nitrogen Discipline',
        timing: 'Throughout vegetative growth',
        detail:
          'Avoid excessive fast-release urea/nitrogen that produces soft, sap-rich shoots irresistible to aphids.',
      },
      {
        method: 'Beneficial Insectary Companions',
        timing: 'At border planting',
        detail:
          'Interplant coriander, fennel, cosmos, and marigold to attract ladybird beetles, lacewings, and hoverflies.',
      },
      {
        method: 'Ant Exclusion Bands',
        timing: 'Early spring on fruit trees',
        detail:
          'Wrap sticky horticultural bands around mango, citrus, and guava trunks so ants cannot protect aphids from ladybugs.',
      },
    ],
    organicRemedy:
      'Blast colonies off sturdy stems with a sharp morning water jet, then coat leaf undersides with insecticidal potassium fatty-acid soap or neem oil emulsion.',
    affectedPlantIds: ['okra', 'hibiscus', 'rose', 'bell-pepper', 'orange', 'lemon', 'mango'],
  },
  {
    id: 'fruit-anthracnose-rot',
    name: 'Fruit Anthracnose & Fungal Bitter Rot',
    scientificOrPathogen: 'Colletotrichum gloeosporioides / C. coccodes (Fungal)',
    category: 'fruit-attack',
    targetPart: 'Ripening Fruits, Blossom Panicles & Pedicels',
    severity: 'Critical',
    image: MEDIA_ASSETS.fruitRotAnthracnose,
    imageCaption:
      'Fig. P6 — Mango and tomato fruits infected with sunken dark circular anthracnose lesions and concentric spore rings.',
    overview:
      'The most destructive pre- and post-harvest fruit infection in humid orchards and vegetable plots. Latent spores settle on young green fruits during wet weather and erupt into soft, sunken black rot pockets as fruits ripen.',
    plantSigns: [
      'Tiny dark flecks on green fruit skin that expand into sunken circular brown-black craters as fruit softens.',
      'Pinkish-orange or salmon gelatinous spore masses appearing inside sunken lesions during damp mornings.',
      'Blackening flower panicles ("blossom blight") and tear-streak staining down mango and papaya rinds.',
    ],
    fruitImpactNote:
      'Direct infection of edible fruit flesh causes rapid post-harvest spoilage, sour off-flavors, and spreads cleanly from one infected fruit to neighboring stored produce.',
    preventionSteps: [
      {
        method: 'Orchard Canopy Thinning',
        timing: 'Post-harvest dormant pruning',
        detail:
          'Open crowded inner tree limbs so morning sunlight and breeze dry dew off fruit clusters within two hours of sunrise.',
      },
      {
        method: 'Protective Copper or Bio-Spray Before Rain',
        timing: 'Panicle emergence through marble fruit stage',
        detail:
          'Apply fixed copper hydroxide or Bacillus subtilis before monsoon or heavy spring rains to stop spores germinating on young peel.',
      },
      {
        method: 'Zero-Ground Sanitation & Hot-Water Dip',
        timing: 'Weekly scouting & harvest day',
        detail:
          'Collect and bury every fallen spotted fruit immediately; dip freshly picked mangoes in 52°C water for 5 minutes to neutralize latent peel spores.',
      },
    ],
    organicRemedy:
      'Harvest ripe fruit promptly, cull any spotted fruit immediately away from healthy crates, and prune dead dry twigs that harbor overwintering Colletotrichum spores.',
    affectedPlantIds: ['mango', 'tomato', 'bell-pepper', 'guava', 'papaya', 'strawberry', 'grape'],
  },
  {
    id: 'fruit-borer-curculio-beetles',
    name: 'Fruit Borers, Curculio Beetles & Sap Weevils',
    scientificOrPathogen: 'Conotrachelus nenuphar / Carpophilus / Leucinodes (Beetles & Larvae)',
    category: 'fruit-attack',
    targetPart: 'Developing & Ripening Fruits',
    severity: 'Critical',
    image: MEDIA_ASSETS.fruitBorerWeevil,
    imageCaption:
      'Fig. P7 — Orchard apples and guavas damaged by beetle punctures, sap ooze, dark frass, and internal fruit boring.',
    overview:
      'Fruit-piercing beetles, plum curculio weevils, and shoot/fruit borers puncture developing fruit skins to feed and lay eggs directly inside the pulp. Entry wounds also invite sour-rot fungi and sap beetles.',
    plantSigns: [
      'Small dark pinprick holes or crescent-shaped scars on young apples, guavas, peaches, and eggplants.',
      'Clear amber sap ooze or dark granular frass (insect waste) pushed out around entry holes and fruit calyx.',
      'Drooping shoot tips on eggplant or okra followed by mushy, worm-tunneled fruit interiors and premature drop.',
    ],
    fruitImpactNote:
      'Larvae tunnel straight to the fruit core or seed cavity, turning flesh bitter and brown while sap beetles swarm the fermenting wounds.',
    preventionSteps: [
      {
        method: 'Individual Fruit Bagging',
        timing: 'At marble-to-walnut fruit size (after natural June drop)',
        detail:
          'Slip breathable waxed-paper, kraft, or organza drawstring bags over young guavas, mangoes, apples, and pomegranates to physically block beetles and fruit flies.',
      },
      {
        method: 'Kaolin Clay Barrier After Petal Fall',
        timing: 'Weekly during first 5 weeks of fruit set',
        detail:
          'Coat developing fruitlets in white kaolin clay film so curculio beetles cannot grip the peel to cut egg-laying crescents.',
      },
      {
        method: 'Pheromone Traps & Fallen-Fruit Destruction',
        timing: 'From first flowering through harvest',
        detail:
          'Hang species-specific pheromone traps at canopy height to intercept adult borers, and remove dropped grub-infested fruit every 48 hours before larvae enter soil to pupate.',
      },
    ],
    organicRemedy:
      'Trim wilted bored shoots 5 cm below the entry hole, apply spinosad or neem-azadirachtin at dusk during adult flight peaks, and cover orchard soil with thick mulch or predatory nematodes.',
    affectedPlantIds: ['apple', 'guava', 'peach', 'plum', 'eggplant', 'okra', 'pomegranate'],
  },
  {
    id: 'blossom-end-rot-soft-rot',
    name: 'Blossom-End Rot & Secondary Fruit Soft Rot',
    scientificOrPathogen: 'Calcium Transport Deficiency + Pectobacterium Secondary Rot',
    category: 'fruit-attack',
    targetPart: 'Blossom End of Developing Fruits',
    severity: 'Moderate',
    visualPlateVariant: 'blossom-end-rot',
    imageCaption:
      'Plate P8 — Cross-section of tomato and pepper blossom ends showing sunken leathery black necrosis from calcium imbalance.',
    overview:
      'A physiological calcium-transport breakdown triggered by erratic watering or high-salt fertilizers during rapid fruit swell. Once the blossom end turns leathery, opportunistic bacteria and sap beetles invade and liquefy the fruit.',
    plantSigns: [
      'Pale tan water-soaked bruise at the bottom (blossom end) of half-grown tomatoes, peppers, or squash.',
      'Spot darkens, flattens, and becomes tough, dry, and sunken like black leather.',
      'Secondary watery collapse and sour odor if rain or beetles breach the weakened blossom scar.',
    ],
    fruitImpactNote:
      'Makes developing fruits unmarketable on the vine; removing early affected fruits redirects calcium to younger clusters.',
    preventionSteps: [
      {
        method: 'Even Moisture & Deep Organic Mulch',
        timing: 'From flowering through fruit fill',
        detail:
          'Irrigate on a steady schedule and maintain 7 cm of straw mulch so soil never swings between bone-dry and flooded.',
      },
      {
        method: 'Soil pH 6.2–6.8 & Calcium Balance',
        timing: 'Pre-plant & early fruit set',
        detail:
          'Test soil pH (calcium locks out in acidic soil below 5.8); supplement with bone meal, crushed eggshell compost, or calcium nitrate if needed.',
      },
      {
        method: 'Avoid Ammonium Nitrogen Spikes',
        timing: 'During active fruiting',
        detail:
          'Excess ammonium-rich fertilizer competes directly against root calcium uptake; switch to balanced potassium-calcium nutrition once flowering starts.',
      },
    ],
    organicRemedy:
      'Pick off badly sunken young fruits immediately so the plant channels energy to healthy blossoms, stabilize watering cadence, and apply liquid kelp + calcium foliar mist.',
    affectedPlantIds: ['tomato', 'bell-pepper', 'pumpkin', 'watermelon', 'zucchini'],
  },
];
