import type { ReactNode } from "react";

// Objets illustrés des « Repères clés » (Laura, 30/11/2026) : aplats, deux tons,
// sans visages ni effets. Dessinés autour de (0, 0), environ 100 x 92.
// Maquette d'origine : maquettes-sommeil/cases.mjs.

export const OBJETS_REPERES: Record<string, ReactNode> = {
  sommeil_24h: (
    <>
      <path d="M-40 -36 H40" stroke="#B98558" strokeWidth="6" strokeLinecap="round"/>
      <path d="M-40 -37.4 H40" stroke="#D9A878" strokeWidth="3.2" strokeLinecap="round"/>
      <path d="M2 -36V-12M-33 -36V0M33 -36V-16" stroke="#FFF4E3" strokeWidth="1.5"/>
      <g transform="translate(2 14) rotate(8)">
      <path d="M0 -27 A27 27 0 1 0 27 6 A23 23 0 0 1 0 -27Z" fill="#F5CF7A"/>
      <path d="M-9 -24 A27 27 0 0 0 25 12 A31 31 0 0 1 -9 -24Z" fill="#E6B457"/>
      </g>
      <path d="M-33.0 -1.0L-30.7 3.9L-25.4 4.5L-29.3 8.2L-28.3 13.5L-33.0 10.8L-37.7 13.5L-36.7 8.2L-40.6 4.5L-35.3 3.9Z" fill="#FFF4E3" stroke="#FFF4E3" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M33.0 -17.0L35.5 -11.5L41.6 -10.8L37.1 -6.7L38.3 -0.7L33.0 -3.7L27.7 -0.7L28.9 -6.7L24.4 -10.8L30.5 -11.5Z" fill="#F0A893" stroke="#F0A893" strokeWidth="2" strokeLinejoin="round"/>
    </>
  ),
  siestes: (
    <>
      <ellipse cx="4" cy="43" rx="42" ry="5" fill="rgba(38,44,66,.24)"/>
      <path d="M-34 -2 L-48 -20 L-54 -17" fill="none" stroke="#B98558" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M-36 0 H36 C36 20 22 27 0 27 C-22 27 -36 20 -36 0Z" fill="#E08E79"/>
      <path d="M-36 0 H36 C36 4 35.5 7 34.6 10 H-34.6 C-35.5 7 -36 4 -36 0Z" fill="#F0AD99"/>
      <path d="M4 0 V-34 A34 34 0 0 1 38 0Z" fill="#41698C"/>
      <path d="M4 -34 A34 34 0 0 1 38 0 H27 A26 34 0 0 0 4 -34Z" fill="#35587A"/>
      <path d="M4 0 L16 -31 M4 0 L31 -20" stroke="#6F95B5" strokeWidth="1.6"/>
      <path d="M-34 0 C-30 -9 -12 -10 -2 -2 L-2 0Z" fill="#FFF4E3"/>
      <path d="M-16 27 L-21 33 M16 27 L21 33" stroke="#B98558" strokeWidth="3.4"/>
      <circle cx="-22" cy="34" r="10" fill="#FFF4E3" stroke="#2E3A4A" strokeWidth="3"/>
      <path d="M-29 34H-15M-22 27V41" stroke="#2E3A4A" strokeWidth="1.5"/>
      <circle cx="-22" cy="34" r="2.4" fill="#2E3A4A"/>
      <circle cx="22" cy="34" r="10" fill="#FFF4E3" stroke="#2E3A4A" strokeWidth="3"/>
      <path d="M15 34H29M22 27V41" stroke="#2E3A4A" strokeWidth="1.5"/>
      <circle cx="22" cy="34" r="2.4" fill="#2E3A4A"/>
    </>
  ),
  duree_eveil_moyenne: (
    <>
      <rect x="-22" y="-32" width="58" height="72" rx="3" fill="rgba(38,44,66,.24)"/>
      <rect x="-30" y="-40" width="60" height="74" rx="3" fill="#FFF4E3"/>
      <rect x="-24" y="-34" width="48" height="62" fill="#B5D6E4"/>
      <clipPath id="reperes-vitre">
      <rect x="-24" y="-34" width="48" height="62"/>
      </clipPath>
      <g clipPath="url(#reperes-vitre)">
      <circle cx="2" cy="6" r="17" fill="#F5CF7A"/>
      <path d="M-24 8 C-12 -2 2 14 24 4 V30 H-24Z" fill="#9DBB8F"/>
      <path d="M-24 18 C-8 10 8 22 24 14 V30 H-24Z" fill="#7FA277"/>
      </g>
      <path d="M0 -34V28M-24 -6H24" stroke="#FFF4E3" strokeWidth="4"/>
      <path d="M-34 -42 H-12 C-13 -22 -20 -6 -32 2 C-35 -10 -35 -28 -34 -42Z" fill="#D9775F"/>
      <path d="M34 -42 H12 C13 -22 20 -6 32 2 C35 -10 35 -28 34 -42Z" fill="#D9775F"/>
      <path d="M-27 -40 C-27 -24 -28 -12 -31 -2 M-20 -40 C-21 -26 -24 -15 -29 -5 M27 -40 C27 -24 28 -12 31 -2 M20 -40 C21 -26 24 -15 29 -5" fill="none" stroke="#BC5F49" strokeWidth="1.5"/>
      <path d="M-40 -43H40" stroke="#B98558" strokeWidth="4.5" strokeLinecap="round"/>
      <rect x="-37" y="32" width="74" height="7" rx="2" fill="#D9A878"/>
      <rect x="-37" y="36.5" width="74" height="2.5" fill="#B98558"/>
      <path d="M11 22h15l-2.4 10h-10.2z" fill="#41698C"/>
      <path d="M18 22 C10 18 10 10 13 7 C18 10 19 16 18 22 C18 14 22 9 27 9 C28 15 24 20 18 22Z" fill="#4F7A55"/>
    </>
  ),
  cycle: (
    <>
      <ellipse cx="4" cy="30" rx="52" ry="4.5" fill="rgba(38,44,66,.24)"/>
      <path d="M46 18 C54 18 56 8 60 2" fill="none" stroke="#FFF4E3" strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="60" cy="0" r="3.4" fill="#D9775F"/>
      <path d="M-24 16h10M10 16h8" stroke="#2E3A4A" strokeWidth="2.4"/>
      <rect x="-52" y="9" width="30" height="11" rx="2.5" fill="#D9A878"/>
      <rect x="-52" y="16" width="30" height="4" rx="1.5" fill="#B98558"/>
      <rect x="-49" y="-5" width="12" height="14" rx="1.5" fill="#41698C"/>
      <path d="M-36 9 a6.5 8 0 0 1 13 0Z" fill="#F5CF7A"/>
      <rect x="-16" y="9" width="28" height="11" rx="2.5" fill="#D9A878"/>
      <rect x="-16" y="16" width="28" height="4" rx="1.5" fill="#B98558"/>
      <path d="M-13 9 L-2 -9 L9 9Z" fill="#7FA277"/>
      <path d="M17 20 V-17 H33 V-1 H42 Q48 -1 48 6 V20Z" fill="#D9775F"/>
      <path d="M17 14 H48 V20 H17Z" fill="#BC5F49"/>
      <rect x="13.5" y="-22" width="23" height="6" rx="2" fill="#41698C"/>
      <rect x="21" y="-12" width="8.5" height="9" rx="1.5" fill="#FFF4E3"/>
      <rect x="38" y="-12" width="6" height="11" fill="#2E3A4A"/>
      <rect x="36" y="-14" width="10" height="4" rx="1.5" fill="#2E3A4A"/>
      <circle cx="-45" cy="22" r="6.4" fill="#FFF4E3" stroke="#B98558" strokeWidth="2.6"/>
      <circle cx="-45" cy="22" r="1.8" fill="#B98558"/>
      <circle cx="-29" cy="22" r="6.4" fill="#FFF4E3" stroke="#B98558" strokeWidth="2.6"/>
      <circle cx="-29" cy="22" r="1.8" fill="#B98558"/>
      <circle cx="-10" cy="22" r="6.4" fill="#FFF4E3" stroke="#B98558" strokeWidth="2.6"/>
      <circle cx="-10" cy="22" r="1.8" fill="#B98558"/>
      <circle cx="6" cy="22" r="6.4" fill="#FFF4E3" stroke="#B98558" strokeWidth="2.6"/>
      <circle cx="6" cy="22" r="1.8" fill="#B98558"/>
      <circle cx="24" cy="22" r="6.4" fill="#FFF4E3" stroke="#B98558" strokeWidth="2.6"/>
      <circle cx="24" cy="22" r="1.8" fill="#B98558"/>
      <circle cx="41" cy="22" r="6.4" fill="#FFF4E3" stroke="#B98558" strokeWidth="2.6"/>
      <circle cx="41" cy="22" r="1.8" fill="#B98558"/>
    </>
  ),
  coucher: (
    <>
      <path d="M-13 -14 L-40 34 H26 L3 -14Z" fill="#FFE9AE" opacity=".5"/>
      <rect x="-38" y="32" width="76" height="8" rx="2" fill="#D9A878"/>
      <rect x="-38" y="37" width="76" height="3" fill="#B98558"/>
      <path d="M-30 40V47M30 40V47" stroke="#B98558" strokeWidth="5"/>
      <path d="M-17 32 C-17 23 7 23 7 32Z" fill="#41698C"/>
      <rect x="-7" y="-12" width="4" height="38" fill="#2E3A4A"/>
      <path d="M-17 -44 H7 L17 -12 H-27Z" fill="#F5CF7A"/>
      <path d="M-1 -44 H7 L17 -12 H5Z" fill="#E6B457"/>
      <path d="M-27 -12H17" stroke="#C9923C" strokeWidth="2.4"/>
      <path d="M12 -12 V2" stroke="#2E3A4A" strokeWidth="1.3"/>
      <circle cx="12" cy="3" r="2" fill="#2E3A4A"/>
      <rect x="10" y="24" width="27" height="8" rx="1.5" fill="#7FA277"/>
      <rect x="13" y="26" width="22" height="4" fill="#FFF4E3"/>
      <rect x="13" y="16" width="24" height="8" rx="1.5" fill="#B05B6B"/>
      <rect x="13" y="18" width="20" height="4" fill="#FFF4E3"/>
      <path d="M16 16 L24 4 L40 9 L37 16Z" fill="#41698C" />
      <path d="M18 15.4 L25 6 L38 10 L36 15.4Z" fill="#FFF4E3"/>
    </>
  ),
};
