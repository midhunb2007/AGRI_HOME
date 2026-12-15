import { PestVisualPlateVariant } from '../types/botany';

interface PestDiagnosticPlateProps {
  variant: PestVisualPlateVariant;
  title: string;
  className?: string;
}

export function PestDiagnosticPlate({
  variant,
  title,
  className = '',
}: PestDiagnosticPlateProps) {
  return (
    <div
      className={`relative w-full h-full bg-[#F5F2EA] flex items-center justify-center overflow-hidden ${className}`}
      role="img"
      aria-label={`${title} botanical pathology illustration`}
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="400" height="300" fill="#F5F2EA" />
        <rect
          x="12"
          y="12"
          width="376"
          height="276"
          rx="6"
          fill="none"
          stroke="#D6CEBE"
          strokeWidth="1"
        />

        {variant === 'blight-spots' && (
          <g>
            {/* Stem and compound tomato leaves */}
            <path
              d="M95 255 C120 205, 165 155, 225 90"
              fill="none"
              stroke="#4D6B4A"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M155 182 C110 175, 78 145, 74 115 C115 112, 148 135, 155 182 Z"
              fill="#6C8C5D"
              stroke="#2C4227"
              strokeWidth="1.5"
            />
            <path
              d="M178 150 C225 142, 268 165, 290 198 C242 208, 198 190, 178 150 Z"
              fill="#7A9A67"
              stroke="#2C4227"
              strokeWidth="1.5"
            />
            <path
              d="M210 110 C228 70, 268 55, 308 65 C295 105, 255 124, 210 110 Z"
              fill="#6C8C5D"
              stroke="#2C4227"
              strokeWidth="1.5"
            />
            {/* Yellow chlorotic halo + concentric dark target rings */}
            <circle cx="115" cy="144" r="19" fill="#E3C45B" opacity="0.85" />
            <circle cx="115" cy="144" r="12" fill="#5D3A1A" />
            <circle cx="115" cy="144" r="7.5" fill="none" stroke="#8F5E34" strokeWidth="1.2" />
            <circle cx="115" cy="144" r="3.5" fill="#3B230E" />

            <circle cx="240" cy="176" r="22" fill="#E3C45B" opacity="0.85" />
            <circle cx="240" cy="176" r="14" fill="#5D3A1A" />
            <circle cx="240" cy="176" r="9" fill="none" stroke="#8F5E34" strokeWidth="1.2" />
            <circle cx="240" cy="176" r="4" fill="#3B230E" />

            <circle cx="262" cy="87" r="14" fill="#E3C45B" opacity="0.8" />
            <circle cx="262" cy="87" r="8" fill="#5D3A1A" />
            <circle cx="262" cy="87" r="4" fill="none" stroke="#8F5E34" strokeWidth="1" />

            {/* Callout lines */}
            <line x1="115" y1="124" x2="115" y2="75" stroke="#70766F" strokeWidth="1" strokeDasharray="3 3" />
            <text x="58" y="65" fill="#1B1E1B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Chlorotic Halo
            </text>
            <line x1="252" y1="186" x2="292" y2="232" stroke="#70766F" strokeWidth="1" strokeDasharray="3 3" />
            <text x="228" y="248" fill="#1B1E1B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Concentric Rings
            </text>
          </g>
        )}

        {variant === 'root-rot' && (
          <g>
            {/* Soil horizon line */}
            <rect x="24" y="155" width="352" height="120" fill="#E6DEC8" opacity="0.65" />
            <line x1="24" y1="155" x2="376" y2="155" stroke="#8C7355" strokeWidth="1.5" />
            {/* Wilted stem and drooping leaves */}
            <path
              d="M200 155 L200 88"
              fill="none"
              stroke="#5A7247"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Constricted dark collar at soil line */}
            <ellipse cx="200" cy="155" rx="5.5" ry="12" fill="#3B2616" />
            <path
              d="M200 105 C172 108, 152 130, 145 148 C168 144, 185 128, 200 105 Z"
              fill="#9AA866"
              stroke="#4D534D"
              strokeWidth="1.2"
            />
            <path
              d="M200 105 C230 112, 248 134, 255 152 C232 146, 215 128, 200 105 Z"
              fill="#9AA866"
              stroke="#4D534D"
              strokeWidth="1.2"
            />
            {/* Decaying blackened roots */}
            <path
              d="M200 164 C188 192, 160 212, 138 242 M200 164 C198 202, 202 225, 195 256 M200 164 C216 196, 242 214, 265 245 M175 198 C158 205, 146 218, 132 222"
              fill="none"
              stroke="#40291A"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="165" cy="212" r="5" fill="#2A1A10" opacity="0.7" />
            <circle cx="228" cy="216" r="6" fill="#2A1A10" opacity="0.7" />

            <text x="42" y="144" fill="#4D534D" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Soil Line
            </text>
            <line x1="208" y1="155" x2="262" y2="138" stroke="#70766F" strokeWidth="1" strokeDasharray="3 3" />
            <text x="266" y="141" fill="#1B1E1B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Collar Decay
            </text>
            <text x="235" y="264" fill="#1B1E1B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Sloughing Cortex
            </text>
          </g>
        )}

        {variant === 'aphid-curl' && (
          <g>
            {/* Curled shoot & leaf */}
            <path
              d="M115 245 C140 190, 175 145, 205 110"
              fill="none"
              stroke="#4F7742"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M175 148 C128 135, 108 92, 145 78 C176 66, 212 96, 175 148 Z"
              fill="#7CA35F"
              stroke="#2C4227"
              strokeWidth="1.5"
            />
            {/* Curled distorted leaf */}
            <path
              d="M196 125 C235 92, 285 95, 290 132 C295 162, 250 175, 224 152 C245 145, 265 130, 252 118 C236 106, 212 118, 196 125 Z"
              fill="#8AB068"
              stroke="#2C4227"
              strokeWidth="1.5"
            />
            {/* Aphid cluster along vein */}
            {[
              [224, 125],
              [233, 128],
              [240, 122],
              [247, 130],
              [256, 126],
              [238, 136],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <ellipse cx={cx} cy={cy} rx="3.2" ry="2.2" fill="#2A4D1E" />
                <circle cx={cx + 2} cy={cy} r="1" fill="#1B1E1B" />
              </g>
            ))}
            {/* Sooty mold specks on lower leaf */}
            <path
              d="M152 186 C110 192, 85 222, 105 245 C135 256, 175 232, 152 186 Z"
              fill="#6B8E54"
              stroke="#2C4227"
              strokeWidth="1.5"
            />
            <ellipse cx="122" cy="222" rx="18" ry="12" fill="#252825" opacity="0.65" />
            <text x="218" y="82" fill="#1B1E1B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Leaf Puckering &amp; Colony
            </text>
            <text x="172" y="232" fill="#1B1E1B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Sooty Mold Film
            </text>
          </g>
        )}

        {variant === 'blossom-end-rot' && (
          <g>
            {/* Hanging tomato/pepper fruit silhouette */}
            <path
              d="M200 48 L200 72 M186 72 C194 64, 206 64, 214 72 M175 76 C190 68, 210 68, 225 76"
              fill="none"
              stroke="#2F5928"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M200 72 C142 72, 118 118, 124 172 C130 218, 162 246, 200 246 C238 246, 270 218, 276 172 C282 118, 258 72, 200 72 Z"
              fill="#C84B31"
              stroke="#7A2616"
              strokeWidth="1.5"
            />
            {/* Highlight */}
            <path
              d="M148 116 C140 138, 140 162, 148 182"
              fill="none"
              stroke="#E7826B"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Sunken leathery black blossom-end lesion */}
            <path
              d="M158 228 C172 244, 228 244, 242 228 C236 210, 218 202, 200 202 C182 202, 164 210, 158 228 Z"
              fill="#2B211D"
              stroke="#191310"
              strokeWidth="1.2"
            />
            <ellipse cx="200" cy="224" rx="28" ry="12" fill="#3D2E27" opacity="0.85" />
            <line x1="234" y1="224" x2="288" y2="224" stroke="#70766F" strokeWidth="1" strokeDasharray="3 3" />
            <text x="292" y="220" fill="#1B1E1B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Sunken Leathery
            </text>
            <text x="292" y="233" fill="#1B1E1B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Blossom End
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
