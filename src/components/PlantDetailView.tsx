import { useMemo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CATEGORIES, PLANTS } from '../data/plants';
import { FERTILIZERS } from '../data/fertilizers';
import { MEDIA_ASSETS } from '../data/media';
import { ActivePage } from './TopBar';
import { ResilientImage } from './ResilientImage';
import { BotanicalIllustration } from './BotanicalIllustration';
import { PlantSpecimenImage } from './PlantSpecimenImage';
import { useLanguage } from '../i18n/LanguageContext';
import { getUiCopy } from '../i18n/uiTranslations';
import { localizeCategoryMeta, localizePlantEntry } from '../i18n/plantLocalization';
import { FERTILIZERS_ML } from '../i18n/fertilizersMl';

interface PlantDetailViewProps {
  plantId: string;
  onNavigate: (page: ActivePage) => void;
}

export function PlantDetailView({ plantId, onNavigate }: PlantDetailViewProps) {
  const { language } = useLanguage();
  const copy = getUiCopy(language);

  const rawPlant = PLANTS.find((p) => p.id === plantId) ?? PLANTS[0];
  const plant = useMemo(() => localizePlantEntry(rawPlant, language), [rawPlant, language]);

  const rawCategoryMeta = CATEGORIES.find((c) => c.id === plant.category) ?? CATEGORIES[0];
  const categoryMeta = useMemo(
    () => localizeCategoryMeta(rawCategoryMeta, language),
    [rawCategoryMeta, language]
  );

  const getFertName = (id: string, fallback: string) =>
    language === 'ml' ? FERTILIZERS_ML[id]?.name ?? fallback : fallback;

  const getFertNpk = (id: string, fallback: string) =>
    language === 'ml' ? FERTILIZERS_ML[id]?.npkRatio ?? fallback : fallback;

  const organicRecs = plant.recommendedFertilizers
    .map((rec) => ({
      rec,
      fert: FERTILIZERS.find((f) => f.id === rec.fertilizerId),
    }))
    .filter((item) => item.fert && item.fert.type === 'organic');

  const inorganicRecs = plant.recommendedFertilizers
    .map((rec) => ({
      rec,
      fert: FERTILIZERS.find((f) => f.id === rec.fertilizerId),
    }))
    .filter((item) => item.fert && item.fert.type === 'inorganic');

  return (
    <article className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-20 space-y-12">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate({ view: 'category', category: plant.category })}
          className="inline-flex items-center gap-2 text-sm text-[#4D534D] hover:text-[#1B1E1B] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {copy.detail.backTo} {categoryMeta.label}
        </button>

        <div className="text-xs text-[#70766F] font-mono">
          {categoryMeta.label} · {plant.family}
        </div>
      </div>

      {/* Specimen Overview Split */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E5E0D5] rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#70766F]">
              <span className="italic">{plant.scientificName}</span>
              <span aria-hidden="true">·</span>
              <span>{plant.family}</span>
              <span aria-hidden="true">·</span>
              <span className={plant.seedEdible ? 'text-[#9A4A12] font-medium' : ''}>
                {plant.seedEdible ? copy.detail.edibleSeedIncluded : copy.detail.nonSeedCrop}
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1B1E1B]">
                {plant.name}
              </h1>
              <BotanicalIllustration
                plantId={plant.id}
                category={plant.category}
                family={plant.family}
                accent={plant.botanicalAccent}
                className="w-20 h-20 shrink-0 hidden sm:block"
              />
            </div>

            <p className="text-base text-[#4D534D] leading-relaxed">{plant.summary}</p>
          </div>

          <div className="pt-4 border-t border-[#F2EFE7] grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <span className="text-xs text-[#70766F] block">{copy.detail.idealSoilPh}</span>
              <span className="font-mono text-sm font-medium tabular-nums text-[#1B1E1B]">
                {plant.soil.phRange.split('(')[0].trim()}
              </span>
            </div>
            <div>
              <span className="text-xs text-[#70766F] block">{copy.detail.temperature}</span>
              <span className="font-mono text-sm font-medium tabular-nums text-[#1B1E1B]">
                {plant.climate.temperatureRange.split(';')[0].split('(')[0].trim()}
              </span>
            </div>
            <div>
              <span className="text-xs text-[#70766F] block">{copy.detail.harvestTime}</span>
              <span className="font-mono text-sm font-medium tabular-nums text-[#1B1E1B]">
                {plant.plantingSeasons.daysToHarvest.split(';')[0]}
              </span>
            </div>
            <div>
              <span className="text-xs text-[#70766F] block">{copy.detail.crop100g}</span>
              <span className="font-mono text-sm font-medium tabular-nums text-[#1B1E1B]">
                {plant.nutrition.caloriesKcal} {copy.common.kcal}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="h-full flex flex-col bg-white border border-[#E5E0D5] rounded-xl overflow-hidden">
            <PlantSpecimenImage plant={rawPlant} eager className="flex-1 min-h-[260px]" />
            <figcaption className="px-4 py-2.5 text-xs font-serif italic text-[#70766F] border-t border-[#E5E0D5]">
              {plant.id === 'pumpkin'
                ? copy.detail.figPumpkinCaption
                : `${plant.name} (${plant.scientificName}) — ${categoryMeta.label} ${copy.detail.figSpecimenSuffix}`}
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Medicinal Uses Section */}
      {plant.medicinalUses && (
        <section className="space-y-6">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#1B4332]">
              {copy.detail.therapeuticKicker}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
              {copy.detail.medicinalHeading}
            </h2>
          </div>

          <div className="bg-white border border-[#E5E0D5] rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-sm font-semibold text-[#1B1E1B]">
                {copy.detail.primaryHealthUsesPrefix} {plant.name}
              </h3>
              <ul className="space-y-3 text-sm text-[#4D534D]">
                {plant.medicinalUses.therapeuticUses.map((use) => (
                  <li key={use} className="flex items-start gap-2.5">
                    <span className="text-[#1B4332] font-mono text-xs mt-1" aria-hidden="true">
                      —
                    </span>
                    <span className="leading-relaxed">{use}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-[#F9F7F2] border border-[#E5E0D5] rounded-lg p-5 space-y-4">
              <div>
                <span className="text-xs font-mono text-[#70766F] block mb-1">
                  {copy.detail.partUsed}
                </span>
                <p className="text-sm font-medium text-[#1B1E1B]">
                  {plant.medicinalUses.primaryPartUsed}
                </p>
              </div>
              <div>
                <span className="text-xs font-mono text-[#70766F] block mb-1">
                  {copy.detail.activePhytochemicals}
                </span>
                <p className="text-sm text-[#1B1E1B]">{plant.medicinalUses.activeCompounds}</p>
              </div>
              <div>
                <span className="text-xs font-mono text-[#70766F] block mb-1">
                  {copy.detail.traditionalPreparation}
                </span>
                <p className="text-sm text-[#4D534D] leading-relaxed">
                  {plant.medicinalUses.traditionalPreparation}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E5E0D5]">
                <span className="text-xs font-mono text-[#9A4A12] block mb-1">
                  {copy.detail.safetyNote}
                </span>
                <p className="text-xs text-[#4D534D] leading-relaxed">
                  {plant.medicinalUses.safetyNote}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Soil & Climate Section */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-mono tracking-widest uppercase text-[#70766F]">
            {copy.detail.envKicker}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
            {copy.detail.envHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Soil Card */}
          <div className="bg-white border border-[#E5E0D5] rounded-xl overflow-hidden flex flex-col">
            <div className="h-44 w-full bg-[#F2EFE7] overflow-hidden">
              <ResilientImage
                src={MEDIA_ASSETS.soil}
                alt={copy.detail.soilHeading}
                fallbackTitle={copy.detail.soilHeading}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-[#1B1E1B]">
                {copy.detail.soilHeading}
              </h3>
              <dl className="divide-y divide-[#F2EFE7] text-sm">
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#70766F] shrink-0">{copy.detail.preferredTexture}</dt>
                  <dd className="text-[#1B1E1B] sm:text-right font-medium">{plant.soil.type}</dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#70766F] shrink-0">{copy.detail.optimalPh}</dt>
                  <dd className="font-mono tabular-nums text-[#1B1E1B] sm:text-right font-medium">
                    {plant.soil.phRange}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#70766F] shrink-0">{copy.detail.drainage}</dt>
                  <dd className="text-[#1B1E1B] sm:text-right">{plant.soil.drainage}</dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#70766F] shrink-0">{copy.detail.organicMatter}</dt>
                  <dd className="text-[#1B1E1B] sm:text-right">{plant.soil.organicMatter}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Climate Card */}
          <div className="bg-white border border-[#E5E0D5] rounded-xl overflow-hidden flex flex-col">
            <div className="h-44 w-full bg-[#F2EFE7] overflow-hidden">
              <ResilientImage
                src={MEDIA_ASSETS.climate}
                alt={copy.detail.climateHeading}
                fallbackTitle={copy.detail.climateHeading}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-[#1B1E1B]">
                {copy.detail.climateHeading}
              </h3>
              <dl className="divide-y divide-[#F2EFE7] text-sm">
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#70766F] shrink-0">{copy.detail.tempRange}</dt>
                  <dd className="font-mono tabular-nums text-[#1B1E1B] sm:text-right font-medium">
                    {plant.climate.temperatureRange}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#70766F] shrink-0">{copy.detail.sunlight}</dt>
                  <dd className="text-[#1B1E1B] sm:text-right">{plant.climate.sunlight}</dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#70766F] shrink-0">{copy.detail.humidity}</dt>
                  <dd className="text-[#1B1E1B] sm:text-right">{plant.climate.humidity}</dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#70766F] shrink-0">{copy.detail.frostTolerance}</dt>
                  <dd className="text-[#1B1E1B] sm:text-right">{plant.climate.frostSensitivity}</dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#70766F] shrink-0">{copy.detail.irrigation}</dt>
                  <dd className="text-[#1B1E1B] sm:text-right">{plant.climate.waterNeeds}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Best Planting Seasons */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-mono tracking-widest uppercase text-[#70766F]">
            {copy.detail.seasonKicker}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
            {copy.detail.seasonHeading}
          </h2>
        </div>

        <div className="bg-white border border-[#E5E0D5] rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <div>
            <span className="text-xs text-[#70766F] block mb-1">{copy.detail.primarySeason}</span>
            <span className="text-sm font-semibold text-[#1B1E1B]">
              {plant.plantingSeasons.primarySeason}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#70766F] block mb-1">{copy.detail.sowingWindow}</span>
            <span className="text-sm text-[#1B1E1B]">{plant.plantingSeasons.sowingWindow}</span>
          </div>
          <div>
            <span className="text-xs text-[#70766F] block mb-1">{copy.detail.germination}</span>
            <span className="font-mono tabular-nums text-sm font-medium text-[#1B1E1B]">
              {plant.plantingSeasons.germinationDays}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#70766F] block mb-1">{copy.detail.daysToHarvest}</span>
            <span className="font-mono tabular-nums text-sm font-medium text-[#1B1E1B]">
              {plant.plantingSeasons.daysToHarvest}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#70766F] block mb-1">{copy.detail.fieldSpacing}</span>
            <span className="font-mono tabular-nums text-sm text-[#1B1E1B]">
              {plant.plantingSeasons.spacing}
            </span>
          </div>
        </div>
      </section>

      {/* 100g Crop Nutritional Information */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-mono tracking-widest uppercase text-[#70766F]">
            {copy.detail.nutritionKicker}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
            {copy.detail.nutritionHeadingPrefix} ({plant.nutrition.portionLabel})
          </h2>
        </div>

        <div className="bg-white border border-[#E5E0D5] rounded-xl p-6 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pb-6 border-b border-[#E5E0D5]">
            <div>
              <span className="text-xs text-[#70766F] block">{copy.detail.energy}</span>
              <span className="font-mono text-2xl font-medium tabular-nums text-[#1B1E1B]">
                {plant.nutrition.caloriesKcal}
              </span>
              <span className="text-xs text-[#70766F] ml-1">{copy.common.kcal}</span>
            </div>
            <div>
              <span className="text-xs text-[#70766F] block">{copy.detail.water}</span>
              <span className="font-mono text-2xl font-medium tabular-nums text-[#1B1E1B]">
                {plant.nutrition.waterG}
              </span>
              <span className="text-xs text-[#70766F] ml-1">{copy.common.grams}</span>
            </div>
            <div>
              <span className="text-xs text-[#70766F] block">{copy.detail.protein}</span>
              <span className="font-mono text-2xl font-medium tabular-nums text-[#1B1E1B]">
                {plant.nutrition.proteinG}
              </span>
              <span className="text-xs text-[#70766F] ml-1">{copy.common.grams}</span>
            </div>
            <div>
              <span className="text-xs text-[#70766F] block">{copy.detail.carbs}</span>
              <span className="font-mono text-2xl font-medium tabular-nums text-[#1B1E1B]">
                {plant.nutrition.carbsG}
              </span>
              <span className="text-xs text-[#70766F] ml-1">{copy.common.grams}</span>
            </div>
            <div>
              <span className="text-xs text-[#70766F] block">{copy.detail.fiber}</span>
              <span className="font-mono text-2xl font-medium tabular-nums text-[#1B1E1B]">
                {plant.nutrition.fiberG}
              </span>
              <span className="text-xs text-[#70766F] ml-1">{copy.common.grams}</span>
            </div>
            <div>
              <span className="text-xs text-[#70766F] block">{copy.detail.fat}</span>
              <span className="font-mono text-2xl font-medium tabular-nums text-[#1B1E1B]">
                {plant.nutrition.fatG}
              </span>
              <span className="text-xs text-[#70766F] ml-1">{copy.common.grams}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <h3 className="text-sm font-semibold text-[#1B1E1B] mb-3">
                {copy.detail.vitaminsTableTitle}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E0D5] text-left text-xs text-[#70766F]">
                      <th className="py-2 font-medium">{copy.detail.nutrientCol}</th>
                      <th className="py-2 font-medium text-right">{copy.detail.amountCol}</th>
                      <th className="py-2 font-medium text-right">{copy.detail.dvCol}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2EFE7]">
                    {plant.nutrition.keyNutrients.map((item) => (
                      <tr key={item.name}>
                        <td className="py-2.5 text-[#1B1E1B] font-medium">{item.name}</td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-[#1B1E1B]">
                          {item.amount}
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-[#4D534D]">
                          {item.dailyValue ?? '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#F9F7F2] border border-[#E5E0D5] rounded-lg p-5 space-y-2">
              <h4 className="font-serif text-base font-semibold text-[#1B1E1B]">
                {copy.detail.nutritionalSummary}
              </h4>
              <p className="text-sm text-[#4D534D] leading-relaxed">
                {plant.nutrition.culinaryAndHealthNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Edible Seed Conditional Section */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-mono tracking-widest uppercase text-[#9A4A12]">
            {copy.detail.seedKicker}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
            {plant.seedEdible ? copy.detail.seedEdibleHeading : copy.detail.seedNonEdibleHeading}
          </h2>
        </div>

        {plant.seedEdible && plant.seedNutrition ? (
          <div className="bg-white border border-[#E5E0D5] rounded-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-4 bg-[#F2EFE7] min-h-[240px]">
                <ResilientImage
                  src={plant.id === 'pumpkin' ? MEDIA_ASSETS.pumpkin : MEDIA_ASSETS.seeds}
                  alt={plant.seedNutrition.seedCommonName}
                  fallbackTitle={plant.seedNutrition.seedCommonName}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#9A4A12] font-medium">
                    {copy.detail.seedBannerNote}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1B1E1B]">
                    {plant.seedNutrition.seedCommonName}
                  </h3>
                  <p className="text-sm text-[#4D534D] leading-relaxed">
                    {plant.seedNutrition.preparationNote}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 py-4 border-y border-[#E5E0D5]">
                  <div>
                    <span className="text-xs text-[#70766F] block">{copy.detail.seedEnergy}</span>
                    <span className="font-mono text-xl font-medium tabular-nums text-[#1B1E1B]">
                      {plant.seedNutrition.caloriesKcal}
                    </span>
                    <span className="text-xs text-[#70766F] ml-1">{copy.common.kcal}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#70766F] block">{copy.detail.protein}</span>
                    <span className="font-mono text-xl font-medium tabular-nums text-[#1B1E1B]">
                      {plant.seedNutrition.proteinG}
                    </span>
                    <span className="text-xs text-[#70766F] ml-1">{copy.common.grams}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#70766F] block">{copy.detail.healthyFats}</span>
                    <span className="font-mono text-xl font-medium tabular-nums text-[#1B1E1B]">
                      {plant.seedNutrition.fatG}
                    </span>
                    <span className="text-xs text-[#70766F] ml-1">{copy.common.grams}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#70766F] block">{copy.detail.carbs}</span>
                    <span className="font-mono text-xl font-medium tabular-nums text-[#1B1E1B]">
                      {plant.seedNutrition.carbsG}
                    </span>
                    <span className="text-xs text-[#70766F] ml-1">{copy.common.grams}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#70766F] block">{copy.detail.fiber}</span>
                    <span className="font-mono text-xl font-medium tabular-nums text-[#1B1E1B]">
                      {plant.seedNutrition.fiberG}
                    </span>
                    <span className="text-xs text-[#70766F] ml-1">{copy.common.grams}</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#E5E0D5] text-left text-xs text-[#70766F]">
                        <th className="py-2 font-medium">{copy.detail.seedMicronutrientCol}</th>
                        <th className="py-2 font-medium text-right">{copy.detail.seedAmountCol}</th>
                        <th className="py-2 font-medium text-right">{copy.detail.dvCol}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2EFE7]">
                      {plant.seedNutrition.keyNutrients.map((item) => (
                        <tr key={item.name}>
                          <td className="py-2 font-medium text-[#1B1E1B]">{item.name}</td>
                          <td className="py-2 text-right font-mono tabular-nums text-[#1B1E1B]">
                            {item.amount}
                          </td>
                          <td className="py-2 text-right font-mono tabular-nums text-[#9A4A12] font-medium">
                            {item.dailyValue ?? '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-[#E5E0D5] rounded-xl p-6">
            <p className="text-sm text-[#4D534D] leading-relaxed">{plant.seedStatusNote}</p>
          </div>
        )}
      </section>

      {/* Recommended Fertilizers */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#70766F]">
              {copy.detail.fertilityKicker}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
              {copy.detail.fertilityHeadingPrefix} {plant.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              onNavigate({ view: 'fertilizers', initialFilter: 'all', highlightPlantId: plant.id })
            }
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1B4332] hover:underline whitespace-nowrap cursor-pointer"
          >
            {copy.detail.compareFertilizers}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E5E0D5] rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#F2EFE7] pb-3">
              <h3 className="font-serif text-xl font-semibold text-[#1B1E1B]">
                {copy.detail.organicAmendments}
              </h3>
              <span className="text-xs font-mono text-[#1B4332]">{copy.detail.soilBuilding}</span>
            </div>

            {organicRecs.length === 0 ? (
              <p className="text-sm text-[#70766F]">{copy.detail.organicFallback}</p>
            ) : (
              <div className="divide-y divide-[#F2EFE7]">
                {organicRecs.map(({ rec, fert }) =>
                  fert ? (
                    <div key={fert.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({
                              view: 'fertilizers',
                              initialFilter: 'organic',
                              highlightPlantId: plant.id,
                            })
                          }
                          className="text-sm font-semibold text-[#1B4332] hover:underline text-left cursor-pointer"
                        >
                          {getFertName(fert.id, fert.name)}
                        </button>
                        <span className="text-xs font-mono tabular-nums text-[#70766F] shrink-0">
                          {getFertNpk(fert.id, fert.npkRatio)}
                        </span>
                      </div>
                      <p className="text-xs text-[#70766F]">
                        {rec.stage} · <span className="font-mono">{rec.dosage}</span>
                      </p>
                      <p className="text-sm text-[#4D534D]">{rec.reason}</p>
                    </div>
                  ) : null
                )}
              </div>
            )}
          </div>

          <div className="bg-white border border-[#E5E0D5] rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#F2EFE7] pb-3">
              <h3 className="font-serif text-xl font-semibold text-[#1B1E1B]">
                {copy.detail.inorganicFertilizers}
              </h3>
              <span className="text-xs font-mono text-[#9A4A12]">{copy.detail.precisionNpk}</span>
            </div>

            {inorganicRecs.length === 0 ? (
              <p className="text-sm text-[#70766F]">{copy.detail.inorganicFallback}</p>
            ) : (
              <div className="divide-y divide-[#F2EFE7]">
                {inorganicRecs.map(({ rec, fert }) =>
                  fert ? (
                    <div key={fert.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({
                              view: 'fertilizers',
                              initialFilter: 'inorganic',
                              highlightPlantId: plant.id,
                            })
                          }
                          className="text-sm font-semibold text-[#1B4332] hover:underline text-left cursor-pointer"
                        >
                          {getFertName(fert.id, fert.name)}
                        </button>
                        <span className="text-xs font-mono tabular-nums text-[#70766F] shrink-0">
                          {getFertNpk(fert.id, fert.npkRatio)}
                        </span>
                      </div>
                      <p className="text-xs text-[#70766F]">
                        {rec.stage} · <span className="font-mono">{rec.dosage}</span>
                      </p>
                      <p className="text-sm text-[#4D534D]">{rec.reason}</p>
                    </div>
                  ) : null
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Crop Protection Cross-Link */}
      <section className="bg-white border border-[#E5E0D5] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-mono tracking-widest uppercase text-[#9A4A12]">
            {copy.detail.pestKicker}
          </p>
          <h2 className="font-serif text-xl font-semibold text-[#1B1E1B]">
            {copy.detail.pestHeadingPrefix} {plant.name}
          </h2>
          <p className="text-sm text-[#4D534D]">
            {copy.detail.pestDescPrefix} {plant.name}.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onNavigate({ view: 'pest-control', initialFilter: 'all', highlightPlantId: plant.id });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copy.detail.viewPestGuide}
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </article>
  );
}
