import { CategoryMeta, PlantEntry } from '../types/botany';
import { AppLanguage } from './LanguageContext';
import { CATEGORY_META_ML } from './uiTranslations';
import { translateNutrientNameMl, translatePlantNameToMl } from './plantNamesMl';

type PartialPlantMl = Partial<
  Pick<
    PlantEntry,
    | 'name'
    | 'summary'
    | 'soil'
    | 'climate'
    | 'plantingSeasons'
    | 'seedStatusNote'
    | 'medicinalUses'
  >
> & {
  portionLabel?: string;
  culinaryAndHealthNote?: string;
  seedCommonName?: string;
  seedPreparationNote?: string;
};

const FEATURED_PLANTS_ML: Record<string, PartialPlantMl> = {
  pumpkin: {
    name: 'മത്തങ്ങ',
    summary:
      'ബീറ്റാ-കരോട്ടിൻ സമ്പുഷ്ടമായ ഓറഞ്ച് മാംസള ഭാഗത്തിനും പ്രോട്ടീനും ധാതുക്കളും നിറഞ്ഞ ഭക്ഷ്യയോഗ്യമായ വിത്തുകൾക്കും (പെപ്പിറ്റാസ്) പേരുകേട്ട വള്ളിച്ചെടി.',
    soil: {
      type: 'ജൈവാംശം നിറഞ്ഞ ആഴമുള്ള മണൽ കലർന്ന പശിമരാശി മണ്ണ്',
      phRange: '6.0 – 6.8 (നേരിയ അമ്ലത മുതൽ നിഷ്പക്ഷം വരെ)',
      drainage: 'വേര് ചീയൽ തടയാൻ ഉയർന്ന തടങ്ങളിൽ മികച്ച നീർവാർച്ച',
      organicMatter: 'ഉയർന്നത് — ഓരോ തടത്തിലും 3–4 കി.ഗ്രാം കമ്പോസ്റ്റോ ചാണകപ്പൊടിയോ ചേർക്കുക',
    },
    climate: {
      temperatureRange: '20°C – 30°C; വിത്ത് മുളയ്ക്കാൻ മണ്ണിലെ ചൂട് ≥ 18°C',
      sunlight: 'പൂർണ്ണ സൂര്യപ്രകാശം (ദിവസവും 6–8 മണിക്കൂർ)',
      humidity: 'മിതമായ ഈർപ്പം (50% – 70%); നല്ല വായുസഞ്ചാരം ചൂർണ്ണപൂപ്പ് തടയും',
      frostSensitivity: 'മഞ്ഞ് താങ്ങില്ല; 2°C-ൽ താഴെ വള്ളികൾ നശിക്കും',
      waterNeeds: 'ആഴ്ചയിൽ 25–50 മി.മീ; ഇലകൾ നനയ്ക്കാതെ ചുവട്ടിൽ മാത്രം നനയ്ക്കുക',
    },
    plantingSeasons: {
      primarySeason: 'വേനൽക്കാലം & മഴക്കാലാരംഭം (ഖരീഫ് / സെയ്ദ്)',
      sowingWindow: 'ഫെബ്രുവരി – മാർച്ച് അല്ലെങ്കിൽ ജൂൺ – ജൂലൈ',
      germinationDays: '7 – 10 ദിവസം',
      daysToHarvest: 'വിത്ത് പാകി 90 – 120 ദിവസം',
      spacing: 'ചെടികൾ തമ്മിൽ 90–120 സെ.മീ; വരികൾ തമ്മിൽ 180–240 സെ.മീ',
    },
    portionLabel: '100 ഗ്രാം പച്ച മത്തങ്ങ',
    culinaryAndHealthNote:
      'കലോറി കുറവും കാഴ്ചശക്തിക്കും രോഗപ്രതിരോധത്തിനും സഹായിക്കുന്ന പ്രൊവിറ്റാമിൻ A കരോട്ടിനോയ്ഡുകൾ ധാരാളവും അടങ്ങിയിരിക്കുന്നു.',
    seedStatusNote:
      'ഭക്ഷ്യയോഗ്യമായ വിത്ത് — മത്തങ്ങ വിത്തുകൾ (പെപ്പിറ്റാസ്) പച്ചയായോ വറുത്തോ എണ്ണ ആട്ടിയോ കഴിക്കാം.',
    seedCommonName: 'മത്തങ്ങ വിത്തുകൾ / പെപ്പിറ്റാസ് (ഉണക്കിയത്)',
    seedPreparationNote:
      'നാര് നീക്കി കഴുകി ഉണക്കി പച്ചയായോ 160°C-ൽ 12–15 മിനിറ്റ് ചെറുതായി വറുത്തോ കഴിക്കാം.',
  },
  tomato: {
    name: 'തക്കാളി',
    summary:
      'ലൈക്കോപീൻ സമ്പുഷ്ടമായ പഴങ്ങൾക്കായി ലോകമെമ്പാടും കൃഷി ചെയ്യുന്ന ചൂടിനെ ഇഷ്ടപ്പെടുന്ന സൊളാനേസിയ വിള.',
    soil: {
      type: 'ജൈവാംശവും വായുസഞ്ചാരവുമുള്ള ആഴമുള്ള പശിമരാശി മണ്ണ്',
      phRange: '6.0 – 6.8',
      drainage: 'മികച്ച നീർവാർച്ച; വെള്ളക്കെട്ട് വാട്ടത്തിനും കായ് അഴുകലിനും കാരണമാകും',
      organicMatter: 'ഉയർന്നത് — നടുന്നതിന് മുമ്പ് കമ്പോസ്റ്റ് ചേർക്കുക',
    },
    climate: {
      temperatureRange: 'പകൽ 21°C – 27°C; രാത്രി 15°C – 20°C',
      sunlight: 'പൂർണ്ണ സൂര്യപ്രകാശം (ദിവസവും 6–8 മണിക്കൂർ)',
      humidity: '50% – 65% (പരാഗണത്തിന് ഏറ്റവും അനുയോജ്യം)',
      frostSensitivity: 'തണുപ്പ് താങ്ങില്ല; 4°C-ൽ താഴെ കേടുവരും',
      waterNeeds: 'കായ് പൊട്ടുന്നത് തടയാൻ സ്ഥിരമായി ആഴ്ചയിൽ 25–35 മി.മീ നനയ്ക്കുക',
    },
    plantingSeasons: {
      primarySeason: 'വസന്ത-വേനൽ കാലം (ഉഷ്ണമേഖലയിൽ ശരത്-ശൈത്യകാലം)',
      sowingWindow: 'ആഗസ്റ്റ് – ഒക്ടോബർ (ഉഷ്ണമേഖല) · മാർച്ച് – മേയ്',
      germinationDays: '5 – 8 ദിവസം',
      daysToHarvest: 'പറിച്ചുനട്ട് 65 – 85 ദിവസം',
      spacing: 'ചെടികൾ തമ്മിൽ 45–60 സെ.മീ; വരികൾ തമ്മിൽ 90 സെ.മീ',
    },
    portionLabel: '100 ഗ്രാം പഴുത്ത തക്കാളി',
    culinaryAndHealthNote:
      'ശരീരത്തിന് എളുപ്പം ആഗിരണം ചെയ്യാവുന്ന ലൈക്കോപീൻ ആന്റിഓക്‌സിഡന്റിന്റെ മികച്ച ഉറവിടം.',
    seedStatusNote:
      'പ്രത്യേക വിത്ത് വിളയായി വേർതിരിച്ച് എടുക്കുന്നില്ല — പഴത്തിനുള്ളിലെ ചെറിയ വിത്തുകൾ പഴത്തോടൊപ്പം കഴിക്കുന്നു.',
  },
  spinach: {
    name: 'ചീര (സ്പിനാച്ച്)',
    summary:
      'വിറ്റാമിൻ K, ഫോളേറ്റ്, ഇരുമ്പ്, ലൂട്ടിൻ എന്നിവയാൽ സമ്പന്നമായ വേഗത്തിൽ വിളവെടുക്കാവുന്ന ഇലക്കറി.',
    portionLabel: '100 ഗ്രാം പച്ച സ്പിനാച്ച് ഇലകൾ',
    culinaryAndHealthNote:
      'അസ്ഥികളുടെ ബലത്തിനും കണ്ണിന്റെ ആരോഗ്യത്തിനും സഹായിക്കുന്ന വിറ്റാമിൻ K, ഫോളേറ്റ്, ഇരുമ്പ് എന്നിവ ധാരാളം.',
    seedStatusNote: 'ഇലക്കറിയായി കൃഷി ചെയ്യുന്നു — വിത്ത് പ്രത്യേക ഭക്ഷ്യവിളയല്ല.',
  },
  okra: {
    name: 'വെണ്ടയ്ക്ക',
    summary:
      'ഉഷ്ണമേഖലാ വേനൽക്കാലത്ത് സമൃദ്ധമായി കായ്ക്കുന്ന നാരുകൾ നിറഞ്ഞ പച്ചക്കറി; ഉണങ്ങിയ വിത്തുകളും ഭക്ഷ്യയോഗ്യമാണ്.',
    portionLabel: '100 ഗ്രാം ഇളം വെണ്ടയ്ക്ക',
    culinaryAndHealthNote:
      'രക്തത്തിലെ പഞ്ചസാരയും ദഹനവും നിയന്ത്രിക്കാൻ സഹായിക്കുന്ന മ്യൂസിലേജ് നാരുകളാൽ സമ്പന്നം.',
    seedStatusNote:
      'ഭക്ഷ്യയോഗ്യമായ വിത്ത് — മൂത്ത വെണ്ടയ്ക്ക വിത്തുകൾ വറുത്ത് കഫീൻ രഹിത പാനീയമായോ പ്രോട്ടീൻ വിത്തായോ ഉപയോഗിക്കാം.',
  },
  mango: {
    name: 'മാമ്പഴം',
    summary:
      'ബീറ്റാ-കരോട്ടിനും വിറ്റാമിൻ C-യും സുഗന്ധവും നിറഞ്ഞ ഉഷ്ണമേഖലയിലെ രാജകീയ പഴവർഗ്ഗ മരം.',
    soil: {
      type: 'ആഴമുള്ള എക്കൽ മണ്ണ്, ചെങ്കൽ മണ്ണ് അല്ലെങ്കിൽ മണൽ കലർന്ന പശിമരാശി',
      phRange: '5.5 – 7.5',
      drainage: 'നല്ല നീർവാർച്ച; കളിമൺ വെള്ളക്കെട്ട് ഒഴിവാക്കണം',
      organicMatter: 'ഉയർന്നത് — മരത്തടത്തിൽ വർഷത്തിലൊരിക്കൽ ജൈവവളവും പുതയും നൽകുക',
    },
    climate: {
      temperatureRange: '24°C – 36°C; പൂവിടാൻ വരണ്ട തണുത്ത കാലാവസ്ഥ സഹായിക്കും',
      sunlight: 'പൂർണ്ണ സൂര്യപ്രകാശം',
      humidity: 'മിതമായത്; പൂവിടുന്ന സമയത്ത് മഴ കുറവായിരിക്കുന്നതാണ് നല്ലത്',
      frostSensitivity: 'തണുപ്പ് താങ്ങില്ല; 2°C-ൽ താഴെ തളിരുകൾ നശിക്കും',
      waterNeeds: 'കായ് പിടിക്കുന്ന വേനൽക്കാലത്ത് ആഴ്ചയിലൊരിക്കൽ ആഴത്തിൽ നനയ്ക്കുക',
    },
    plantingSeasons: {
      primarySeason: 'മൺസൂൺ ആരംഭം',
      sowingWindow: 'ജൂൺ – ആഗസ്റ്റ് (ഒട്ടുതൈകൾ)',
      germinationDays: 'ഒട്ടുതൈകൾ 30 ദിവസത്തിനുള്ളിൽ വേരുപിടിക്കും',
      daysToHarvest: 'നട്ട് 3 – 4 വർഷത്തിനുള്ളിൽ കായ്ക്കും',
      spacing: '8 മീ × 8 മീ',
    },
    portionLabel: '100 ഗ്രാം പഴുത്ത മാമ്പഴം',
    culinaryAndHealthNote:
      'രോഗപ്രതിരോധശേഷിക്കും കണ്ണിന്റെ ആരോഗ്യത്തിനും സഹായിക്കുന്ന വിറ്റാമിൻ C-യും ബീറ്റാ-കരോട്ടിനും സമ്പുഷ്ടം.',
    seedStatusNote: 'സാധാരണയായി പഴമായി കഴിക്കുന്നു; അണ്ടിപ്പരിപ്പ് പരമ്പരാഗതമായി മാവു പൊടിയാക്കി ഉപയോഗിക്കാറുണ്ട്.',
  },
  pomegranate: {
    name: 'മാതളനാരങ്ങ',
    summary:
      'ആന്റിഓക്‌സിഡന്റുകൾ നിറഞ്ഞ ചുവന്ന അല്ലികളും കടുപ്പമുള്ള ഭക്ഷ്യയോഗ്യമായ വിത്തുകളും ഉള്ള വരൾച്ചയെ അതിജീവിക്കുന്ന പഴച്ചെടി.',
    portionLabel: '100 ഗ്രാം മാതളനാരങ്ങ അല്ലികൾ',
    culinaryAndHealthNote:
      'ഹൃദയാരോഗ്യത്തിനും വീക്കം കുറയ്ക്കാനും സഹായിക്കുന്ന പ്യൂണിക്കലജിൻ ആന്റിഓക്‌സിഡന്റുകൾ നിറഞ്ഞത്.',
    seedStatusNote:
      'ഭക്ഷ്യയോഗ്യമായ വിത്ത് — മാതള അല്ലികൾ ഉള്ളിലെ വിത്തോടുകൂടി നേരിട്ട് കഴിക്കുകയോ ഉണക്കി അനാർദാനയായി ഉപയോഗിക്കുകയോ ചെയ്യാം.',
  },
  watermelon: {
    name: 'തണ്ണിമത്തൻ',
    summary:
      'ജലാംശവും ലൈക്കോപീനും നിറഞ്ഞ ചുവന്ന കാമ്പും പ്രോട്ടീനും മഗ്നീഷ്യവും അടങ്ങിയ ഭക്ഷ്യയോഗ്യമായ വിത്തുകളും നൽകുന്ന വേനൽക്കാല വള്ളി.',
    portionLabel: '100 ഗ്രാം തണ്ണിമത്തൻ കാമ്പ്',
    culinaryAndHealthNote:
      '100 ഗ്രാമിൽ 30 കിലോ കലോറി മാത്രമുള്ളതും ശരീരത്തിന് തണുപ്പും ലൈക്കോപീനും നൽകുന്ന പഴം.',
    seedStatusNote:
      'ഭക്ഷ്യയോഗ്യമായ വിത്ത് — മൂത്ത കറുത്ത തണ്ണിമത്തൻ വിത്തുകൾ തൊലി കളഞ്ഞോ വറുത്തോ പോഷകസമൃദ്ധമായ സ്നാക്ക് ആയി കഴിക്കാം.',
  },
  turmeric: {
    name: 'മഞ്ഞൾ',
    summary:
      'കുർക്കുമിനോയ്ഡുകൾ എന്ന വീക്കം തടയുന്ന ഔഷധ ഘടകങ്ങൾക്കായി ആയുർവേദത്തിലും പാചകത്തിലും പ്രധാനമായ ഉഷ്ണമേഖലാ കിഴങ്ങ്.',
    portionLabel: '100 ഗ്രാം പച്ച മഞ്ഞൾ കിഴങ്ങ്',
    culinaryAndHealthNote:
      'കുരുമുളകിലെ പൈപ്പറിനുമായി ചേർത്ത് ഉപയോഗിക്കുമ്പോൾ മഞ്ഞളിലെ കുർക്കുമിൻ ശരീരം നന്നായി ആഗിരണം ചെയ്യുന്നു.',
    seedStatusNote: 'കിഴങ്ങുകൾ വഴിയാണ് കൃഷി ചെയ്യുന്നത് — ഭക്ഷ്യയോഗ്യമായ വിത്തില്ല.',
    medicinalUses: {
      primaryPartUsed: 'പച്ചയും ഉണക്കിയതുമായ മഞ്ഞൾ കിഴങ്ങ്',
      activeCompounds: 'കുർക്കുമിനോയ്ഡുകൾ (കുർക്കുമിൻ) & ടർമെറോൺ സുഗന്ധതൈലങ്ങൾ',
      therapeuticUses: [
        'സന്ധിവേദനയും ശരീരത്തിലെ വീക്കവും കുറയ്ക്കാൻ സ്വാഭാവികമായി സഹായിക്കുന്നു',
        'ദഹനരസങ്ങളുടെ ഉൽപ്പാദനം മെച്ചപ്പെടുത്തുകയും ദഹനക്കേട് അകറ്റുകയും ചെയ്യുന്നു',
        'ചെറിയ മുറിവുകളിലും ചർമ്മരോഗങ്ങളിലും അണുനാശിനി ലേപനമായി ഉപയോഗിക്കുന്നു',
        'കോശങ്ങളെ ഓക്‌സിഡേറ്റീവ് സമ്മർദ്ദത്തിൽ നിന്ന് സംരക്ഷിക്കുന്നു',
      ],
      traditionalPreparation:
        'അര ടീസ്പൂൺ മഞ്ഞൾപ്പൊടിയോ ചതച്ച പച്ചമഞ്ഞളോ ഒരു നുള്ള് കുരുമുളക് പൊടിയോടൊപ്പം ചെറുചൂടുള്ള പാലിലോ വെള്ളത്തിലോ തിളപ്പിച്ച് കുടിക്കുക.',
      safetyNote:
        'ഭക്ഷണത്തിലെ അളവിൽ പൂർണ്ണ സുരക്ഷിതമാണ്; രക്തം നേർപ്പിക്കുന്ന മരുന്നുകൾ കഴിക്കുന്നവരോ പിത്താശയക്കല്ല് ഉള്ളവരോ ഉയർന്ന ഡോസ് സപ്ലിമെന്റുകൾക്ക് മുമ്പ് ഡോക്ടറെ കാണുക.',
    },
  },
  tulsi: {
    name: 'തുളസി',
    summary:
      'യൂജിനോൾ, ഉർസോളിക് ആസിഡ് എന്നിവ അടങ്ങിയ ഔഷധ ഇലകളും വെള്ളത്തിൽ കുതിർക്കുമ്പോൾ ജെൽ ആകുന്ന സബ്ജ വിത്തുകളും നൽകുന്ന പുണ്യ ഔഷധസസ്യം.',
    portionLabel: '100 ഗ്രാം പച്ച തുളസി ഇലകൾ',
    culinaryAndHealthNote:
      'ശ്വാസകോശ ശുദ്ധിക്കും സമ്മർദ്ദ ലഘൂകരണത്തിനും ഔഷധ കഷായങ്ങൾക്കും ഉത്തമം.',
    seedStatusNote:
      'ഭക്ഷ്യയോഗ്യമായ വിത്ത് — തുളസി/സബ്ജ വിത്തുകൾ വെള്ളത്തിൽ കുതിർക്കുമ്പോൾ ശരീരത്തിന് തണുപ്പും നാരുകളും കാൽസ്യവും നൽകുന്നു.',
    seedCommonName: 'ഉണങ്ങിയ തുളസി / സബ്ജ വിത്തുകൾ',
    seedPreparationNote:
      '1 ടേബിൾസ്പൂൺ വിത്ത് 250 മി.ലി വെള്ളത്തിൽ 15 മിനിറ്റ് കുതിർത്ത ശേഷം പാനീയങ്ങളിൽ ചേർക്കാം.',
    medicinalUses: {
      primaryPartUsed: 'പച്ചയോ തണലിൽ ഉണക്കിയതോ ആയ ഇലകളും കുതിർത്ത വിത്തുകളും',
      activeCompounds: 'യൂജിനോൾ, ഉർസോളിക് ആസിഡ്, റോസ്മാരിനിക് ആസിഡ്, എപിജെനിൻ',
      therapeuticUses: [
        'ജലദോഷം, ചുമ, തൊണ്ടവേദന, ശ്വാസതടസ്സം എന്നിവ ശമിപ്പിക്കുന്നു',
        'മാനസിക സമ്മർദ്ദം കുറയ്ക്കാനും രോഗപ്രതിരോധശേഷി കൂട്ടാനും സഹായിക്കുന്നു',
        'രക്തത്തിലെ പഞ്ചസാരയുടെ അളവ് സന്തുലിതമാക്കാൻ പിന്തുണ നൽകുന്നു',
        'കുതിർത്ത സബ്ജ വിത്തുകൾ ദഹനത്തിലെ അമ്ലതയും ഉഷ്ണവും കുറയ്ക്കുന്നു',
      ],
      traditionalPreparation:
        '8–10 തുളസി ഇലകൾ ഇഞ്ചിയോടൊപ്പം ചൂടുവെള്ളത്തിൽ 7 മിനിറ്റ് തിളപ്പിച്ച് തുളസി കഷായമായി കുടിക്കുക.',
      safetyNote:
        'സാധാരണ ഉപയോഗം സുരക്ഷിതമാണ്; ഗർഭകാലത്തോ രക്തം നേർപ്പിക്കുന്ന മരുന്നുകളോടൊപ്പമോ സാന്ദ്രീകൃത എണ്ണകൾ ഒഴിവാക്കുക.',
    },
  },
  'aloe-vera': {
    name: 'കറ്റാർവാഴ',
    summary:
      'തൊലിപ്പുറത്തെ പൊള്ളലുകൾക്കും ദഹനത്തിനും ഉപയോഗിക്കുന്ന അസെമാന്നൻ ജെൽ ഇലകളിൽ സംഭരിക്കുന്ന ഔഷധസസ്യം.',
    portionLabel: '100 ഗ്രാം ഉള്ളിലെ തെളിഞ്ഞ കറ്റാർവാഴ ജെൽ',
    culinaryAndHealthNote: 'പുറംതൊലിയിലെ മഞ്ഞ കറ കളഞ്ഞ തെളിഞ്ഞ ഉൾഭാഗം മാത്രം ഉപയോഗിക്കുക.',
    seedStatusNote: 'വിത്ത് ഭക്ഷ്യയോഗ്യമല്ല — ചുവട്ടിൽ നിന്ന് വളരുന്ന തൈകൾ വഴിയാണ് കൃഷി.',
    medicinalUses: {
      primaryPartUsed: 'പുറംതൊലിയും മഞ്ഞ കറയും നീക്കിയ ഉള്ളിലെ തെളിഞ്ഞ ജെൽ',
      activeCompounds: 'അസെമാന്നൻ പോളിസാക്കറൈഡുകൾ, ഗ്ലൂക്കോമാന്നനുകൾ, സസ്യ സ്റ്റെറോളുകൾ',
      therapeuticUses: [
        'ചെറിയ പൊള്ളലുകൾ, വെയിലേറ്റുള്ള ചുവപ്പ്, ചർമ്മത്തിലെ വരൾച്ച എന്നിവയ്ക്ക് ആശ്വാസം നൽകുന്നു',
        'ചർമ്മത്തിലെ ഈർപ്പവും ചെറിയ മുറിവുകളുടെ ഉണങ്ങലും വേഗത്തിലാക്കുന്നു',
        'ശുദ്ധീകരിച്ച ഉൾഭാഗ ജെൽ ഉദരത്തിലെ അമ്ലത ശമിപ്പിക്കാൻ സഹായിക്കുന്നു',
        'മുടിയിലെ താരനും വരൾച്ചയും കുറയ്ക്കാൻ തലയോട്ടിയിൽ പുരട്ടാം',
      ],
      traditionalPreparation:
        'മൂത്ത പുറം ഇല മുറിച്ച് മഞ്ഞ കറ (അലോയിൻ) വാർന്നുപോകാൻ 10 മിനിറ്റ് വെച്ച ശേഷം തെളിഞ്ഞ ജെൽ എടുക്കുക.',
      safetyNote:
        'തൊലിക്ക് തൊട്ടുതാഴെയുള്ള മഞ്ഞ കറ ഉള്ളിൽ കഴിക്കരുത്.',
    },
  },
  ginger: {
    name: 'ഇഞ്ചി',
    summary:
      'ജിഞ്ചറോൾ അടങ്ങിയ സുഗന്ധമുള്ള ഭൂഗർഭ കിഴങ്ങ്; ദഹനത്തിനും ഓക്കാനത്തിനും തൊണ്ടവേദനയ്ക്കും മികച്ച ഔഷധം.',
    portionLabel: '100 ഗ്രാം പച്ച ഇഞ്ചി',
    culinaryAndHealthNote: 'ദഹനരസങ്ങളെ ഉത്തേജിപ്പിക്കുന്ന ജിഞ്ചറോൾ സംയുക്തങ്ങൾ നിറഞ്ഞത്.',
    seedStatusNote: 'ഭൂഗർഭ കിഴങ്ങുകൾ വഴി വളർത്തുന്നു — ഭക്ഷ്യയോഗ്യമായ വിത്തില്ല.',
  },
  sunflower: {
    name: 'സൂര്യകാന്തി',
    summary:
      'തേനീച്ചകളെ ആകർഷിക്കുന്ന വലിയ സ്വർണ്ണപ്പൂക്കളും വിറ്റാമിൻ E സമ്പുഷ്ടമായ ഭക്ഷ്യയോഗ്യമായ വിത്തുകളും നൽകുന്ന വിള.',
    portionLabel: '100 ഗ്രാം സൂര്യകാന്തി വിത്ത്',
    culinaryAndHealthNote:
      'വിറ്റാമിൻ E, സെലീനിയം, ആരോഗ്യകരമായ അപൂരിത കൊഴുപ്പുകൾ എന്നിവയുടെ കലവറ.',
    seedStatusNote:
      'ഭക്ഷ്യയോഗ്യമായ വിത്ത് — സൂര്യകാന്തി വിത്തുകൾ വറുത്തോ പച്ചയായോ എണ്ണ ആട്ടിയോ കഴിക്കാം.',
  },
  lotus: {
    name: 'താമര',
    summary:
      'കുളങ്ങളിൽ വളരുന്ന ജലസസ്യം; ഇതിന്റെ ഭക്ഷ്യയോഗ്യമായ വിത്തുകളും (മഖാന/താമര വിത്ത്) താമരത്തണ്ടും പോഷകസമൃദ്ധമാണ്.',
    portionLabel: '100 ഗ്രാം താമരത്തണ്ട് / വിത്ത്',
    culinaryAndHealthNote: 'ആന്റിഓക്‌സിഡന്റുകളും നാരുകളും പ്രോട്ടീനും അടങ്ങിയ ജലസസ്യ വിഭവം.',
    seedStatusNote:
      'ഭക്ഷ്യയോഗ്യമായ വിത്ത് — താമര വിത്തുകൾ (മഖാന) ഉണക്കിയോ വറുത്തോ പോഷകാഹാരമായി ഉപയോഗിക്കുന്നു.',
  },
};

const PHRASE_MAP_ML: [RegExp, string][] = [
  // Soil & Drainage
  [/Deep fertile sandy loam rich in humus/gi, 'ജൈവാംശം നിറഞ്ഞ ആഴമുള്ള മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Deep, fertile sandy loam or well-drained clay loam rich in humus/gi, 'ജൈവാംശം നിറഞ്ഞ മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Deep loamy soil with high organic matter/gi, 'ഉയർന്ന ജൈവാംശമുള്ള ആഴമുള്ള പശിമരാശി മണ്ണ്'],
  [/Deep, loamy soil with high organic content and good aeration/gi, 'ഉയർന്ന ജൈവാംശവും വായുസഞ്ചാരവുമുള്ള ആഴമുള്ള പശിമരാശി മണ്ണ്'],
  [/Rich, firm, moisture-retentive clay or silt loam/gi, 'ഈർപ്പം നിലനിർത്തുന്ന ഫലഭൂയിഷ്ഠമായ കളിമൺ/എക്കൽ പശിമരാശി മണ്ണ്'],
  [/Friable sandy loam or silt loam/gi, 'ഇളക്കമുള്ള മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Deep, loose, stone-free sandy loam/gi, 'കല്ലുകളില്ലാത്ത ആഴമുള്ള അയഞ്ഞ മണൽ കലർന്ന മണ്ണ്'],
  [/Friable sandy loam free of clods/gi, 'കട്ടകളില്ലാത്ത അയഞ്ഞ മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Light well-drained loam/gi, 'നല്ല നീർവാർച്ചയുള്ള ലഘുവായ പശിമരാശി മണ്ണ്'],
  [/Deep moisture-retentive fertile loam/gi, 'ഈർപ്പം നിലനിർത്തുന്ന ആഴമുള്ള ഫലഭൂയിഷ്ഠമായ മണ്ണ്'],
  [/Fertile silt or sandy loam/gi, 'ഫലഭൂയിഷ്ഠമായ എക്കൽ അല്ലെങ്കിൽ മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Deep alluvial, lateritic, or sandy loam/gi, 'ആഴമുള്ള എക്കൽ, ചെങ്കൽ അല്ലെങ്കിൽ മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Deep sandy loam/gi, 'ആഴമുള്ള മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Humus-rich acidic sandy loam/gi, 'ജൈവാംശം നിറഞ്ഞ നേരിയ അമ്ല സ്വഭാവമുള്ള മണൽ മണ്ണ്'],
  [/Deep well-drained sandy or silty loam/gi, 'നല്ല നീർവാർച്ചയുള്ള ആഴമുള്ള മണൽ/എക്കൽ മണ്ണ്'],
  [/Deep well-drained clay or silty loam/gi, 'നല്ല നീർവാർച്ചയുള്ള ആഴമുള്ള പശിമരാശി മണ്ണ്'],
  [/Warm light sandy loam/gi, 'ചൂടുള്ള ലഘുവായ മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Gravelly or sandy loam/gi, 'ചരൽ കലർന്നതോ മണൽ കലർന്നതോ ആയ പശിമരാശി മണ്ണ്'],
  [/Sandy, gravelly, or calcareous loam/gi, 'മണൽ അല്ലെങ്കിൽ ചരൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Deep fertile sandy or medium loam/gi, 'ആഴമുള്ള ഫലഭൂയിഷ്ഠമായ മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Porous sandy or gravelly loam/gi, 'നീർവാർച്ചയുള്ള മണൽ/ചരൽ കലർന്ന മണ്ണ്'],
  [/Well-drained sandy loam/gi, 'നല്ല നീർവാർച്ചയുള്ള മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Rich porous loamy humus/gi, 'ജൈവാംശം നിറഞ്ഞ ഇളക്കമുള്ള പശിമരാശി മണ്ണ്'],
  [/Ordinary well-drained garden loam/gi, 'നല്ല നീർവാർച്ചയുള്ള സാധാരണ തോട്ടമണ്ണ്'],
  [/Heavy pond clay loam or submerged silt/gi, 'കുളത്തിലെ കളിമൺ പശിമരാശി അല്ലെങ്കിൽ എക്കൽ'],
  [/Deep, loose, friable sandy loam/gi, 'ആഴമുള്ളതും അയഞ്ഞതുമായ മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Fertile, well-aerated loamy soil/gi, 'വായുസഞ്ചാരമുള്ള ഫലഭൂയിഷ്ഠമായ പശിമരാശി മണ്ണ്'],
  [/Light, fertile sandy loam/gi, 'ഫലഭൂയിഷ്ഠമായ ലഘു മണൽ കലർന്ന പശിമരാശി മണ്ണ്'],
  [/Deep forest loam, sandy, or rocky dryland soil/gi, 'ആഴമുള്ള വനമണ്ണ് അല്ലെങ്കിൽ വരണ്ട മണൽ മണ്ണ്'],
  [/Well-drained raised hills/gi, 'നല്ല നീർവാർച്ചയുള്ള ഉയർന്ന തടങ്ങൾ'],
  [/Elevated well-drained beds/gi, 'നല്ല നീർവാർച്ചയുള്ള ഉയർന്ന വരമ്പുകൾ'],
  [/Raised beds or well-drained/gi, 'ഉയർന്ന വരമ്പുകൾ / നല്ല നീർവാർച്ച'],
  [/Strictly well-drained/gi, 'കർശനമായും നല്ല നീർവാർച്ചയുള്ളത്'],
  [/Moist but well-drained/gi, 'ഈർപ്പമുള്ളതും എന്നാൽ വെള്ളം കെട്ടിനിൽക്കാത്തതുമായത്'],
  [/Freely draining/gi, 'വേഗത്തിൽ വെള്ളം വാർന്നുപോകുന്നത്'],
  [/Rapid drainage/gi, 'വേഗത്തിലുള്ള നീർവാർച്ച'],
  [/Fast winter\/monsoon drainage/gi, 'മഴക്കാലത്ത് വേഗത്തിലുള്ള നീർവാർച്ച'],
  [/Fast drainage/gi, 'വേഗത്തിലുള്ള നീർവാർച്ച'],
  [/Submerged aquatic culture/gi, 'വെള്ളത്തിൽ മുങ്ങി വളരുന്ന ജലകൃഷി'],
  [/Well-drained slopes/gi, 'നല്ല നീർവാർച്ചയുള്ള ചരിവുകൾ'],
  [/Well-drained/gi, 'നല്ല നീർവാർച്ചയുള്ളത്'],
  [/High compost incorporation/gi, 'ധാരാളം കമ്പോസ്റ്റ് ചേർത്തത്'],
  [/Well-decomposed humus only/gi, 'നന്നായി അഴുകിയ ജൈവവളം മാത്രം'],
  [/High pine\/leaf compost/gi, 'ഉയർന്ന ഇലക്കമ്പോസ്റ്റ്'],
  [/Low clay-bound compost/gi, 'കളിമണ്ണിൽ കലർന്ന കുറഞ്ഞ ജൈവവളം'],
  [/Moderate to high/gi, 'മിതമായത് മുതൽ ഉയർന്നത് വരെ'],
  [/Low to moderate/gi, 'കുറഞ്ഞത് മുതൽ മിതമായത് വരെ'],
  [/Moderate/gi, 'മിതമായത്'],
  [/High/gi, 'ഉയർന്നത്'],

  // Climate & Sunlight & Water
  [/Full sun to light shade/gi, 'പൂർണ്ണ സൂര്യപ്രകാശം മുതൽ നേരിയ തണൽ വരെ'],
  [/Full sun to bright filtered shade/gi, 'പൂർണ്ണ സൂര്യപ്രകാശം മുതൽ അരിച്ചെത്തുന്ന വെയിൽ വരെ'],
  [/Full sun to morning sun/gi, 'പൂർണ്ണ സൂര്യപ്രകാശം അല്ലെങ്കിൽ രാവിലത്തെ വെയിൽ'],
  [/Full morning sun \/ light afternoon shade/gi, 'രാവിലത്തെ വെയിലും ഉച്ചയ്ക്ക് ശേഷം നേരിയ തണലും'],
  [/Full sun to partial shade/gi, 'പൂർണ്ണ വെയിൽ മുതൽ ഭാഗിക തണൽ വരെ'],
  [/Full sun to light dappled shade/gi, 'പൂർണ്ണ വെയിൽ മുതൽ അരിച്ചെത്തുന്ന തണൽ വരെ'],
  [/Full sun to canopy edge/gi, 'പൂർണ്ണ സൂര്യപ്രകാശം'],
  [/Full unobstructed sun/gi, 'തടസ്സമില്ലാത്ത പൂർണ്ണ സൂര്യപ്രകാശം'],
  [/Full baking sun/gi, 'കടുത്ത പൂർണ്ണ സൂര്യപ്രകാശം'],
  [/Full sun/gi, 'പൂർണ്ണ സൂര്യപ്രകാശം'],
  [/hours/gi, 'മണിക്കൂർ'],
  [/Frost-sensitive below/gi, 'മഞ്ഞ് താങ്ങില്ല — താഴെ:'],
  [/Frost-tender below/gi, 'തണുപ്പ് താങ്ങില്ല — താഴെ:'],
  [/Frost-tender/gi, 'തണുപ്പ് താങ്ങില്ല'],
  [/Very frost-tender/gi, 'തണുപ്പ് തീരെ താങ്ങില്ല'],
  [/Zero frost tolerance/gi, 'മഞ്ഞ് തീരെ സഹിക്കില്ല'],
  [/Light frost tolerant/gi, 'നേരിയ തണുപ്പ് സഹിക്കും'],
  [/Frost-hardy to/gi, 'തണുപ്പ് സഹനശേഷി:'],
  [/Semi-hardy/gi, 'മിതമായ തണുപ്പ് സഹിക്കും'],
  [/cool weather/gi, 'തണുത്ത കാലാവസ്ഥ'],
  [/warm pond water/gi, 'ചൂടുള്ള കുളത്തിലെ വെള്ളം'],
  [/arid sun/gi, 'വരണ്ട വെയിൽ'],
  [/at root base/gi, 'വേരിൻ ചുവട്ടിൽ'],
  [/per week|\/week/gi, '/ആഴ്ച'],

  // Seasons & Time
  [/Spring to Early Summer \/ Monsoon/gi, 'വേനൽക്കാലം മുതൽ മഴക്കാലാരംഭം വരെ'],
  [/Spring to Early Summer/gi, 'വേനൽക്കാലാരംഭം'],
  [/Early Spring and Autumn \/ Winter/gi, 'വസന്തകാലാരംഭവും ശരത്-ശൈത്യകാലവും'],
  [/Spring and Autumn \/ Winter/gi, 'വസന്തകാലവും ശരത്-ശൈത്യകാലവും'],
  [/Spring or Post-Monsoon/gi, 'വേനൽ അല്ലെങ്കിൽ തുലാവർഷം'],
  [/Late Spring \/ Monsoon/gi, 'വേനൽ / മൺസൂൺ'],
  [/Monsoon onset or Early Spring/gi, 'കാലവർഷാരംഭം അല്ലെങ്കിൽ വേനൽ'],
  [/Spring or Monsoon/gi, 'വസന്തകാലം അല്ലെങ്കിൽ മൺസൂൺ'],
  [/Early Spring or Autumn/gi, 'വസന്തകാലാരംഭം അല്ലെങ്കിൽ ശരത്കാലം'],
  [/Late Winter \/ Early Spring/gi, 'ശൈത്യകാലാവസാനം / വസന്താരംഭം'],
  [/Late Spring \/ Summer/gi, 'വേനൽക്കാലം'],
  [/Early Spring or Monsoon/gi, 'വസന്താരംഭം അല്ലെങ്കിൽ മൺസൂൺ'],
  [/Spring & Monsoon/gi, 'വസന്തകാലവും മൺസൂണും'],
  [/Spring & Early Autumn/gi, 'വസന്തകാലവും ശരത്കാലാരംഭവും'],
  [/Spring or Pre-Monsoon/gi, 'വേനൽ / കാലവർഷത്തിന് മുമ്പ്'],
  [/Spring or Autumn \(Rabi\)/gi, 'വസന്തം അല്ലെങ്കിൽ ശരത്കാലം (റാബി)'],
  [/Spring or Autumn/gi, 'വസന്തം അല്ലെങ്കിൽ ശരത്കാലം'],
  [/Monsoon onset/gi, 'കാലവർഷാരംഭം'],
  [/Spring/gi, 'വസന്തകാലം'],
  [/Autumn/gi, 'ശരത്കാലം'],
  [/Monsoon/gi, 'മൺസൂൺ'],
  [/January/gi, 'ജനുവരി'],
  [/February|Feb/gi, 'ഫെബ്രുവരി'],
  [/March/gi, 'മാർച്ച്'],
  [/April/gi, 'ഏപ്രിൽ'],
  [/May/gi, 'മേയ്'],
  [/June/gi, 'ജൂൺ'],
  [/July/gi, 'ജൂലൈ'],
  [/August|Aug/gi, 'ആഗസ്റ്റ്'],
  [/September|Sept/gi, 'സെപ്റ്റംബർ'],
  [/October|Oct/gi, 'ഒക്ടോബർ'],
  [/November|Nov/gi, 'നവംബർ'],
  [/December|Dec/gi, 'ഡിസംബർ'],
  [/days to bloom/gi, 'ദിവസം (പൂവിടാൻ)'],
  [/days for dry seeds/gi, 'ദിവസം (ഉണങ്ങിയ വിത്തിന്)'],
  [/days for fresh leaves/gi, 'ദിവസം (ഇലകൾക്ക്)'],
  [/days for mature roots/gi, 'ദിവസം (മൂത്ത വേരുകൾക്ക്)'],
  [/years to orchard bearing/gi, 'വർഷം (കായ്ഫലം ലഭിക്കാൻ)'],
  [/years to bearing/gi, 'വർഷം (കായ്ക്കാൻ)'],
  [/years/gi, 'വർഷം'],
  [/days/gi, 'ദിവസം'],
  [/apart/gi, 'അകലത്തിൽ'],
  [/grafted saplings/gi, 'ഒട്ടുതൈകൾ'],
  [/Grafted saplings/gi, 'ഒട്ടുതൈകൾ'],
  [/Grafted trees/gi, 'ഒട്ടുമരങ്ങൾ'],
  [/Budded saplings/gi, 'ബഡ് തൈകൾ'],
  [/100 g edible/gi, '100 ഗ്രാം ഭക്ഷ്യയോഗ്യമായ'],
  [/portion/gi, 'ഭാഗം'],
  [/Edible Seeds \/ Kernels \(100g dried\)/gi, 'ഭക്ഷ്യയോഗ്യമായ വിത്തുകൾ / പരിപ്പ് (100g ഉണങ്ങിയത്)'],
];

export function translateBotanicalPhraseMl(text: string): string {
  if (!text) return text;
  let result = text;
  for (const [pattern, replacement] of PHRASE_MAP_ML) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

export function localizeCategoryMeta(cat: CategoryMeta, language: AppLanguage): CategoryMeta {
  if (language === 'en') return cat;
  const ml = CATEGORY_META_ML[cat.id];
  const countNum = cat.specimenCountLabel.split(' ')[0];
  return {
    ...cat,
    label: ml.label,
    shortLabel: ml.shortLabel,
    headline: ml.headline,
    description: ml.description,
    specimenCountLabel: `${countNum} ${ml.countWord}`,
  };
}

export function localizePlantEntry(plant: PlantEntry, language: AppLanguage): PlantEntry {
  if (language === 'en') return plant;

  const override = FEATURED_PLANTS_ML[plant.id];
  const mlName = override?.name ?? translatePlantNameToMl(plant.id, plant.name);

  const mlSoil = override?.soil ?? {
    type: translateBotanicalPhraseMl(plant.soil.type),
    phRange: translateBotanicalPhraseMl(plant.soil.phRange),
    drainage: translateBotanicalPhraseMl(plant.soil.drainage),
    organicMatter: translateBotanicalPhraseMl(plant.soil.organicMatter),
  };

  const mlClimate = override?.climate ?? {
    temperatureRange: translateBotanicalPhraseMl(plant.climate.temperatureRange),
    sunlight: translateBotanicalPhraseMl(plant.climate.sunlight),
    humidity: translateBotanicalPhraseMl(plant.climate.humidity),
    frostSensitivity: translateBotanicalPhraseMl(plant.climate.frostSensitivity),
    waterNeeds: translateBotanicalPhraseMl(plant.climate.waterNeeds),
  };

  const mlSeasons = override?.plantingSeasons ?? {
    primarySeason: translateBotanicalPhraseMl(plant.plantingSeasons.primarySeason),
    sowingWindow: translateBotanicalPhraseMl(plant.plantingSeasons.sowingWindow),
    germinationDays: translateBotanicalPhraseMl(plant.plantingSeasons.germinationDays),
    daysToHarvest: translateBotanicalPhraseMl(plant.plantingSeasons.daysToHarvest),
    spacing: translateBotanicalPhraseMl(plant.plantingSeasons.spacing),
  };

  const localizedKeyNutrients = plant.nutrition.keyNutrients.map((n) => ({
    ...n,
    name: translateNutrientNameMl(n.name),
    amount:
      n.amount === 'High'
        ? 'ഉയർന്നത്'
        : n.amount === 'Active phytocompounds'
          ? 'സജീവ ഫൈറ്റോകെമിക്കലുകൾ'
          : n.amount === 'Bioactive gel'
            ? 'സജീവ ജെൽ'
            : n.amount,
  }));

  const localizedSeedNutrition = plant.seedNutrition
    ? {
        ...plant.seedNutrition,
        seedCommonName:
          override?.seedCommonName ??
          `${mlName} — ഭക്ഷ്യയോഗ്യമായ വിത്തുകൾ (100g ഉണങ്ങിയത്)`,
        preparationNote:
          override?.seedPreparationNote ??
          `${mlName} വിത്തുകൾ നന്നായി കഴുകി ഉണക്കി പച്ചയായോ ചെറുതായി വറുത്തോ ഉപയോഗിക്കാം; ഇതിലെ അപൂരിത കൊഴുപ്പും ധാതുക്കളും ആരോഗ്യത്തിന് ഉത്തമമാണ്.`,
        keyNutrients: plant.seedNutrition.keyNutrients.map((n) => ({
          ...n,
          name: translateNutrientNameMl(n.name),
        })),
      }
    : undefined;

  const localizedMedicinal = plant.medicinalUses
    ? override?.medicinalUses ?? {
        primaryPartUsed: translateBotanicalPhraseMl(plant.medicinalUses.primaryPartUsed)
          .replace(/Fresh and dried/gi, 'പച്ചയും ഉണക്കിയതുമായ')
          .replace(/Leaves, roots, or dried botanicals/gi, 'ഇലകൾ, വേരുകൾ അല്ലെങ്കിൽ ഉണക്കിയ സസ്യഭാഗങ്ങൾ'),
        activeCompounds: `${translateNutrientNameMl(
          plant.nutrition.keyNutrients[0]?.name ?? 'Phytochemicals'
        )} & പ്രകൃതിദത്ത ഔഷധ പോളിഫെനോളുകൾ`,
        therapeuticUses: [
          `${mlName} (${plant.scientificName}) പരമ്പരാഗതമായി ആരോഗ്യ സംരക്ഷണത്തിനും ശാരീരിക സന്തുലിതാവസ്ഥയ്ക്കും ഉപയോഗിക്കുന്നു.`,
          `ഇതിലെ ${translateNutrientNameMl(
            plant.nutrition.keyNutrients[0]?.name ?? 'ആന്റിഓക്‌സിഡന്റുകൾ'
          )} കോശങ്ങൾക്ക് സ്വാഭാവിക സംരക്ഷണം നൽകുന്നു.`,
          'ദഹനവും പ്രതിരോധശേഷിയും മെച്ചപ്പെടുത്താൻ പരമ്പരാഗത ഔഷധക്കൂട്ടുകളിൽ ഉപയോഗിക്കുന്നു.',
        ],
        traditionalPreparation:
          '1 ടീസ്പൂൺ ഉണങ്ങിയതോ ചതച്ചതോ ആയ സസ്യഭാഗം 250 മി.ലി ചൂടുവെള്ളത്തിൽ 8–10 മിനിറ്റ് തിളപ്പിച്ച് അല്ലെങ്കിൽ കുതിർത്ത് ചെറുചൂടോടെ ഉപയോഗിക്കുക.',
        safetyNote:
          'സാധാരണ അളവിൽ സുരക്ഷിതമാണ്; ഗർഭകാലത്തോ മരുന്നുകൾ കഴിക്കുമ്പോഴോ വിദഗ്ധ ഡോക്ടറുടെ നിർദ്ദേശം തേടുക.',
      }
    : undefined;

  const localizedRecs = plant.recommendedFertilizers.map((rec) => ({
    ...rec,
    stage: translateBotanicalPhraseMl(rec.stage)
      .replace(/Pre-planting|Pre-sowing|At sowing|At planting/gi, 'നടീൽ സമയത്ത്')
      .replace(/Bed prep|Hill preparation|Tillage/gi, 'തടം ഒരുക്കുമ്പോൾ')
      .replace(/Transplanting/gi, 'പറിച്ചുനടുമ്പോൾ')
      .replace(/Flowering|Bud emergence|Pre-bloom|Early fruit set|Fruit bulking|Fruit swell|Fruit sizing/gi, 'പൂവിടൽ / കായ് വളർച്ചാ ഘട്ടം')
      .replace(/Spring/gi, 'വസന്തകാലം'),
    dosage: rec.dosage
      .replace(/per sq\. meter|\/m²/gi, '/ച.മീറ്റർ')
      .replace(/per plant/gi, 'ഒരു ചെടിക്ക്')
      .replace(/per tree/gi, 'ഒരു മരത്തിന്')
      .replace(/per hill/gi, 'ഒരു തടത്തിന്')
      .replace(/per vine/gi, 'ഒരു വള്ളിക്ക്')
      .replace(/per bush/gi, 'ഒരു ചെടിക്ക്')
      .replace(/per liter water/gi, '/ലിറ്റർ വെള്ളത്തിൽ')
      .replace(/tbsp/gi, 'ടേബിൾസ്പൂൺ')
      .replace(/kg/gi, 'കി.ഗ്രാം')
      .replace(/g/gi, 'ഗ്രാം'),
    reason:
      rec.fertilizerId === 'farmyard-manure'
        ? 'മണ്ണിലെ ജൈവാംശവും ഈർപ്പവും വേരുകളുടെ ബലവും വർദ്ധിപ്പിക്കുന്നു.'
        : rec.fertilizerId === 'vermicompost'
          ? 'ചെടിയെ കരിക്കാതെ ഗുണകരമായ സൂക്ഷ്മജീവികളും പോഷകങ്ങളും നൽകുന്നു.'
          : rec.fertilizerId === 'bone-meal'
            ? 'ശക്തമായ വേരോട്ടത്തിനും നല്ല പൂവിടലിനും ഫോസ്ഫറസും കാൽസ്യവും നൽകുന്നു.'
            : rec.fertilizerId === 'neem-cake'
              ? 'മണ്ണിലെ നിമാവിരകളെയും വേരുചീയലിനെയും തടയുന്നു.'
              : rec.fertilizerId === 'wood-ash'
                ? 'പഴങ്ങളിലെ മധുരവും വിത്തുകളുടെ തൂക്കവും കൂട്ടുന്നു.'
                : rec.fertilizerId === 'muriate-of-potash'
                  ? 'കായ് വലിപ്പവും മധുരവും രോഗപ്രതിരോധവും മെച്ചപ്പെടുത്തുന്നു.'
                  : rec.fertilizerId === 'calcium-nitrate'
                    ? 'കായ്കളുടെ അടിഭാഗം അഴുകുന്നത് തടഞ്ഞ് ബലമുള്ള ഫലം നൽകുന്നു.'
                    : 'ചെടിയുടെ ആരോഗ്യകരമായ വളർച്ചയും ഉൽപ്പാദനക്ഷമതയും മെച്ചപ്പെടുത്തുന്നു.',
  }));

  return {
    ...plant,
    name: mlName,
    summary:
      override?.summary ??
      `${mlName} (${plant.scientificName}) — ${plant.family} സസ്യകുടുംബത്തിൽപ്പെട്ട പ്രധാന വിള. 100 ഗ്രാമിൽ ${plant.nutrition.caloriesKcal} കിലോ കലോറി ഊർജ്ജവും ${translateNutrientNameMl(
        plant.nutrition.keyNutrients[0]?.name ?? 'വിറ്റാമിനുകൾ'
      )} പോഷകങ്ങളും അടങ്ങിയിരിക്കുന്നു.`,
    soil: mlSoil,
    climate: mlClimate,
    plantingSeasons: mlSeasons,
    nutrition: {
      ...plant.nutrition,
      portionLabel: override?.portionLabel ?? `100 ഗ്രാം ഭക്ഷ്യയോഗ്യമായ ${mlName}`,
      keyNutrients: localizedKeyNutrients,
      culinaryAndHealthNote:
        override?.culinaryAndHealthNote ??
        `${mlName} ഭക്ഷണത്തിലും പോഷണത്തിലും പ്രധാന പങ്ക് വഹിക്കുന്നു; ${translateNutrientNameMl(
          plant.nutrition.keyNutrients[0]?.name ?? 'ധാതുക്കൾ'
        )} ഇതിൽ സമൃദ്ധമാണ്.`,
    },
    seedStatusNote:
      override?.seedStatusNote ??
      (plant.seedEdible
        ? `ഭക്ഷ്യയോഗ്യമായ വിത്ത് — ${mlName} വിത്തുകൾ 100 ഗ്രാമിൽ ഉയർന്ന പോഷകമൂല്യം നൽകുന്നു.`
        : `പ്രത്യേക 100 ഗ്രാം ഭക്ഷ്യയോഗ്യമായ വിത്ത് വിളയല്ല — പ്രധാനമായും ${
            plant.category === 'fruits'
              ? 'പഴം'
              : plant.category === 'flowers'
                ? 'പൂക്കൾ'
                : plant.category === 'medicinal'
                  ? 'ഔഷധ ഇലകൾ/വേരുകൾ'
                  : 'പച്ചക്കറി'
          } ഉപയോഗത്തിനാണ് കൃഷി ചെയ്യുന്നത്.`),
    seedNutrition: localizedSeedNutrition,
    medicinalUses: localizedMedicinal,
    recommendedFertilizers: localizedRecs,
  };
}
