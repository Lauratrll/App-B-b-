// ----------------------------------------------------------------------------
// Roue du sommeil sur 24 h (slot « Repères clés », pilote M2-M5, 28/10).
// Forme figée, sans heures écrites et sans calcul affiché : une infographie,
// pas un outil. Vraie horloge : minuit en haut, midi en bas, sens des
// aiguilles d'une montre. Nuit et siestes en deux couleurs, l'éveil est ce
// qui reste entre deux sommeils.
//
// Journées types reprises telles quelles des roues validées par Laura le
// 27/10 (docs/sommeil-schemas/sommeil_24h.html, SRC.refs « 2m » à « 5m »).
// Le bouton « Construire ma roue » viendra plus tard, ailleurs.
// ----------------------------------------------------------------------------

type Journee = { coucher: string; sommeils: [string, string][] };

const JOURNEES: Record<number, Journee> = {
  // 29/10 : 1 mois, repris tel quel de sommeil_24h.html (SRC.refs « 1m »). Pas de journée type à 0 mois.
  1: {
    coucher: "21:45",
    sommeils: [
      ["21:45", "00:00"],
      ["00:45", "03:00"],
      ["03:45", "05:45"],
      ["07:00", "08:30"],
      ["09:15", "11:00"],
      ["12:30", "14:30"],
      ["16:00", "18:15"],
      ["18:45", "21:00"],
    ],
  },
  2: {
    coucher: "20:45",
    sommeils: [
      ["20:45", "00:30"],
      ["01:15", "04:15"],
      ["04:55", "06:30"],
      ["07:45", "10:00"],
      ["11:15", "13:15"],
      ["14:30", "16:15"],
      ["17:30", "19:00"],
    ],
  },
  3: {
    coucher: "19:45",
    sommeils: [
      ["19:45", "00:45"],
      ["01:20", "06:30"],
      ["08:30", "10:30"],
      ["13:00", "15:00"],
      ["16:15", "17:30"],
    ],
  },
  4: {
    coucher: "19:45",
    sommeils: [
      ["19:45", "00:45"],
      ["01:20", "06:45"],
      ["08:45", "10:45"],
      ["13:00", "15:00"],
      ["16:30", "17:25"],
    ],
  },
  5: {
    coucher: "19:45",
    sommeils: [
      ["19:45", "00:30"],
      ["01:05", "07:00"],
      ["09:00", "11:00"],
      ["13:00", "15:00"],
      ["16:45", "17:20"],
    ],
  },
  // 29/10 : 6, 7 et 8 mois, repris tels quels de sommeil_24h.html (SRC.refs « 6m » à « 8m »).
  6: {
    coucher: "19:45",
    sommeils: [
      ["19:45", "00:30"],
      ["01:05", "07:00"],
      ["09:00", "11:00"],
      ["13:00", "15:00"],
      ["17:00", "17:30"],
    ],
  },
  7: {
    coucher: "19:45",
    sommeils: [
      ["19:45", "00:30"],
      ["01:05", "07:00"],
      ["09:00", "10:55"],
      ["13:15", "15:20"],
      ["17:00", "17:30"],
    ],
  },
  8: {
    coucher: "19:45",
    sommeils: [
      ["19:45", "00:45"],
      ["01:05", "06:45"],
      ["09:00", "10:50"],
      ["13:30", "15:45"],
      ["17:00", "17:20"],
    ],
  },
  // 29/10 : 9 à 23 mois, repris tels quels de sommeil_24h.html (SRC.refs « 9m » à « 23m »).
  9: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "06:30"],
      ["09:00", "10:45"],
      ["13:30", "15:50"],
    ],
  },
  10: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "06:30"],
      ["09:15", "10:45"],
      ["13:30", "15:50"],
    ],
  },
  11: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "06:30"],
      ["09:30", "10:45"],
      ["13:30", "15:50"],
    ],
  },
  12: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "06:30"],
      ["09:45", "10:55"],
      ["13:30", "15:50"],
    ],
  },
  13: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "06:30"],
      ["10:00", "10:55"],
      ["13:30", "15:50"],
    ],
  },
  14: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "06:45"],
      ["10:15", "10:55"],
      ["13:30", "15:50"],
    ],
  },
  15: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "06:45"],
      ["10:30", "11:05"],
      ["13:30", "15:50"],
    ],
  },
  16: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "06:45"],
      ["10:45", "11:20"],
      ["13:15", "15:35"],
    ],
  },
  17: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "06:45"],
      ["11:00", "11:30"],
      ["13:00", "15:20"],
    ],
  },
  18: {
    coucher: "19:00",
    sommeils: [
      ["19:00", "06:45"],
      ["12:30", "14:50"],
    ],
  },
  19: {
    coucher: "19:00",
    sommeils: [
      ["19:00", "06:45"],
      ["12:30", "14:45"],
    ],
  },
  20: {
    coucher: "19:00",
    sommeils: [
      ["19:00", "06:45"],
      ["12:30", "14:30"],
    ],
  },
  21: {
    coucher: "19:00",
    sommeils: [
      ["19:00", "06:45"],
      ["12:30", "14:25"],
    ],
  },
  22: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "07:00"],
      ["12:30", "14:20"],
    ],
  },
  23: {
    coucher: "19:30",
    sommeils: [
      ["19:30", "07:00"],
      ["12:30", "14:15"],
    ],
  },
};

export const COULEURS_ROUE = {
  nuit: "#3E6F89",
  sieste: "#8FB4BC",
  eveil: "#F3E1D3",
  coucher: "#D4604A",
};

// Cadran jour / nuit des Repères clés (Laura, 30/11/2026).
export const COULEURS_CADRAN = { nuit: "#41698C", sieste: "#86B0CB", eveil: "#FFF3DF" };

const minutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

// Sommeil de nuit : commence le soir (dès 19 h) ou avant 7 h du matin.
const estNuit = (debut: number) => debut >= 19 * 60 || debut < 7 * 60;

const C = 100;
const RO = 78;
const RI = 55;
const COIN = 2.5;

function point(r: number, f: number): string {
  const a = f * 2 * Math.PI;
  return `${(C + r * Math.sin(a)).toFixed(2)},${(C - r * Math.cos(a)).toFixed(2)}`;
}

// Segment aux coins arrondis : le tracé est rentré de COIN, le contour le rend à sa taille exacte.
function segment(f0: number, f1: number) {
  const ro = RO - COIN;
  const ri = RI + COIN;
  const p = (r: number) => COIN / r / (2 * Math.PI);
  const grand = f1 - f0 > 0.5 ? 1 : 0;
  return `M${point(ro, f0 + p(ro))} A${ro},${ro} 0 ${grand} 1 ${point(ro, f1 - p(ro))} L${point(ri, f1 - p(ri))} A${ri},${ri} 0 ${grand} 0 ${point(ri, f0 + p(ri))} Z`;
}

export function aUneRoue(mois: number) {
  return Boolean(JOURNEES[mois]);
}

export function RoueSommeil({ mois, taille }: { mois: number; taille: string }) {
  const j = JOURNEES[mois];
  if (!j) return null;
  const heure = (x: number, y: number, t: string, ancre: "start" | "middle" | "end") => (
    <text x={x} y={y} textAnchor={ancre} fontSize={12} fontWeight={700} fill="#4A5D6E">
      {t}
    </text>
  );
  return (
    <svg
      viewBox="-10 2 220 194"
      role="img"
      aria-label={`Éveil et sommeil sur 24 heures, journée type à ${mois} mois : la nuit et les siestes en bleu, l'éveil en clair.`}
      style={{ display: "block", width: taille, height: "auto", flexShrink: 0 }}
    >
      <defs>
        <clipPath id="cadran-disque">
          <circle cx={C} cy={C} r={43} />
        </clipPath>
      </defs>
      <circle cx={C} cy={C} r={RO + 2.5} fill="#FFFFFF" />
      <circle cx={C} cy={C} r={(RO + RI) / 2} fill="none" stroke={COULEURS_CADRAN.eveil} strokeWidth={RO - RI} />
      {j.sommeils.map(([a, b], i) => {
        const d = minutes(a);
        let f = minutes(b);
        if (f <= d) f += 1440;
        const couleur = estNuit(d) ? COULEURS_CADRAN.nuit : COULEURS_CADRAN.sieste;
        return (
          <path
            key={i}
            d={segment(d / 1440, f / 1440)}
            fill={couleur}
            stroke={couleur}
            strokeWidth={2 * COIN}
            strokeLinejoin="round"
          />
        );
      })}
      {/* Une graduation par heure, plus marquée à 0, 6, 12 et 18 h. */}
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          d={`M${point(46, i / 24)} L${point(i % 6 ? 48.5 : 51, i / 24)}`}
          stroke={i % 6 ? "#B9AFA4" : "#4A5D6E"}
          strokeWidth={i % 6 ? 1 : 1.8}
          strokeLinecap="round"
        />
      ))}
      {/* Au centre : la nuit en haut (minuit), le jour en bas (midi). */}
      <g clipPath="url(#cadran-disque)">
        <rect x={52} y={52} width={96} height={50} fill="#35587A" />
        <rect x={52} y={100} width={96} height={48} fill="#F8D9AE" />
        <path d="M97 63 A15 15 0 1 0 112 82 A13 13 0 0 1 97 63Z" fill="#F5CF7A" />
        <path d="M91 65 A15 15 0 0 0 110 85 A18 18 0 0 1 91 65Z" fill="#E6B457" />
        <circle cx={76} cy={82} r={1.7} fill="#FFF4E3" />
        <circle cx={120} cy={68} r={1.5} fill="#FFF4E3" />
        <circle cx={128} cy={84} r={1.9} fill="#FFF4E3" />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 45 + 22.5} 100 125)`}
            d="M100 109 V106"
            stroke="#E6A04C"
            strokeWidth={3}
            strokeLinecap="round"
          />
        ))}
        <circle cx={100} cy={125} r={12} fill="#F0B04F" />
        <path d="M100 113 A12 12 0 0 1 100 137 A16 16 0 0 0 100 113Z" fill="#E6A04C" />
        <path
          d="M48 109 V99 C53 92 63 92 67 98 C71 90 84 90 88 98 C92 93 101 93 105 99 C109 90 123 90 127 98 C132 92 142 93 152 100 V109 C144 104 136 104 131 108 C126 103 116 103 111 108 C105 104 95 104 90 108 C84 103 74 103 69 108 C63 104 55 104 48 109Z"
          fill="#FFF4E3"
        />
      </g>
      {heure(C, C - RO - 7, "0h", "middle")}
      {heure(C + RO + 7, C + 4, "6h", "start")}
      {heure(C, C + RO + 16, "12h", "middle")}
      {heure(C - RO - 7, C + 4, "18h", "end")}
    </svg>
  );
}

export function LegendeRoue() {
  const items: [string, string][] = [
    ["Nuit", COULEURS_CADRAN.nuit],
    ["Siestes", COULEURS_CADRAN.sieste],
    ["Éveil", COULEURS_CADRAN.eveil],
  ];
  return (
    <span style={{ display: "flex", justifyContent: "center", gap: 14 }}>
      {items.map(([nom, c]) => (
        <span key={nom} style={{ display: "inline-flex", alignItems: "center", gap: 4, whiteSpace: "nowrap" }}>
          <span
            aria-hidden
            style={{ width: 9, height: 9, borderRadius: "50%", background: c, boxShadow: "0 0 0 1px rgba(74,93,110,.25)" }}
          />
          {nom}
        </span>
      ))}
    </span>
  );
}
