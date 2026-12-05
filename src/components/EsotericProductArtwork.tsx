import React from 'react';
import { EsotericProductId } from '../types/alma';
import { ButterflyMotif, StarMotif } from './CelestialMotifs';

export function SkyAndSeaHorizonArt({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#BCA2D8]/60 bg-gradient-to-b from-[#E5D4F4] via-[#BCA2D8]/55 to-[#00483F] ${className}`}
      role="img"
      aria-label="Ilustração serena do céu lilás encontrando o mar verde petróleo com lua, estrelas e borboletas"
    >
      <svg
        viewBox="0 0 640 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8F5FA" />
            <stop offset="55%" stopColor="#E5D4F4" />
            <stop offset="100%" stopColor="#BCA2D8" />
          </linearGradient>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#005D52" />
            <stop offset="60%" stopColor="#00483F" />
            <stop offset="100%" stopColor="#00352E" />
          </linearGradient>
          <radialGradient id="horizonGlow" cx="50%" cy="62%" r="45%">
            <stop offset="0%" stopColor="#F8F5FA" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#E5D4F4" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky */}
        <rect width="640" height="150" fill="url(#skyGrad)" />
        <ellipse cx="320" cy="148" rx="220" ry="70" fill="url(#horizonGlow)" />

        {/* Soft Clouds */}
        <path
          d="M60 72 C85 52, 130 56, 152 72 C175 64, 210 70, 222 84 L48 84 Z"
          fill="#F8F5FA"
          fillOpacity="0.6"
        />
        <path
          d="M415 58 C442 40, 490 44, 514 60 C538 52, 574 60, 588 74 L402 74 Z"
          fill="#F8F5FA"
          fillOpacity="0.55"
        />

        {/* Crescent Moon & Stars */}
        <path
          d="M525 38 C514 42, 509 55, 514 66 C519 77, 532 82, 543 76 C532 76, 524 68, 523 57 C522 48, 524 42, 525 38 Z"
          fill="#6633A6"
          fillOpacity="0.55"
        />
        <path
          d="M124 34 L126.5 41.5 L134 44 L126.5 46.5 L124 54 L121.5 46.5 L114 44 L121.5 41.5 Z"
          fill="#6633A6"
          fillOpacity="0.55"
        />
        <path
          d="M320 26 L322 32 L328 34 L322 36 L320 42 L318 36 L312 34 L318 32 Z"
          fill="#6633A6"
          fillOpacity="0.65"
        />
        <path
          d="M448 86 L449.8 91 L455 92.8 L449.8 94.6 L448 100 L446.2 94.6 L441 92.8 L446.2 91 Z"
          fill="#6633A6"
          fillOpacity="0.45"
        />

        {/* Sea */}
        <rect y="146" width="640" height="94" fill="url(#seaGrad)" />
        {/* Calm light reflections on water */}
        <path
          d="M190 156 Q320 150 450 156"
          stroke="#E5D4F4"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M120 178 Q240 172 360 178 T540 176"
          stroke="#BCA2D8"
          strokeOpacity="0.35"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M80 202 Q200 195 330 202 T580 200"
          stroke="#E5D4F4"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M235 166 H405"
          stroke="#F8F5FA"
          strokeOpacity="0.35"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <div className="pointer-events-none absolute top-3 left-4 flex items-center gap-2 text-[#351047]/80">
        <ButterflyMotif className="h-5 w-5 text-[#6633A6]" />
        <StarMotif className="h-3 w-3 text-[#6633A6]/70" filled />
      </div>
    </div>
  );
}

export function EsotericProductIllustration({
  productId,
}: {
  productId: EsotericProductId;
}) {
  return (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F8F5FA] via-[#E5D4F4]/75 to-[#BCA2D8]/55 p-6">
      {/* Subtle decorative stars & halo */}
      <div
        aria-hidden="true"
        className="absolute h-28 w-28 rounded-full bg-[#F8F5FA]/70 blur-xl"
      />
      <StarMotif
        className="absolute top-3.5 right-4 h-3.5 w-3.5 text-[#6633A6]/45"
        filled
      />
      <ButterflyMotif className="absolute bottom-3 left-3.5 h-4 w-4 text-[#00483F]/45" />

      <svg
        viewBox="0 0 120 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-24 w-28 text-[#351047]"
        aria-hidden="true"
      >
        {productId === 'banhos' && (
          <g>
            {/* Bowl with botanical leaves and ripples */}
            <path
              d="M28 52 C28 73, 44 82, 60 82 C76 82, 92 73, 92 52 Z"
              fill="#E5D4F4"
              stroke="#6633A6"
              strokeWidth="2"
            />
            <ellipse
              cx="60"
              cy="52"
              rx="32"
              ry="7"
              fill="#00483F"
              fillOpacity="0.2"
              stroke="#6633A6"
              strokeWidth="1.8"
            />
            <path
              d="M46 49 C40 36, 46 24, 56 20 C58 31, 54 42, 46 49 Z"
              fill="#00483F"
              fillOpacity="0.3"
              stroke="#00483F"
              strokeWidth="1.6"
            />
            <path
              d="M64 49 C64 35, 72 24, 82 22 C80 34, 73 43, 64 49 Z"
              fill="#BCA2D8"
              fillOpacity="0.55"
              stroke="#6633A6"
              strokeWidth="1.6"
            />
            <path
              d="M42 86 Q60 91 78 86"
              stroke="#00483F"
              strokeOpacity="0.45"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        )}

        {productId === 'velas-intencionais' && (
          <g>
            {/* Glowing flame & pillar candle */}
            <path
              d="M60 14 C65 21, 67 27, 60 32 C53 27, 55 21, 60 14 Z"
              fill="#BCA2D8"
              stroke="#6633A6"
              strokeWidth="1.8"
            />
            <line
              x1="60"
              y1="32"
              x2="60"
              y2="38"
              stroke="#351047"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <rect
              x="44"
              y="38"
              width="32"
              height="44"
              rx="5"
              fill="#F8F5FA"
              stroke="#6633A6"
              strokeWidth="2"
            />
            <path
              d="M44 46 C50 50, 56 44, 62 48 C68 51, 72 46, 76 48"
              stroke="#BCA2D8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M62 59 C58 61, 56 65, 58 69 C60 72, 64 73, 67 71 C63 70, 61 67, 61 64 C61 62, 61.5 60, 62 59 Z"
              fill="#6633A6"
              fillOpacity="0.65"
            />
            <ellipse
              cx="60"
              cy="84"
              rx="26"
              ry="4.5"
              fill="#00483F"
              fillOpacity="0.22"
              stroke="#00483F"
              strokeWidth="1.6"
            />
          </g>
        )}

        {productId === 'incensos' && (
          <g>
            {/* Incense holder, stick, and rising curls */}
            <path
              d="M24 78 Q60 85 96 78"
              stroke="#00483F"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="34"
              y1="77"
              x2="78"
              y2="42"
              stroke="#6633A6"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="79" cy="41" r="2.5" fill="#6633A6" />
            <path
              d="M81 36 C86 29, 77 24, 83 17 C87 12, 83 8, 79 6"
              stroke="#6633A6"
              strokeOpacity="0.7"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M87 38 C93 32, 87 26, 92 19"
              stroke="#00483F"
              strokeOpacity="0.5"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {productId === 'essencias-perfumes' && (
          <g>
            {/* Apothecary glass flacon */}
            <rect
              x="53"
              y="18"
              width="14"
              height="10"
              rx="2"
              fill="#6633A6"
              fillOpacity="0.75"
            />
            <rect
              x="55"
              y="28"
              width="10"
              height="8"
              fill="#E5D4F4"
              stroke="#6633A6"
              strokeWidth="1.8"
            />
            <path
              d="M42 48 C42 39, 50 36, 60 36 C70 36, 78 39, 78 48 L82 72 C83 79, 77 84, 69 84 L51 84 C43 84, 37 79, 38 72 Z"
              fill="#F8F5FA"
              stroke="#6633A6"
              strokeWidth="2"
            />
            <path
              d="M43 60 L77 60 L79 72 C80 77, 75 81, 69 81 L51 81 C45 81, 40 77, 41 72 Z"
              fill="#BCA2D8"
              fillOpacity="0.55"
            />
            <circle cx="60" cy="54" r="5" stroke="#00483F" strokeWidth="1.5" />
          </g>
        )}

        {productId === 'sabonetes' && (
          <g>
            {/* Stacked handcrafted botanical soap bars */}
            <rect
              x="30"
              y="54"
              width="58"
              height="24"
              rx="7"
              fill="#E5D4F4"
              stroke="#6633A6"
              strokeWidth="2"
            />
            <rect
              x="36"
              y="32"
              width="50"
              height="22"
              rx="7"
              fill="#F8F5FA"
              stroke="#00483F"
              strokeWidth="2"
            />
            <line
              x1="56"
              y1="32"
              x2="56"
              y2="54"
              stroke="#6633A6"
              strokeWidth="1.8"
            />
            <path
              d="M56 32 C50 24, 43 24, 46 31 C49 33, 53 32, 56 32 Z"
              fill="#00483F"
              fillOpacity="0.3"
              stroke="#00483F"
              strokeWidth="1.5"
            />
            <path
              d="M56 32 C62 24, 69 24, 66 31 C63 33, 59 32, 56 32 Z"
              fill="#BCA2D8"
              fillOpacity="0.6"
              stroke="#6633A6"
              strokeWidth="1.5"
            />
          </g>
        )}

        {productId === 'sais-banho' && (
          <g>
            {/* Glass jar filled with crystalline mineral salts */}
            <rect
              x="46"
              y="22"
              width="28"
              height="9"
              rx="3"
              fill="#00483F"
              fillOpacity="0.75"
            />
            <rect
              x="40"
              y="31"
              width="40"
              height="52"
              rx="9"
              fill="#F8F5FA"
              stroke="#6633A6"
              strokeWidth="2"
            />
            <path
              d="M42 52 Q52 47 60 51 T78 50 L78 74 C78 78, 74 81, 70 81 L50 81 C46 81, 42 78, 42 74 Z"
              fill="#BCA2D8"
              fillOpacity="0.55"
            />
            <circle cx="52" cy="64" r="2.2" fill="#6633A6" fillOpacity="0.6" />
            <circle cx="65" cy="70" r="2.5" fill="#00483F" fillOpacity="0.5" />
            <circle cx="58" cy="58" r="1.8" fill="#F8F5FA" />
            <circle cx="70" cy="61" r="1.8" fill="#6633A6" fillOpacity="0.45" />
          </g>
        )}

        {productId === 'shampoos' && (
          <g>
            {/* Botanical apothecary pump/bottle */}
            <path
              d="M54 16 H68 M60 16 V26"
              stroke="#00483F"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect
              x="54"
              y="25"
              width="12"
              height="7"
              rx="2"
              fill="#6633A6"
            />
            <rect
              x="43"
              y="32"
              width="34"
              height="52"
              rx="9"
              fill="#F8F5FA"
              stroke="#6633A6"
              strokeWidth="2"
            />
            <rect
              x="48"
              y="46"
              width="24"
              height="24"
              rx="4"
              fill="#E5D4F4"
              stroke="#BCA2D8"
              strokeWidth="1.4"
            />
            <path
              d="M60 64 C55 59, 55 52, 60 49 C65 52, 65 59, 60 64 Z"
              fill="#00483F"
              fillOpacity="0.45"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
