import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { PEST_DISEASE_ENTRIES } from '../data/pestControl';
import { PLANTS } from '../data/plants';
import { MEDIA_ASSETS } from '../data/media';
import { PestDiseaseEntry, PestThreatCategory } from '../types/botany';
import { ActivePage } from './TopBar';
import { ResilientImage } from './ResilientImage';
import { PestDiagnosticPlate } from './PestDiagnosticPlate';
import { useLanguage } from '../i18n/LanguageContext';
import { getUiCopy } from '../i18n/uiTranslations';
import {
  FRUIT_PREVENTION_PILLARS_ML,
  PEST_ENTRIES_ML,
  QUICK_SYMPTOM_SIGNS_ML,
} from '../i18n/pestControlMl';
import { localizePlantEntry } from '../i18n/plantLocalization';

interface PestControlViewProps {
  initialFilter?: 'all' | PestThreatCategory;
  highlightPlantId?: string;
  onNavigate: (page: ActivePage) => void;
}

const FRUIT_PREVENTION_PILLARS_EN = [
  {
    step: '01. Physical Exclusion',
    title: 'Bag Developing Fruits & Cover Young Vines',
    detail:
      'Slip breathable waxed-paper or organza drawstring bags around walnut-sized guavas, mangoes, apples, and pomegranates to stop curculio beetles and fruit flies from puncturing peel. Cover cucurbits with fine spunbond mesh until flowers open.',
  },
  {
    step: '02. Protective Particle & Botanical Barriers',
    title: 'Kaolin Clay, Neem Oil & Timely Copper',
    detail:
      'Spray food-grade kaolin clay immediately after petal fall so beetles cannot grip fruit skin to lay eggs. Apply cold-pressed neem oil at dusk during adult beetle flights, and mist copper or Bacillus subtilis before damp rains to block fruit anthracnose.',
  },
  {
    step: '03. Strict Orchard & Bed Sanitation',
    title: 'Remove Fallen Infected & Beetle-Stung Fruit',
    detail:
      'Collect and deeply bury (or seal-dispose) every dropped, spotted, or worm-bored fruit every 48 hours. Leaving infected fruit on the ground lets borer larvae pupate in soil and fungal anthracnose spores splash onto low branches.',
  },
  {
    step: '04. Canopy Airflow & Basal Watering',
    title: 'Keep Leaves Dry & Trap Beetles on Borders',
    detail:
      'Prune dense interior orchard limbs so morning dew dries within two hours, water strictly at soil level via drip lines, and plant perimeter trap crops like Blue Hubbard squash or French marigolds to draw beetles away from harvest beds.',
  },
];

const QUICK_SYMPTOM_SIGNS_EN = [
  {
    zone: 'Leaves & Stems',
    signs: [
      'White dusty powder on top/bottom surfaces → Powdery Mildew',
      'Dark concentric "bullseye" rings with yellow halos → Early Blight',
      'Ragged chewed holes or lace-like skeletonized veins → Leaf & Cucumber Beetles',
      'Curled puckered new shoots with sticky black film → Aphids & Sooty Mold',
    ],
  },
  {
    zone: 'Roots & Plant Collar',
    signs: [
      'Midday wilting even while topsoil feels wet → Root Rot & Vascular Wilt',
      'Blackened mushy roots whose outer skin slides off → Pythium / Phytophthora',
      'Pinched dark stem base at soil line in seedlings → Damping-Off',
      'Sudden single-vine collapse after beetle feeding → Bacterial Wilt',
    ],
  },
  {
    zone: 'Developing & Ripe Fruits',
    signs: [
      'Sunken dark circular craters with pink spore centers → Fruit Anthracnose',
      'Pinhead puncture wounds oozing clear sap or dark frass → Fruit Borers & Weevils',
      'Crescent-shaped skin scars on young apples or plums → Plum Curculio Beetle',
      'Flat black leathery patch at fruit bottom → Blossom-End Rot',
    ],
  },
];

export function PestControlView({
  initialFilter = 'all',
  highlightPlantId,
  onNavigate,
}: PestControlViewProps) {
  const { language } = useLanguage();
  const copy = getUiCopy(language);

  const [categoryFilter, setCategoryFilter] = useState<'all' | PestThreatCategory>(initialFilter);
  const [query, setQuery] = useState(() => {
    if (!highlightPlantId) return '';
    const found = PLANTS.find((p) => p.id === highlightPlantId);
    if (!found) return '';
    return localizePlantEntry(found, language).name;
  });

  const localizeEntry = (entry: PestDiseaseEntry): PestDiseaseEntry => {
    if (language === 'en') return entry;
    const ml = PEST_ENTRIES_ML[entry.id];
    if (!ml) return entry;
    return {
      ...entry,
      name: ml.name,
      scientificOrPathogen: ml.scientificOrPathogen,
      targetPart: ml.targetPart,
      imageCaption: ml.imageCaption,
      overview: ml.overview,
      plantSigns: ml.plantSigns,
      fruitImpactNote: ml.fruitImpactNote ?? entry.fruitImpactNote,
      preventionSteps: ml.preventionSteps,
      organicRemedy: ml.organicRemedy,
    };
  };

  const counts = useMemo(() => {
    return {
      all: PEST_DISEASE_ENTRIES.length,
      disease: PEST_DISEASE_ENTRIES.filter((e) => e.category === 'disease').length,
      beetle: PEST_DISEASE_ENTRIES.filter((e) => e.category === 'beetle-insect').length,
      fruit: PEST_DISEASE_ENTRIES.filter((e) => e.category === 'fruit-attack').length,
    };
  }, []);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PEST_DISEASE_ENTRIES.filter((entry) => {
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) return false;
      if (!q) return true;

      const loc = localizeEntry(entry);
      const matchesText =
        entry.name.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        entry.scientificOrPathogen.toLowerCase().includes(q) ||
        loc.scientificOrPathogen.toLowerCase().includes(q) ||
        entry.overview.toLowerCase().includes(q) ||
        loc.overview.toLowerCase().includes(q) ||
        entry.targetPart.toLowerCase().includes(q) ||
        loc.targetPart.toLowerCase().includes(q) ||
        entry.plantSigns.some((s) => s.toLowerCase().includes(q)) ||
        loc.plantSigns.some((s) => s.toLowerCase().includes(q)) ||
        entry.preventionSteps.some(
          (p) => p.method.toLowerCase().includes(q) || p.detail.toLowerCase().includes(q)
        ) ||
        loc.preventionSteps.some(
          (p) => p.method.toLowerCase().includes(q) || p.detail.toLowerCase().includes(q)
        );

      const matchesPlant = entry.affectedPlantIds.some((pid) => {
        const plant = PLANTS.find((p) => p.id === pid);
        if (!plant) return false;
        const locPlant = localizePlantEntry(plant, language);
        return plant.name.toLowerCase().includes(q) || locPlant.name.toLowerCase().includes(q);
      });

      return matchesText || matchesPlant;
    }).map(localizeEntry);
  }, [categoryFilter, query, language]);

  const categoryLabel = (cat: PestThreatCategory) => {
    if (cat === 'disease') return copy.pest.catDisease;
    if (cat === 'beetle-insect') return copy.pest.catBeetle;
    return copy.pest.catFruit;
  };

  const severityStyle = (severity: PestDiseaseEntry['severity']) => {
    if (severity === 'Critical') return 'text-[#9A4A12] font-semibold';
    if (severity === 'High') return 'text-[#1B4332] font-semibold';
    return 'text-[#4D534D] font-medium';
  };

  const symptomSigns = language === 'ml' ? QUICK_SYMPTOM_SIGNS_ML : QUICK_SYMPTOM_SIGNS_EN;
  const preventionPillars =
    language === 'ml' ? FRUIT_PREVENTION_PILLARS_ML : FRUIT_PREVENTION_PILLARS_EN;
  const quickLookupTerms =
    language === 'ml'
      ? ['മാമ്പഴം', 'തക്കാളി', 'മത്തങ്ങ', 'ആപ്പിൾ', 'വണ്ടുകൾ', 'വെളുത്ത']
      : ['Mango', 'Tomato', 'Pumpkin', 'Apple', 'Beetles', 'White'];

  const renderEntryCard = (entry: PestDiseaseEntry) => {
    const affectedPlants = entry.affectedPlantIds
      .map((id) => PLANTS.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map((p) => localizePlantEntry(p, language));

    return (
      <article
        key={entry.id}
        className="bg-white border border-[#E5E0D5] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        <div className="lg:col-span-5 flex flex-col border-b lg:border-b-0 lg:border-r border-[#E5E0D5] bg-[#F9F7F2]">
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2EFE7]">
            {entry.image ? (
              <ResilientImage
                src={entry.image}
                alt={entry.imageCaption}
                fallbackTitle={entry.name}
                className="w-full h-full object-cover"
              />
            ) : entry.visualPlateVariant ? (
              <PestDiagnosticPlate variant={entry.visualPlateVariant} title={entry.name} />
            ) : null}
          </div>
          <div className="p-4 flex-1 flex flex-col justify-between gap-3 border-t border-[#E5E0D5]">
            <p className="text-xs font-serif italic text-[#70766F] leading-relaxed">
              {entry.imageCaption}
            </p>
            <div className="pt-2 border-t border-[#E5E0D5] space-y-1.5">
              <div className="text-xs font-mono text-[#70766F]">
                {copy.pest.targetZone} <span className="text-[#1B1E1B]">{entry.targetPart}</span>
              </div>
              {entry.fruitImpactNote && (
                <p className="text-xs text-[#9A4A12] leading-relaxed">
                  <span className="font-semibold">{copy.pest.fruitAttackRisk} </span>
                  {entry.fruitImpactNote}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F2EFE7] pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#70766F] font-mono">
                  <span>{categoryLabel(entry.category)}</span>
                  <span aria-hidden="true">·</span>
                  <span className={severityStyle(entry.severity)}>
                    {copy.pest.riskLabel} {copy.pest.severityLabels[entry.severity]}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#1B1E1B]">{entry.name}</h3>
                <p className="text-xs italic text-[#70766F]">{entry.scientificOrPathogen}</p>
              </div>
            </div>

            <p className="text-sm text-[#4D534D] leading-relaxed">{entry.overview}</p>

            <div className="space-y-2.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#9A4A12] font-medium">
                {copy.pest.signsHeading}
              </h4>
              <ul className="space-y-2 text-sm text-[#1B1E1B]">
                {entry.plantSigns.map((sign) => (
                  <li key={sign} className="flex items-start gap-2.5">
                    <span className="text-[#9A4A12] font-mono text-xs mt-1" aria-hidden="true">
                      —
                    </span>
                    <span className="leading-relaxed">{sign}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#1B4332] font-medium">
                {copy.pest.preventionHeading}
              </h4>
              <div className="divide-y divide-[#F2EFE7] border-t border-b border-[#F2EFE7]">
                {entry.preventionSteps.map((step) => (
                  <div key={step.method} className="py-2.5 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#1B1E1B]">{step.method}</span>
                      <span className="text-xs font-mono text-[#70766F]">{step.timing}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4D534D] leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#F9F7F2] border border-[#E5E0D5] rounded-lg p-4">
              <span className="text-xs font-mono text-[#1B4332] font-medium block mb-1">
                {copy.pest.treatmentHeading}
              </span>
              <p className="text-xs sm:text-sm text-[#4D534D] leading-relaxed">
                {entry.organicRemedy}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E0D5] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="text-[#70766F] font-mono">{copy.pest.affectedCrops}</span>
            {affectedPlants.map((plant) => (
              <button
                key={plant.id}
                type="button"
                onClick={() => {
                  onNavigate({ view: 'plant', plantId: plant.id });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 font-medium text-[#1B4332] hover:underline cursor-pointer whitespace-nowrap"
              >
                {plant.name}
                <ArrowRight className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-20 space-y-14">
      {/* Header & Search Hero */}
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => onNavigate({ view: 'home' })}
          className="inline-flex items-center gap-2 text-sm text-[#4D534D] hover:text-[#1B1E1B] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {copy.common.backToOverview}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E5E0D5] rounded-xl overflow-hidden">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono tracking-widest uppercase text-[#9A4A12]">
                {copy.pest.kicker}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B1E1B]">
                {copy.pest.title}
              </h1>
              <p className="text-sm sm:text-base text-[#4D534D] leading-relaxed">
                {copy.pest.subtitle}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE7] rounded-lg w-fit">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    categoryFilter === 'all'
                      ? 'bg-white text-[#1B1E1B] shadow-xs'
                      : 'text-[#4D534D] hover:text-[#1B1E1B]'
                  }`}
                >
                  {copy.pest.allThreats} ({counts.all})
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('disease')}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    categoryFilter === 'disease'
                      ? 'bg-[#1B4332] text-white shadow-xs'
                      : 'text-[#4D534D] hover:text-[#1B1E1B]'
                  }`}
                >
                  {copy.pest.plantInfections} ({counts.disease})
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('beetle-insect')}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    categoryFilter === 'beetle-insect'
                      ? 'bg-[#1B4332] text-white shadow-xs'
                      : 'text-[#4D534D] hover:text-[#1B1E1B]'
                  }`}
                >
                  {copy.pest.beetlesPests} ({counts.beetle})
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('fruit-attack')}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    categoryFilter === 'fruit-attack'
                      ? 'bg-[#9A4A12] text-white shadow-xs'
                      : 'text-[#4D534D] hover:text-[#1B1E1B]'
                  }`}
                >
                  {copy.pest.fruitAttacks} ({counts.fruit})
                </button>
              </div>

              <div className="space-y-2">
                <label htmlFor="pest-symptom-search" className="sr-only">
                  {copy.pest.searchLabel}
                </label>
                <div className="flex items-center bg-[#F9F7F2] border border-[#E5E0D5] rounded-lg px-3.5 py-2.5 focus-within:bg-white focus-within:border-[#1B4332] focus-within:ring-2 focus-within:ring-[#1B4332]/15">
                  <Search className="w-4 h-4 text-[#70766F] shrink-0 mr-2.5" />
                  <input
                    id="pest-symptom-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={copy.pest.searchPlaceholder}
                    className="w-full bg-transparent text-sm text-[#1B1E1B] placeholder:text-[#70766F] focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="text-xs text-[#70766F] hover:text-[#1B1E1B] px-2 cursor-pointer"
                    >
                      {copy.common.clear}
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#70766F]">
                  <span>{copy.pest.quickLookup}</span>
                  {quickLookupTerms.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="text-[#1B4332] hover:underline font-medium cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[260px] bg-[#F2EFE7]">
            <ResilientImage
              src={MEDIA_ASSETS.pestControlHero}
              alt={copy.pest.title}
              fallbackTitle={copy.pest.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Section 01: Visual Symptom & Sign Key */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#70766F]">
              {copy.pest.scoutingKicker}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
              {copy.pest.scoutingTitle}
            </h2>
          </div>
          <p className="text-sm text-[#4D534D] max-w-md">{copy.pest.scoutingSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {symptomSigns.map((group) => (
            <div
              key={group.zone}
              className="bg-white border border-[#E5E0D5] rounded-xl p-6 space-y-4"
            >
              <h3 className="font-serif text-xl font-semibold text-[#1B1E1B] border-b border-[#F2EFE7] pb-3">
                {group.zone}
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#4D534D]">
                {group.signs.map((sign) => (
                  <li key={sign} className="leading-relaxed flex items-start gap-2">
                    <span className="text-[#9A4A12] font-mono mt-0.5" aria-hidden="true">
                      •
                    </span>
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Section 02: Detailed Photographic & Diagnostic Plates */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#E5E0D5] pb-3">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#70766F]">
              {copy.pest.specimensKicker}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
              {copy.pest.specimensTitle}
            </h2>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#70766F]">
            {filteredEntries.length}{' '}
            {filteredEntries.length === 1 ? copy.pest.profileSingular : copy.pest.profilePlural}
          </span>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="bg-white border border-[#E5E0D5] rounded-xl p-10 text-center space-y-3">
            <p className="font-serif text-xl text-[#1B1E1B]">
              {copy.pest.noMatchPrefix} "{query}"
            </p>
            <p className="text-sm text-[#4D534D]">{copy.pest.noMatchHint}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategoryFilter('all');
              }}
              className="px-4 py-2 bg-[#1B4332] text-white text-sm font-medium rounded-lg cursor-pointer"
            >
              {copy.pest.showAllThreats}
            </button>
          </div>
        ) : (
          <div className="space-y-8">{filteredEntries.map(renderEntryCard)}</div>
        )}
      </section>

      {/* Section 03: Preventive Playbook for Fruits & Infected Plants */}
      <section className="space-y-6 border-t border-[#E5E0D5] pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#1B4332]">
              {copy.pest.playbookKicker}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
              {copy.pest.playbookTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate({ view: 'fertilizers', initialFilter: 'organic' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1B4332] hover:underline whitespace-nowrap cursor-pointer"
          >
            {copy.pest.exploreOrganics}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {preventionPillars.map((pillar) => (
            <div
              key={pillar.step}
              className="bg-white border border-[#E5E0D5] rounded-xl p-6 space-y-2.5"
            >
              <p className="text-xs font-mono text-[#9A4A12] font-medium">{pillar.step}</p>
              <h3 className="font-serif text-xl font-semibold text-[#1B1E1B]">{pillar.title}</h3>
              <p className="text-sm text-[#4D534D] leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
