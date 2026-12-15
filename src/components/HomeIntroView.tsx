import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { CATEGORIES, PLANTS } from '../data/plants';
import { MEDIA_ASSETS } from '../data/media';
import { PlantCategory } from '../types/botany';
import { ActivePage } from './TopBar';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../i18n/LanguageContext';
import { getUiCopy } from '../i18n/uiTranslations';
import { localizeCategoryMeta, localizePlantEntry } from '../i18n/plantLocalization';

interface HomeIntroViewProps {
  onNavigate: (page: ActivePage) => void;
}

export function HomeIntroView({ onNavigate }: HomeIntroViewProps) {
  const [quickQuery, setQuickQuery] = useState('');
  const { language } = useLanguage();
  const copy = getUiCopy(language);

  const localizedCategories = useMemo(
    () => CATEGORIES.map((c) => localizeCategoryMeta(c, language)),
    [language]
  );

  const quickMatches = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    return PLANTS.filter((p) => {
      const loc = localizePlantEntry(p, language);
      return (
        p.name.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        p.scientificName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    })
      .slice(0, 8)
      .map((p) => localizePlantEntry(p, language));
  }, [quickQuery, language]);

  const foundations = [
    {
      ...copy.home.foundations[0],
      image: MEDIA_ASSETS.soil,
      onClick: () => onNavigate({ view: 'category', category: 'vegetables' }),
    },
    {
      ...copy.home.foundations[1],
      image: MEDIA_ASSETS.climate,
      onClick: () => onNavigate({ view: 'category', category: 'fruits' }),
    },
    {
      ...copy.home.foundations[2],
      image: MEDIA_ASSETS.seeds,
      onClick: () => onNavigate({ view: 'plant', plantId: 'pumpkin' }),
    },
    {
      ...copy.home.foundations[3],
      image: MEDIA_ASSETS.fertilizersHero,
      onClick: () => onNavigate({ view: 'fertilizers', initialFilter: 'all' }),
    },
  ];

  const handleCategoryClick = (cat: PlantCategory) => {
    onNavigate({ view: 'category', category: cat });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoryLabelFor = (cat: PlantCategory) =>
    localizedCategories.find((c) => c.id === cat)?.shortLabel ?? cat;

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Split */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-5">
              <p className="text-xs font-mono tracking-widest uppercase text-[#70766F]">
                {copy.home.kicker}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#1B1E1B] leading-[1.1]">
                {copy.home.heroTitle}
              </h1>
              <p className="text-base text-[#4D534D] leading-relaxed max-w-xl">
                {copy.home.heroDesc.replace('{count}', PLANTS.length.toLocaleString())}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {/* Quick search across all crops */}
              <div className="relative max-w-lg">
                <label htmlFor="intro-quick-search" className="sr-only">
                  {copy.home.searchLabel}
                </label>
                <div className="flex items-center bg-white border border-[#E5E0D5] rounded-lg px-3.5 py-2.5 focus-within:border-[#1B4332] focus-within:ring-2 focus-within:ring-[#1B4332]/15">
                  <Search className="w-4 h-4 text-[#70766F] shrink-0 mr-2.5" />
                  <input
                    id="intro-quick-search"
                    type="text"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder={copy.home.searchPlaceholder}
                    className="w-full bg-transparent text-sm text-[#1B1E1B] placeholder:text-[#70766F] focus:outline-none"
                  />
                  {quickQuery && (
                    <button
                      type="button"
                      onClick={() => setQuickQuery('')}
                      className="text-xs text-[#70766F] hover:text-[#1B1E1B] px-2 cursor-pointer"
                    >
                      {copy.common.clear}
                    </button>
                  )}
                </div>

                {quickMatches.length > 0 && (
                  <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#E5E0D5] rounded-lg shadow-lg z-30 divide-y divide-[#F2EFE7]">
                    {quickMatches.map((plant) => (
                      <button
                        key={plant.id}
                        type="button"
                        onClick={() => onNavigate({ view: 'plant', plantId: plant.id })}
                        className="w-full px-4 py-2.5 text-left flex items-center justify-between hover:bg-[#F9F7F2] transition-colors cursor-pointer"
                      >
                        <div>
                          <span className="text-sm font-medium text-[#1B1E1B]">{plant.name}</span>
                          <span className="ml-2 text-xs italic text-[#70766F]">
                            {plant.scientificName}
                          </span>
                        </div>
                        <span className="text-xs text-[#1B4332] font-medium">
                          {categoryLabelFor(plant.category)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleCategoryClick('vegetables')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  {copy.home.browseVegetables}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'pest-control', initialFilter: 'all' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#E5E0D5] hover:border-[#1B4332] text-[#1B1E1B] text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  {copy.home.pestControlBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'fertilizers', initialFilter: 'all' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#E5E0D5] hover:border-[#1B4332] text-[#1B1E1B] text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  {copy.home.fertilizerGuideBtn}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col bg-white border border-[#E5E0D5] rounded-xl overflow-hidden">
              <div className="flex-1 min-h-[280px] sm:min-h-[360px] overflow-hidden bg-[#F2EFE7]">
                <ResilientImage
                  src={MEDIA_ASSETS.hero}
                  alt={copy.home.heroFigCaption}
                  fallbackTitle={copy.brandTitle}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs font-serif italic text-[#70766F] border-t border-[#E5E0D5]">
                {copy.home.heroFigCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Four Botanical Domains */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="border-t border-[#E5E0D5] pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-[#70766F]">
                {copy.home.kingdomsKicker}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
                {copy.home.kingdomsTitle}
              </h2>
            </div>
            <p className="text-sm text-[#4D534D] max-w-md">{copy.home.kingdomsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {localizedCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryClick(category.id)}
                className="group text-left bg-white border border-[#E5E0D5] hover:border-[#1B4332] rounded-xl overflow-hidden transition-colors duration-150 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2EFE7]">
                  <ResilientImage
                    src={category.image}
                    alt={category.label}
                    fallbackTitle={category.label}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs text-[#70766F] font-mono">
                      {category.specimenCountLabel}
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1B1E1B] group-hover:text-[#1B4332] transition-colors">
                      {category.label}
                    </h3>
                    <p className="text-sm text-[#4D534D] leading-relaxed">{category.description}</p>
                  </div>
                  <div className="pt-2 border-t border-[#F2EFE7] flex items-center justify-between text-sm font-medium text-[#1B4332]">
                    <span>
                      {copy.home.exploreCategoryPrefix} {category.shortLabel.toLowerCase()}
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Agricultural Foundations Visual Atlas */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="border-t border-[#E5E0D5] pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-[#70766F]">
                {copy.home.pillarsKicker}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B] mt-1">
                {copy.home.pillarsTitle}
              </h2>
            </div>
            <p className="text-sm text-[#4D534D] max-w-md">{copy.home.pillarsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {foundations.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={item.onClick}
                className="group text-left bg-white border border-[#E5E0D5] hover:border-[#1B4332] rounded-xl overflow-hidden transition-colors duration-150 flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2EFE7]">
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#1B1E1B] group-hover:text-[#1B4332]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#4D534D] mt-1 leading-relaxed">{item.subtitle}</p>
                  </div>
                  <span className="text-xs font-medium text-[#1B4332] inline-flex items-center gap-1">
                    {item.actionLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Crop Protection & Pest Control Spotlight */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="border-t border-[#E5E0D5] pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E5E0D5] rounded-xl overflow-hidden">
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-mono tracking-widest uppercase text-[#9A4A12]">
                  {copy.home.pestKicker}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B1E1B]">
                  {copy.home.pestTitle}
                </h2>
                <p className="text-sm text-[#4D534D] leading-relaxed">{copy.home.pestDesc}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ view: 'pest-control', initialFilter: 'all' });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copy.home.openPestBtn}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ view: 'pest-control', initialFilter: 'fruit-attack' });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F9F7F2] border border-[#E5E0D5] hover:border-[#9A4A12] text-[#1B1E1B] text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copy.home.fruitAttacksBtn}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-px bg-[#E5E0D5]">
              <div className="aspect-[4/3] bg-[#F2EFE7] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.diseasePowderyMildew}
                  alt={copy.home.pestTitle}
                  fallbackTitle={copy.nav.pestControl}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] bg-[#F2EFE7] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.pestBeetleDamage}
                  alt={copy.home.pestTitle}
                  fallbackTitle={copy.nav.pestControl}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] bg-[#F2EFE7] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.fruitRotAnthracnose}
                  alt={copy.home.pestTitle}
                  fallbackTitle={copy.nav.pestControl}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] bg-[#F2EFE7] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.fruitBorerWeevil}
                  alt={copy.home.pestTitle}
                  fallbackTitle={copy.nav.pestControl}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
