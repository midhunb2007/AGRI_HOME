import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { FERTILIZERS } from '../data/fertilizers';
import { PLANTS } from '../data/plants';
import { MEDIA_ASSETS } from '../data/media';
import { FertilizerEntry } from '../types/botany';
import { ActivePage } from './TopBar';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../i18n/LanguageContext';
import { CATEGORY_META_ML, getUiCopy } from '../i18n/uiTranslations';
import { FERTILIZERS_ML } from '../i18n/fertilizersMl';
import { localizePlantEntry } from '../i18n/plantLocalization';

interface FertilizersViewProps {
  initialFilter?: 'all' | 'organic' | 'inorganic';
  highlightPlantId?: string;
  onNavigate: (page: ActivePage) => void;
}

export function FertilizersView({
  initialFilter = 'all',
  highlightPlantId,
  onNavigate,
}: FertilizersViewProps) {
  const { language } = useLanguage();
  const copy = getUiCopy(language);

  const [typeFilter, setTypeFilter] = useState<'all' | 'organic' | 'inorganic'>(initialFilter);
  const [plantQuery, setPlantQuery] = useState(() => {
    if (!highlightPlantId) return '';
    const found = PLANTS.find((p) => p.id === highlightPlantId);
    if (!found) return '';
    return localizePlantEntry(found, language).name;
  });

  const localizeFertilizer = (fert: FertilizerEntry) => {
    if (language === 'en') return fert;
    const ml = FERTILIZERS_ML[fert.id];
    if (!ml) return fert;
    return {
      ...fert,
      name: ml.name,
      npkRatio: ml.npkRatio,
      sourceOrComposition: ml.sourceOrComposition,
      releaseSpeed: ml.releaseSpeed,
      applicationTiming: ml.applicationTiming,
      dosageGuide: ml.dosageGuide,
      soilImpact: ml.soilImpact,
      description: ml.description,
      cautions: ml.cautions,
      recommendedPlants: fert.recommendedPlants.map((rp) => ({
        ...rp,
        applicationNote: ml.recommendedPlantNotes[rp.plantId] ?? rp.applicationNote,
      })),
    };
  };

  const matchesQuery = (fert: FertilizerEntry, q: string) => {
    if (!q) return true;
    const locFert = localizeFertilizer(fert);
    const matchesFert =
      fert.name.toLowerCase().includes(q) ||
      locFert.name.toLowerCase().includes(q) ||
      fert.description.toLowerCase().includes(q) ||
      locFert.description.toLowerCase().includes(q);
    const matchesPlant = fert.recommendedPlants.some((rp) => {
      const plant = PLANTS.find((p) => p.id === rp.plantId);
      if (!plant) return false;
      const locPlant = localizePlantEntry(plant, language);
      return (
        plant.name.toLowerCase().includes(q) || locPlant.name.toLowerCase().includes(q)
      );
    });
    return matchesFert || matchesPlant;
  };

  const organicList = useMemo(() => {
    const q = plantQuery.trim().toLowerCase();
    return FERTILIZERS.filter((f) => f.type === 'organic' && matchesQuery(f, q)).map(
      localizeFertilizer
    );
  }, [plantQuery, language]);

  const inorganicList = useMemo(() => {
    const q = plantQuery.trim().toLowerCase();
    return FERTILIZERS.filter((f) => f.type === 'inorganic' && matchesQuery(f, q)).map(
      localizeFertilizer
    );
  }, [plantQuery, language]);

  const quickCrops =
    language === 'ml'
      ? ['മത്തങ്ങ', 'തക്കാളി', 'മാമ്പഴം', 'സൂര്യകാന്തി', 'മഞ്ഞൾ']
      : ['Pumpkin', 'Tomato', 'Mango', 'Sunflower', 'Turmeric'];

  const renderFertilizerCard = (fert: FertilizerEntry) => {
    const q = plantQuery.trim().toLowerCase();

    return (
      <div
        key={fert.id}
        className="bg-white border border-[#E5E0D5] rounded-xl p-6 space-y-5 flex flex-col justify-between"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F2EFE7] pb-4">
            <div>
              <div className="text-xs font-mono text-[#70766F]">
                {fert.type === 'organic'
                  ? copy.fertilizers.organicLabel
                  : copy.fertilizers.inorganicLabel}{' '}
                · {fert.releaseSpeed}
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#1B1E1B] mt-1">
                {fert.name}
              </h3>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#70766F] block">{copy.fertilizers.npkAnalysis}</span>
              <span className="font-mono text-sm font-medium tabular-nums text-[#1B4332]">
                {fert.npkRatio}
              </span>
            </div>
          </div>

          <p className="text-sm text-[#4D534D] leading-relaxed">{fert.description}</p>

          <dl className="divide-y divide-[#F2EFE7] text-xs sm:text-sm">
            <div className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#70766F] shrink-0">{copy.fertilizers.composition}</dt>
              <dd className="text-[#1B1E1B] sm:text-right">{fert.sourceOrComposition}</dd>
            </div>
            <div className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#70766F] shrink-0">{copy.fertilizers.applicationTiming}</dt>
              <dd className="text-[#1B1E1B] sm:text-right">{fert.applicationTiming}</dd>
            </div>
            <div className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#70766F] shrink-0">{copy.fertilizers.standardDosage}</dt>
              <dd className="font-mono tabular-nums text-[#1B1E1B] sm:text-right">
                {fert.dosageGuide}
              </dd>
            </div>
            <div className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#70766F] shrink-0">{copy.fertilizers.soilCaution}</dt>
              <dd className="text-[#4D534D] sm:text-right">{fert.cautions}</dd>
            </div>
          </dl>
        </div>

        {/* Plants That Need This Fertilizer */}
        <div className="pt-4 border-t border-[#E5E0D5] space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#1B4332] font-medium">
              {copy.fertilizers.plantsNeedingPrefix} ({fert.recommendedPlants.length})
            </h4>
          </div>
          <div className="divide-y divide-[#F2EFE7]">
            {fert.recommendedPlants.map((rp) => {
              const rawPlant = PLANTS.find((p) => p.id === rp.plantId);
              if (!rawPlant) return null;
              const plant = localizePlantEntry(rawPlant, language);
              const catLabel =
                language === 'ml'
                  ? CATEGORY_META_ML[plant.category].shortLabel
                  : plant.category;
              const isHighlighted =
                q.length > 0 &&
                (rawPlant.name.toLowerCase().includes(q) ||
                  plant.name.toLowerCase().includes(q));
              return (
                <div
                  key={plant.id}
                  className={`py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    isHighlighted ? 'bg-[#F9F7F2] px-2.5 -mx-2.5 rounded-md' : ''
                  }`}
                >
                  <div className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate({ view: 'plant', plantId: plant.id });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-sm font-semibold text-[#1B4332] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      {plant.name}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="ml-2 text-xs text-[#70766F] capitalize">{catLabel}</span>
                    <p className="text-xs text-[#4D534D]">{rp.applicationNote}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-20 space-y-12">
      {/* Header Split */}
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
              <p className="text-xs font-mono tracking-widest uppercase text-[#70766F]">
                {copy.fertilizers.kicker}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B1E1B]">
                {copy.fertilizers.title}
              </h1>
              <p className="text-sm sm:text-base text-[#4D534D] leading-relaxed">
                {copy.fertilizers.subtitle}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 p-1 bg-[#F2EFE7] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setTypeFilter('all')}
                    className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      typeFilter === 'all'
                        ? 'bg-white text-[#1B1E1B] shadow-xs'
                        : 'text-[#4D534D] hover:text-[#1B1E1B]'
                    }`}
                  >
                    {copy.fertilizers.bothTypes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTypeFilter('organic')}
                    className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      typeFilter === 'organic'
                        ? 'bg-[#1B4332] text-white shadow-xs'
                        : 'text-[#4D534D] hover:text-[#1B1E1B]'
                    }`}
                  >
                    {copy.fertilizers.organicOnly}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTypeFilter('inorganic')}
                    className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      typeFilter === 'inorganic'
                        ? 'bg-[#9A4A12] text-white shadow-xs'
                        : 'text-[#4D534D] hover:text-[#1B1E1B]'
                    }`}
                  >
                    {copy.fertilizers.inorganicOnly}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="fertilizer-plant-search" className="sr-only">
                  {copy.fertilizers.searchLabel}
                </label>
                <div className="flex items-center bg-[#F9F7F2] border border-[#E5E0D5] rounded-lg px-3.5 py-2.5 focus-within:bg-white focus-within:border-[#1B4332] focus-within:ring-2 focus-within:ring-[#1B4332]/15">
                  <Search className="w-4 h-4 text-[#70766F] shrink-0 mr-2.5" />
                  <input
                    id="fertilizer-plant-search"
                    type="text"
                    value={plantQuery}
                    onChange={(e) => setPlantQuery(e.target.value)}
                    placeholder={copy.fertilizers.searchPlaceholder}
                    className="w-full bg-transparent text-sm text-[#1B1E1B] placeholder:text-[#70766F] focus:outline-none"
                  />
                  {plantQuery && (
                    <button
                      type="button"
                      onClick={() => setPlantQuery('')}
                      className="text-xs text-[#70766F] hover:text-[#1B1E1B] px-2 cursor-pointer"
                    >
                      {copy.common.clear}
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[#70766F]">
                  <span>{copy.fertilizers.filterByCrop}</span>
                  {quickCrops.map((crop) => (
                    <button
                      key={crop}
                      type="button"
                      onClick={() => setPlantQuery(crop)}
                      className="text-[#1B4332] hover:underline font-medium cursor-pointer"
                    >
                      {crop}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[240px] bg-[#F2EFE7]">
            <ResilientImage
              src={MEDIA_ASSETS.fertilizersHero}
              alt={copy.fertilizers.title}
              fallbackTitle={copy.fertilizers.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Organic Fertilizers Section */}
      {(typeFilter === 'all' || typeFilter === 'organic') && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white border border-[#E5E0D5] rounded-xl overflow-hidden">
            <div className="lg:col-span-4 h-48 lg:h-full bg-[#F2EFE7]">
              <ResilientImage
                src={MEDIA_ASSETS.organicFertilizer}
                alt={copy.fertilizers.organicSectionTitle}
                fallbackTitle={copy.fertilizers.organicSectionTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-8 p-6 space-y-2">
              <p className="text-xs font-mono tracking-widest uppercase text-[#1B4332]">
                {copy.fertilizers.organicSectionKicker}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B]">
                {copy.fertilizers.organicSectionTitle}
              </h2>
              <p className="text-sm text-[#4D534D] leading-relaxed max-w-2xl">
                {copy.fertilizers.organicSectionDesc}
              </p>
            </div>
          </div>

          {organicList.length === 0 ? (
            <div className="bg-white border border-[#E5E0D5] rounded-xl p-6 text-sm text-[#4D534D]">
              {copy.fertilizers.noOrganicMatch} "{plantQuery}".
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {organicList.map(renderFertilizerCard)}
            </div>
          )}
        </section>
      )}

      {/* Inorganic Fertilizers Section */}
      {(typeFilter === 'all' || typeFilter === 'inorganic') && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white border border-[#E5E0D5] rounded-xl overflow-hidden">
            <div className="lg:col-span-4 h-48 lg:h-full bg-[#F2EFE7]">
              <ResilientImage
                src={MEDIA_ASSETS.inorganicFertilizer}
                alt={copy.fertilizers.inorganicSectionTitle}
                fallbackTitle={copy.fertilizers.inorganicSectionTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-8 p-6 space-y-2">
              <p className="text-xs font-mono tracking-widest uppercase text-[#9A4A12]">
                {copy.fertilizers.inorganicSectionKicker}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B]">
                {copy.fertilizers.inorganicSectionTitle}
              </h2>
              <p className="text-sm text-[#4D534D] leading-relaxed max-w-2xl">
                {copy.fertilizers.inorganicSectionDesc}
              </p>
            </div>
          </div>

          {inorganicList.length === 0 ? (
            <div className="bg-white border border-[#E5E0D5] rounded-xl p-6 text-sm text-[#4D534D]">
              {copy.fertilizers.noInorganicMatch} "{plantQuery}".
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {inorganicList.map(renderFertilizerCard)}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
