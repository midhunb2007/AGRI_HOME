import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { CATEGORIES, PLANTS } from '../data/plants';
import { PlantCategory } from '../types/botany';
import { ActivePage } from './TopBar';
import { ResilientImage } from './ResilientImage';
import { PlantSpecimenImage } from './PlantSpecimenImage';
import { useLanguage } from '../i18n/LanguageContext';
import { getUiCopy } from '../i18n/uiTranslations';
import { localizeCategoryMeta, localizePlantEntry } from '../i18n/plantLocalization';

interface CategoryDirectoryViewProps {
  category: PlantCategory;
  onNavigate: (page: ActivePage) => void;
}

const PAGE_SIZE = 24;

export function CategoryDirectoryView({ category, onNavigate }: CategoryDirectoryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [seedOnly, setSeedOnly] = useState(false);
  const [searchScope, setSearchScope] = useState<'category' | 'all'>('category');
  const [selectedMedicineId, setSelectedMedicineId] = useState<string>('turmeric');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const { language } = useLanguage();
  const copy = getUiCopy(language);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [category, searchQuery, seedOnly, searchScope]);

  const rawCategoryMeta = CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0];
  const categoryMeta = useMemo(
    () => localizeCategoryMeta(rawCategoryMeta, language),
    [rawCategoryMeta, language]
  );

  const categoryPlants = useMemo(
    () => PLANTS.filter((p) => p.category === category).map((p) => localizePlantEntry(p, language)),
    [category, language]
  );

  const filteredPlants = useMemo(() => {
    const base = searchScope === 'category' ? PLANTS.filter((p) => p.category === category) : PLANTS;
    const q = searchQuery.trim().toLowerCase();
    return base
      .filter((plant) => {
        if (seedOnly && !plant.seedEdible) return false;
        if (!q) return true;
        const loc = localizePlantEntry(plant, language);
        return (
          plant.name.toLowerCase().includes(q) ||
          loc.name.toLowerCase().includes(q) ||
          plant.scientificName.toLowerCase().includes(q) ||
          plant.family.toLowerCase().includes(q) ||
          plant.summary.toLowerCase().includes(q) ||
          loc.summary.toLowerCase().includes(q)
        );
      })
      .map((plant) => localizePlantEntry(plant, language));
  }, [category, searchQuery, seedOnly, searchScope, language]);

  const quickExamples = useMemo(() => {
    if (language === 'ml') {
      if (category === 'vegetables') return ['മത്തങ്ങ', 'തക്കാളി', 'ചീര', 'വെണ്ടയ്ക്ക', 'കാരറ്റ്'];
      if (category === 'fruits') return ['മാതളനാരങ്ങ', 'തണ്ണിമത്തൻ', 'മാമ്പഴം', 'പപ്പായ'];
      if (category === 'flowers') return ['സൂര്യകാന്തി', 'താമര', 'ചെമ്പരത്തി', 'ലാവെൻഡർ'];
      return ['മഞ്ഞൾ', 'തുളസി', 'കറ്റാർവാഴ', 'ഇഞ്ചി'];
    }
    if (category === 'vegetables') return ['Pumpkin', 'Tomato', 'Spinach', 'Okra', 'Carrot'];
    if (category === 'fruits') return ['Pomegranate', 'Watermelon', 'Mango', 'Papaya'];
    if (category === 'flowers') return ['Sunflower', 'Sacred Lotus', 'Hibiscus', 'Lavender'];
    return ['Turmeric', 'Holy Basil', 'Aloe Vera', 'Ginger'];
  }, [category, language]);

  const activeMedicine = useMemo(() => {
    if (category !== 'medicinal') return null;
    const rawMedicinal = PLANTS.filter((p) => p.category === 'medicinal');
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const matched = rawMedicinal.find((p) => {
        const loc = localizePlantEntry(p, language);
        return (
          p.name.toLowerCase().includes(q) ||
          loc.name.toLowerCase().includes(q) ||
          p.scientificName.toLowerCase().includes(q)
        );
      });
      if (matched) return localizePlantEntry(matched, language);
    }
    const found = rawMedicinal.find((p) => p.id === selectedMedicineId) ?? rawMedicinal[0];
    return localizePlantEntry(found, language);
  }, [category, searchQuery, selectedMedicineId, language]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-20 space-y-10">
      {/* Breadcrumb & Category Banner */}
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
                {categoryMeta.label} {copy.directory.directorySuffix}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B1E1B]">
                {categoryMeta.headline}
              </h1>
              <p className="text-sm sm:text-base text-[#4D534D] leading-relaxed max-w-2xl">
                {categoryMeta.description}
              </p>
            </div>

            {/* Category Search Bar */}
            <div className="space-y-3 pt-2">
              <label
                htmlFor="category-search-input"
                className="block text-xs font-medium text-[#1B1E1B]"
              >
                {copy.directory.searchLabelPrefix} {categoryMeta.label}{' '}
                {copy.directory.searchLabelSuffix}
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center bg-[#F9F7F2] border border-[#E5E0D5] rounded-lg px-3.5 py-2.5 focus-within:bg-white focus-within:border-[#1B4332] focus-within:ring-2 focus-within:ring-[#1B4332]/15">
                  <Search className="w-4 h-4 text-[#70766F] shrink-0 mr-2.5" />
                  <input
                    id="category-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`${copy.directory.searchPlaceholderPrefix} ${categoryMeta.label.toLowerCase()} (${quickExamples[0]}, ${quickExamples[1]})...`}
                    className="w-full bg-transparent text-sm text-[#1B1E1B] placeholder:text-[#70766F] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-xs text-[#70766F] hover:text-[#1B1E1B] px-2 cursor-pointer"
                    >
                      {copy.common.clear}
                    </button>
                  )}
                </div>

                {filteredPlants.length === 1 && (
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'plant', plantId: filteredPlants[0].id })}
                    className="px-4 py-2.5 bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copy.directory.openProfilePrefix} {filteredPlants[0].name}{' '}
                    {copy.directory.openProfileSuffix}
                  </button>
                )}
              </div>

              {/* Quick Suggestions & Filter Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#70766F]">
                  <span>{copy.directory.tryLabel}</span>
                  {quickExamples.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchQuery(term)}
                      className="text-[#1B4332] hover:underline font-medium cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 p-1 bg-[#F2EFE7] rounded-lg">
                    <button
                      type="button"
                      onClick={() => setSearchScope('category')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        searchScope === 'category'
                          ? 'bg-white text-[#1B1E1B] shadow-xs'
                          : 'text-[#4D534D] hover:text-[#1B1E1B]'
                      }`}
                    >
                      {categoryMeta.shortLabel} {copy.directory.onlySuffix}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSearchScope('all')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        searchScope === 'all'
                          ? 'bg-white text-[#1B1E1B] shadow-xs'
                          : 'text-[#4D534D] hover:text-[#1B1E1B]'
                      }`}
                    >
                      {copy.directory.allCategories}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSeedOnly((prev) => !prev)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      seedOnly
                        ? 'bg-[#1B4332] text-white border-[#1B4332]'
                        : 'bg-white text-[#4D534D] border-[#E5E0D5] hover:border-[#1B4332]'
                    }`}
                  >
                    {seedOnly ? copy.directory.edibleSeedsOnly : copy.directory.filterEdibleSeeds}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[240px] bg-[#F2EFE7]">
            <ResilientImage
              src={categoryMeta.image}
              alt={categoryMeta.label}
              fallbackTitle={categoryMeta.label}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Selected Medicine Therapeutic Uses Panel (Medicinal Category) */}
      {category === 'medicinal' && activeMedicine?.medicinalUses && (
        <section
          aria-label="Selected medicinal plant uses"
          className="bg-white border border-[#E5E0D5] rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E0D5] pb-4">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-[#1B4332]">
                {copy.directory.selectedMedKicker}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
                {copy.directory.medUsesPrefix} {activeMedicine.name}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1 p-1 bg-[#F2EFE7] rounded-lg">
                {categoryPlants.slice(0, 5).map((med) => {
                  const isSelected = med.id === activeMedicine.id;
                  return (
                    <button
                      key={med.id}
                      type="button"
                      onClick={() => setSelectedMedicineId(med.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'bg-[#1B4332] text-white shadow-xs'
                          : 'text-[#4D534D] hover:text-[#1B1E1B]'
                      }`}
                    >
                      {med.name}
                    </button>
                  );
                })}
              </div>

              <label htmlFor="all-medicines-select" className="sr-only">
                Select any medicinal plant
              </label>
              <select
                id="all-medicines-select"
                value={activeMedicine.id}
                onChange={(e) => setSelectedMedicineId(e.target.value)}
                className="px-3 py-1.5 text-xs font-medium bg-white border border-[#E5E0D5] rounded-lg text-[#1B1E1B] focus:outline-none focus:border-[#1B4332] cursor-pointer"
              >
                {categoryPlants.map((med) => (
                  <option key={med.id} value={med.id}>
                    {med.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs text-[#70766F]">
                <span className="italic">{activeMedicine.scientificName}</span>
                <span aria-hidden="true"> · </span>
                <span>
                  {copy.directory.partUsedPrefix} {activeMedicine.medicinalUses.primaryPartUsed}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#1B1E1B] mb-2.5">
                  {copy.directory.whatUsedForPrefix} {activeMedicine.name}{' '}
                  {copy.directory.whatUsedForSuffix}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#4D534D]">
                  {activeMedicine.medicinalUses.therapeuticUses.map((use) => (
                    <li key={use} className="flex items-start gap-2.5">
                      <span className="text-[#1B4332] font-mono text-xs mt-1" aria-hidden="true">
                        —
                      </span>
                      <span>{use}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F9F7F2] border border-[#E5E0D5] rounded-lg p-5 space-y-4">
              <div>
                <span className="text-xs font-mono text-[#70766F] block mb-1">
                  {copy.directory.activePhytochemicals}
                </span>
                <p className="text-sm font-medium text-[#1B1E1B]">
                  {activeMedicine.medicinalUses.activeCompounds}
                </p>
              </div>
              <div>
                <span className="text-xs font-mono text-[#70766F] block mb-1">
                  {copy.directory.traditionalPrep}
                </span>
                <p className="text-sm text-[#4D534D] leading-relaxed">
                  {activeMedicine.medicinalUses.traditionalPreparation}
                </p>
              </div>
              <div className="pt-2 border-t border-[#E5E0D5] flex items-center justify-between gap-3">
                <span className="text-xs text-[#70766F]">
                  {activeMedicine.medicinalUses.safetyNote}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ view: 'plant', plantId: activeMedicine.id });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1B4332] hover:bg-[#133124] text-white text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                {copy.directory.fullSheetPrefix} {activeMedicine.name}{' '}
                {copy.directory.fullSheetSuffix}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Results Header */}
      <div className="flex items-center justify-between border-b border-[#E5E0D5] pb-3">
        <h2 className="font-serif text-xl font-semibold text-[#1B1E1B]">
          {searchQuery.trim()
            ? `${copy.directory.searchResultsFor} "${searchQuery.trim()}"`
            : `${categoryMeta.label} ${copy.directory.specimensSuffix}`}
        </h2>
        <span className="text-xs font-mono tabular-nums text-[#70766F]">
          {filteredPlants.length}{' '}
          {filteredPlants.length === 1
            ? copy.directory.specimenSingular
            : copy.directory.specimenPlural}
        </span>
      </div>

      {/* Plant Grid */}
      {filteredPlants.length === 0 ? (
        <div className="bg-white border border-[#E5E0D5] rounded-xl p-10 text-center space-y-3">
          <p className="font-serif text-xl text-[#1B1E1B]">
            {copy.directory.noMatchPrefix} "{searchQuery}"
          </p>
          <p className="text-sm text-[#4D534D]">{copy.directory.noMatchHint}</p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSeedOnly(false);
              }}
              className="px-4 py-2 bg-[#1B4332] text-white text-sm font-medium rounded-lg cursor-pointer"
            >
              {copy.directory.resetSearch}
            </button>
            {searchScope === 'category' && (
              <button
                type="button"
                onClick={() => setSearchScope('all')}
                className="px-4 py-2 bg-white border border-[#E5E0D5] text-sm font-medium rounded-lg cursor-pointer"
              >
                {copy.directory.searchAllPrefix} {PLANTS.length} {copy.directory.searchAllSuffix}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlants.slice(0, visibleCount).map((plant) => (
              <button
                key={plant.id}
                type="button"
                onClick={() => {
                  onNavigate({ view: 'plant', plantId: plant.id });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group text-left bg-white border border-[#E5E0D5] hover:border-[#1B4332] rounded-xl overflow-hidden transition-colors duration-150 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <PlantSpecimenImage
                  plant={plant}
                  className="aspect-[4/3] w-full border-b border-[#F2EFE7] group-hover:scale-[1.02] transition-transform duration-300"
                />

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#70766F]">
                      <span className="italic line-clamp-1">{plant.scientificName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="shrink-0">
                        {plant.seedEdible ? copy.directory.edibleSeedBadge : plant.family}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#1B1E1B] group-hover:text-[#1B4332] transition-colors">
                      {plant.name}
                    </h3>
                    <p className="text-sm text-[#4D534D] leading-relaxed line-clamp-2">
                      {plant.medicinalUses
                        ? `${copy.directory.medicinalUsePrefix} ${plant.medicinalUses.therapeuticUses[0]}`
                        : plant.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F2EFE7] space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[#70766F] block">
                          {plant.medicinalUses
                            ? copy.directory.partUsedLabel
                            : copy.directory.soilPhLabel}
                        </span>
                        <span className="font-mono tabular-nums text-[#1B1E1B] line-clamp-1">
                          {plant.medicinalUses
                            ? plant.medicinalUses.primaryPartUsed.split('(')[0].trim()
                            : plant.soil.phRange.split('(')[0].trim()}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#70766F] block">
                          {copy.directory.energy100gLabel}
                        </span>
                        <span className="font-mono tabular-nums text-[#1B1E1B]">
                          {plant.nutrition.caloriesKcal} {copy.common.kcal}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-xs font-medium text-[#1B4332]">
                      <span>
                        {plant.medicinalUses
                          ? copy.directory.viewMedCardCta
                          : copy.directory.viewCropCardCta}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {visibleCount < filteredPlants.length && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E5E0D5]">
              <span className="text-xs font-mono tabular-nums text-[#70766F]">
                {copy.directory.showingPrefix} {Math.min(visibleCount, filteredPlants.length)}{' '}
                {copy.directory.ofLabel} {filteredPlants.length}{' '}
                {copy.directory.specimensCountLabel}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="px-4 py-2 bg-[#1B4332] hover:bg-[#133124] text-white text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer"
                >
                  {copy.directory.showMorePrefix}{' '}
                  {Math.min(PAGE_SIZE, filteredPlants.length - visibleCount)}{' '}
                  {copy.directory.showMoreSuffix}
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredPlants.length)}
                  className="px-4 py-2 bg-white border border-[#E5E0D5] hover:border-[#1B4332] text-[#1B1E1B] text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer"
                >
                  {copy.directory.showAllPrefix} ({filteredPlants.length})
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
