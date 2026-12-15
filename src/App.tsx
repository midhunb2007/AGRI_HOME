/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TopBar, ActivePage } from './components/TopBar';
import { HomeIntroView } from './components/HomeIntroView';
import { CategoryDirectoryView } from './components/CategoryDirectoryView';
import { PlantDetailView } from './components/PlantDetailView';
import { FertilizersView } from './components/FertilizersView';
import { PestControlView } from './components/PestControlView';
import { useLanguage } from './i18n/LanguageContext';
import { getUiCopy } from './i18n/uiTranslations';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>({ view: 'home' });
  const { language } = useLanguage();
  const copy = getUiCopy(language);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F2] text-[#1B1E1B]">
      <TopBar activePage={activePage} onNavigate={setActivePage} />

      <main className="flex-1">
        {activePage.view === 'home' && <HomeIntroView onNavigate={setActivePage} />}

        {activePage.view === 'category' && (
          <CategoryDirectoryView
            key={activePage.category}
            category={activePage.category}
            onNavigate={setActivePage}
          />
        )}

        {activePage.view === 'plant' && (
          <PlantDetailView
            key={activePage.plantId}
            plantId={activePage.plantId}
            onNavigate={setActivePage}
          />
        )}

        {activePage.view === 'fertilizers' && (
          <FertilizersView
            key={`${activePage.initialFilter ?? 'all'}-${activePage.highlightPlantId ?? ''}`}
            initialFilter={activePage.initialFilter}
            highlightPlantId={activePage.highlightPlantId}
            onNavigate={setActivePage}
          />
        )}

        {activePage.view === 'pest-control' && (
          <PestControlView
            key={`${activePage.initialFilter ?? 'all'}-${activePage.highlightPlantId ?? ''}`}
            initialFilter={activePage.initialFilter}
            highlightPlantId={activePage.highlightPlantId}
            onNavigate={setActivePage}
          />
        )}
      </main>

      <footer className="border-t border-[#E5E0D5] bg-[#F9F7F2] py-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#70766F]">
          <div className="font-serif text-sm font-medium text-[#1B1E1B]">
            {copy.brandFull}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setActivePage({ view: 'category', category: 'medicinal' })}
              className="hover:text-[#1B1E1B] cursor-pointer"
            >
              {copy.nav.medicinal}
            </button>
            <button
              type="button"
              onClick={() => setActivePage({ view: 'category', category: 'fruits' })}
              className="hover:text-[#1B1E1B] cursor-pointer"
            >
              {copy.nav.fruits}
            </button>
            <button
              type="button"
              onClick={() => setActivePage({ view: 'category', category: 'flowers' })}
              className="hover:text-[#1B1E1B] cursor-pointer"
            >
              {copy.nav.flowers}
            </button>
            <button
              type="button"
              onClick={() => setActivePage({ view: 'category', category: 'vegetables' })}
              className="hover:text-[#1B1E1B] cursor-pointer"
            >
              {copy.nav.vegetables}
            </button>
            <button
              type="button"
              onClick={() => setActivePage({ view: 'pest-control', initialFilter: 'all' })}
              className="hover:text-[#1B1E1B] cursor-pointer"
            >
              {copy.nav.pestControl}
            </button>
            <button
              type="button"
              onClick={() => setActivePage({ view: 'fertilizers', initialFilter: 'all' })}
              className="hover:text-[#1B1E1B] cursor-pointer"
            >
              {copy.nav.fertilizers}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

