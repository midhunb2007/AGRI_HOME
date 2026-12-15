import { PlantCategory } from '../types/botany';

interface BotanicalIllustrationProps {
  plantId: string;
  category: PlantCategory;
  accent: string;
  family?: string;
  className?: string;
}

function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) {
    h = (h * 31 + id.charCodeAt(i)) >>> 0;
  }
  return h;
}

type MotifType =
  | 'cucurbit'
  | 'nightshade'
  | 'carrot-root'
  | 'leafy'
  | 'allium'
  | 'legume'
  | 'grain'
  | 'citrus'
  | 'berry'
  | 'pome-stone'
  | 'melon'
  | 'tropical-fruit'
  | 'flower-daisy'
  | 'flower-cup'
  | 'flower-spike'
  | 'med-root'
  | 'med-seed'
  | 'med-herb';

function resolveMotif(plantId: string, category: PlantCategory, family = ''): MotifType {
  const key = `${plantId} ${family}`.toLowerCase();

  if (category === 'vegetables') {
    if (/pumpkin|squash|gourd|cucumber|zucchini|melon|chayote|cucurbit/.test(key)) return 'cucurbit';
    if (/tomato|pepper|chili|jalapeno|habanero|eggplant|okra|tomatillo|solan/.test(key)) return 'nightshade';
    if (/carrot|radish|beet|potato|yam|turnip|parsnip|taro|cassava|jicama|root|salsify|lotus-root/.test(key)) return 'carrot-root';
    if (/onion|garlic|shallot|leek|chive|scallion|ramps|amaryllid/.test(key)) return 'allium';
    if (/pea|bean|lentil|chickpea|gram|lupin|peanut|fabaceae/.test(key)) return 'legume';
    if (/corn|maize|millet|quinoa|amaranth|buckwheat|sorghum|teff|chia|rice|sesame|hemp|poaceae/.test(key)) return 'grain';
    return 'leafy';
  }

  if (category === 'fruits') {
    if (/orange|lemon|lime|mandarin|tangerine|citrus|kumquat|yuzu|pomelo|bergamot|grapefruit|citron|sudachi|rutaceae/.test(key)) return 'citrus';
    if (/berry|currant|grape|elder|aronia|huckle|lingon|cloud|goose|cherry|mulberry|jamun|ericaceae|grossular/.test(key)) return 'berry';
    if (/watermelon|melon|cantaloupe|honeydew|casaba|crenshaw|galia/.test(key)) return 'melon';
    if (/apple|pear|peach|plum|apricot|nectarine|quince|persimmon|medlar|rosaceae/.test(key)) return 'pome-stone';
    return 'tropical-fruit';
  }

  if (category === 'flowers') {
    if (/lavender|lilac|hyacinth|salvia|delphinium|larkspur|foxglove|lupine|orchid|iris|gladiolus|snapdragon|veronica|allium/.test(key)) return 'flower-spike';
    if (/sunflower|daisy|marigold|calendula|chamomile|zinnia|dahlia|cosmos|aster|chrysanthemum|coreopsis|rudbeckia|coneflower|safflower|asteraceae/.test(key)) return 'flower-daisy';
    return 'flower-cup';
  }

  // medicinal
  if (/turmeric|ginger|ashwagandha|ginseng|root|licorice|astragalus|rhodiola|dandelion|burdock|valerian|shatavari|maca|vetiver/.test(key)) return 'med-root';
  if (/seed|fennel|fenugreek|cumin|ajwain|coriander|kalonji|cardamom|mustard|flax|chia|psyllium|pepper|sesame|hemp|nutmeg/.test(key)) return 'med-seed';
  if (/flower|chamomile|calendula|lavender|hibiscus|rose|jasmine|saffron|arnica|elderflower/.test(key)) return 'flower-cup';
  return 'med-herb';
}

export function BotanicalIllustration({
  plantId,
  category,
  accent,
  family = '',
  className = '',
}: BotanicalIllustrationProps) {
  const hash = hashId(plantId);
  const motif = resolveMotif(plantId, category, family);
  const tilt = (hash % 13) - 6;

  const renderMotif = () => {
    switch (motif) {
      case 'cucurbit':
        return (
          <g transform={`rotate(${tilt} 60 58)`}>
            <ellipse cx="60" cy="64" rx="27" ry="21" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="2" />
            <ellipse cx="60" cy="64" rx="16" ry="21" fill="none" stroke={accent} strokeWidth="1.5" />
            <ellipse cx="60" cy="64" rx="6" ry="21" fill="none" stroke={accent} strokeWidth="1.3" />
            <path d="M58 43 C58 33, 66 28, 70 30" fill="none" stroke="#1B4332" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="95" cy="76" rx="3.5" ry="6" transform="rotate(-20 95 76)" fill="#1B4332" fillOpacity="0.24" stroke="#1B4332" strokeWidth="1.1" />
          </g>
        );
      case 'nightshade':
        return (
          <g transform={`rotate(${tilt} 60 58)`}>
            <circle cx="52" cy="66" r="18" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2" />
            <circle cx="76" cy="58" r="13" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.8" />
            <path d="M52 48 L47 41 M52 48 L57 41 M52 48 L52 38" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
            <path d="M52 38 Q65 30 76 45" fill="none" stroke="#1B4332" strokeWidth="1.9" />
          </g>
        );
      case 'carrot-root':
        return (
          <g transform={`rotate(${tilt} 60 58)`}>
            <path d="M48 42 L72 42 L60 92 Z" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
            <line x1="55" y1="54" x2="65" y2="54" stroke={accent} strokeWidth="1.2" opacity="0.6" />
            <line x1="57" y1="68" x2="63" y2="68" stroke={accent} strokeWidth="1.2" opacity="0.6" />
            <path d="M60 42 C53 30, 45 28, 41 22 M60 42 L60 20 M60 42 C67 30, 75 28, 79 22" fill="none" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'allium':
        return (
          <g>
            <path d="M60 36 C44 48, 40 72, 60 84 C80 72, 76 48, 60 36 Z" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="2" />
            <path d="M60 36 C54 52, 54 72, 60 84 M60 36 C66 52, 66 72, 60 84" fill="none" stroke={accent} strokeWidth="1.2" />
            <path d="M56 36 L52 18 M60 36 L60 15 M64 36 L68 18" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'legume':
        return (
          <g transform={`rotate(${tilt} 60 58)`}>
            <path d="M40 78 C38 56, 52 36, 78 28 C80 48, 66 72, 40 78 Z" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2" />
            <circle cx="51" cy="65" r="4" fill="#1B4332" fillOpacity="0.3" stroke="#1B4332" strokeWidth="1.2" />
            <circle cx="60" cy="54" r="4.2" fill="#1B4332" fillOpacity="0.3" stroke="#1B4332" strokeWidth="1.2" />
            <circle cx="69" cy="43" r="3.8" fill="#1B4332" fillOpacity="0.3" stroke="#1B4332" strokeWidth="1.2" />
          </g>
        );
      case 'grain':
        return (
          <g>
            <path d="M60 92 L60 24" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
            {[30, 40, 50, 60, 70].map((y, idx) => (
              <g key={y}>
                <ellipse cx="52" cy={y} rx="6" ry="3.5" transform={`rotate(-30 52 ${y})`} fill={accent} fillOpacity={0.22 + idx * 0.03} stroke={accent} strokeWidth="1.4" />
                <ellipse cx="68" cy={y + 3} rx="6" ry="3.5" transform={`rotate(30 68 ${y + 3})`} fill={accent} fillOpacity={0.22 + idx * 0.03} stroke={accent} strokeWidth="1.4" />
              </g>
            ))}
          </g>
        );
      case 'citrus':
        return (
          <g>
            <circle cx="60" cy="58" r="24" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="2" />
            <circle cx="60" cy="58" r="19" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="2 2" />
            {[0, 45, 90, 135].map((deg) => (
              <line key={deg} x1="60" y1="39" x2="60" y2="77" stroke={accent} strokeWidth="1.2" transform={`rotate(${deg} 60 58)`} />
            ))}
            <path d="M62 34 C68 25, 78 24, 80 30 C74 34, 66 36, 62 34 Z" fill="#1B4332" fillOpacity="0.25" stroke="#1B4332" strokeWidth="1.4" />
          </g>
        );
      case 'berry':
        return (
          <g>
            <path d="M60 24 L60 40 M60 32 L46 26 M60 32 L74 26" stroke="#1B4332" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="51" cy="52" r="9" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.8" />
            <circle cx="69" cy="52" r="9" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.8" />
            <circle cx="60" cy="66" r="10" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.8" />
            <circle cx="48" cy="69" r="7" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.6" />
            <circle cx="72" cy="69" r="7" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.6" />
          </g>
        );
      case 'melon':
        return (
          <g transform={`rotate(${tilt} 60 58)`}>
            <path d="M32 64 A28 24 0 0 0 88 64 Z" fill={accent} fillOpacity="0.22" stroke="#1B4332" strokeWidth="2.4" />
            <path d="M36 64 A24 20 0 0 0 84 64 Z" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.4" />
            <circle cx="51" cy="70" r="1.8" fill="#1B1E1B" />
            <circle cx="60" cy="73" r="1.8" fill="#1B1E1B" />
            <circle cx="69" cy="70" r="1.8" fill="#1B1E1B" />
          </g>
        );
      case 'pome-stone':
        return (
          <g>
            <path d="M60 38 C42 36, 36 56, 44 74 C50 86, 56 84, 60 80 C64 84, 70 86, 76 74 C84 56, 78 36, 60 38 Z" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2" />
            <path d="M60 38 C60 28, 66 23, 72 24" fill="none" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
            <path d="M62 30 C72 24, 80 28, 76 35 C70 36, 65 34, 62 30 Z" fill="#1B4332" fillOpacity="0.22" stroke="#1B4332" strokeWidth="1.4" />
          </g>
        );
      case 'tropical-fruit':
        return (
          <g transform={`rotate(${tilt} 60 58)`}>
            <path d="M46 42 C36 62, 46 84, 64 84 C78 84, 82 62, 70 42 C62 30, 52 30, 46 42 Z" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="2" />
            <path d="M58 32 L58 20 M58 26 C68 20, 78 24, 74 30" fill="none" stroke="#1B4332" strokeWidth="1.9" strokeLinecap="round" />
          </g>
        );
      case 'flower-daisy':
        return (
          <g>
            <line x1="60" y1="68" x2="60" y2="94" stroke="#1B4332" strokeWidth="2.2" strokeLinecap="round" />
            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
              <ellipse
                key={deg}
                cx="60"
                cy="36"
                rx="5"
                ry="14"
                transform={`rotate(${deg} 60 54)`}
                fill={accent}
                fillOpacity="0.18"
                stroke={accent}
                strokeWidth="1.3"
              />
            ))}
            <circle cx="60" cy="54" r="9.5" fill="#1B4332" fillOpacity="0.22" stroke="#1B4332" strokeWidth="1.8" />
          </g>
        );
      case 'flower-cup':
        return (
          <g>
            <line x1="60" y1="68" x2="60" y2="94" stroke="#1B4332" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M60 68 C40 66, 36 40, 48 32 C54 42, 58 44, 60 30 C62 44, 66 42, 72 32 C84 40, 80 66, 60 68 Z" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.8" />
            <path d="M60 80 C48 76, 45 68, 55 68 M60 84 C72 80, 75 72, 65 72" fill="none" stroke="#1B4332" strokeWidth="1.6" />
          </g>
        );
      case 'flower-spike':
        return (
          <g>
            <line x1="60" y1="92" x2="60" y2="22" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
            {[26, 36, 46, 56, 66].map((y) => (
              <g key={y}>
                <circle cx="54" cy={y} r="4.5" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.4" />
                <circle cx="66" cy={y + 3} r="4.5" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.4" />
              </g>
            ))}
          </g>
        );
      case 'med-root':
        return (
          <g transform={`rotate(${tilt} 60 58)`}>
            <path
              d="M35 66 C35 56, 47 54, 55 58 C61 46, 75 44, 81 54 C89 54, 93 66, 83 72 C73 76, 65 72, 57 76 C45 80, 35 74, 35 66 Z"
              fill={accent}
              fillOpacity="0.2"
              stroke={accent}
              strokeWidth="2"
            />
            <path d="M62 48 L62 24 M62 34 L74 26 M62 38 L50 30" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'med-seed':
        return (
          <g>
            <ellipse cx="48" cy="54" rx="7" ry="11" transform="rotate(-20 48 54)" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.7" />
            <ellipse cx="70" cy="50" rx="6.5" ry="10" transform="rotate(24 70 50)" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.7" />
            <ellipse cx="59" cy="70" rx="7.5" ry="11" transform="rotate(8 59 70)" fill="#1B4332" fillOpacity="0.2" stroke="#1B4332" strokeWidth="1.7" />
          </g>
        );
      case 'med-herb':
      case 'leafy':
      default:
        return (
          <g>
            <path d="M60 90 L60 30" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
            <path d="M60 72 C38 68, 34 48, 56 46 C58 56, 60 64, 60 72 Z" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.8" />
            <path d="M60 64 C82 60, 86 40, 64 38 C62 48, 60 56, 60 64 Z" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.8" />
            <path d="M60 44 C46 36, 48 22, 60 22 C72 22, 74 36, 60 44 Z" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.8" />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 120 112"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      <rect x="4" y="4" width="112" height="104" rx="8" fill="#F9F7F2" stroke="#E5E0D5" strokeWidth="1" />
      <circle cx="60" cy="56" r="34" fill="none" stroke="#E5E0D5" strokeWidth="0.8" strokeDasharray="2 3" />
      {renderMotif()}
    </svg>
  );
}
