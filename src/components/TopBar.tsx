import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { PestThreatCategory, PlantCategory } from '../types/botany';
import { useLanguage } from '../i18n/LanguageContext';
import { getUiCopy } from '../i18n/uiTranslations';

export type ActivePage =
  | { view: 'home' }
  | { view: 'category'; category: PlantCategory }
  | { view: 'plant'; plantId: string }
  | { view: 'fertilizers'; initialFilter?: 'all' | 'organic' | 'inorganic'; highlightPlantId?: string }
  | { view: 'pest-control'; initialFilter?: 'all' | PestThreatCategory; highlightPlantId?: string };

interface TopBarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
}

export function TopBar({ activePage, onNavigate }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const copy = getUiCopy(language);

  const navLinks: { label: string; target: ActivePage; matchKey: string }[] = [
    { label: copy.nav.medicinal, target: { view: 'category', category: 'medicinal' }, matchKey: 'medicinal' },
    { label: copy.nav.fruits, target: { view: 'category', category: 'fruits' }, matchKey: 'fruits' },
    { label: copy.nav.flowers, target: { view: 'category', category: 'flowers' }, matchKey: 'flowers' },
    { label: copy.nav.vegetables, target: { view: 'category', category: 'vegetables' }, matchKey: 'vegetables' },
    { label: copy.nav.pestControl, target: { view: 'pest-control', initialFilter: 'all' }, matchKey: 'pest-control' },
  ];

  const isLinkActive = (matchKey: string) => {
    if (activePage.view === 'home' && matchKey === 'home') return true;
    if (activePage.view === 'category' && activePage.category === matchKey) return true;
    if (activePage.view === 'pest-control' && matchKey === 'pest-control') return true;
    return false;
  };

  const handleNav = (page: ActivePage) => {
    setMobileOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-[#E5E0D5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNav({ view: 'home' })}
            className="font-serif text-xl font-semibold tracking-tight text-[#1B1E1B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
          >
            {copy.brandTitle}
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
            {navLinks.map((item) => {
              const active = isLinkActive(item.matchKey);
              return (
                <button
                  key={item.matchKey}
                  type="button"
                  onClick={() => handleNav(item.target)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332] ${
                    active
                      ? 'text-[#1B4332] border-[#1B4332]'
                      : 'text-[#4D534D] border-transparent hover:text-[#1B1E1B] hover:border-[#D6CEBE]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav({ view: 'fertilizers', initialFilter: 'all' })}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                activePage.view === 'fertilizers'
                  ? 'bg-[#133124] text-white ring-2 ring-[#1B4332]/25'
                  : 'bg-[#1B4332] text-white hover:bg-[#133124]'
              }`}
            >
              {copy.nav.fertilizers}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 rounded-lg border border-[#E5E0D5] text-[#1B1E1B] hover:bg-[#F2EFE7] min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Compact mobile navigation drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#E5E0D5] bg-[#F9F7F2] px-4 py-3">
            <div className="flex flex-wrap gap-2">
              {navLinks.map((item) => {
                const active = isLinkActive(item.matchKey);
                return (
                  <button
                    key={item.matchKey}
                    type="button"
                    onClick={() => handleNav(item.target)}
                    className={`px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap min-h-[40px] ${
                      active
                        ? 'bg-[#1B4332] text-white'
                        : 'bg-white border border-[#E5E0D5] text-[#1B1E1B]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Non-sticky Language Utility Bar visible on every page */}
      <div className="bg-[#F2EFE7]/75 border-b border-[#E5E0D5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#4D534D]">
            <Globe className="w-3.5 h-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
            <label htmlFor="global-language-select" className="font-medium text-[#1B1E1B]">
              {copy.languageLabel}
            </label>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-0.5 bg-[#E5E0D5]/70 rounded-lg">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-[#1B1E1B] shadow-xs'
                    : 'text-[#4D534D] hover:text-[#1B1E1B]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ml')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  language === 'ml'
                    ? 'bg-[#1B4332] text-white shadow-xs'
                    : 'text-[#4D534D] hover:text-[#1B1E1B]'
                }`}
              >
                മലയാളം
              </button>
            </div>

            <select
              id="global-language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'en' | 'ml')}
              aria-label="Language"
              className="px-2.5 py-1 text-xs font-medium bg-white border border-[#E5E0D5] rounded-md text-[#1B1E1B] focus:outline-none focus:border-[#1B4332] cursor-pointer"
            >
              <option value="en">English</option>
              <option value="ml">മലയാളം (Malayalam)</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
}
