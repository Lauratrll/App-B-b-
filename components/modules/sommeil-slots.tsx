"use client";

import type React from "react";
import Link from "next/link";
import type { SommeilMois, SommeilPartie } from "@/lib/sommeil";
import type { Genre } from "@/lib/auth";
import { LuneEtoile, TEXT, labelStyle, personaliser } from "@/components/modules/coucher-view";
import { NavBack } from "@/components/ui/nav-context";
import { teinteAuDessus } from "@/lib/couleurs";
import { ReperesCles } from "@/components/modules/sommeil-reperes";
import {
  Blocs,
  Inline,
  Sources,
  THEME_SLOT,
  THEME_DEFAUT,
  TitreSection,
  Volet,
  type ThemeVolet,
} from "@/components/modules/sommeil-view";

// ----------------------------------------------------------------------------
// Sommeil en slots (pilote tranche M2-M5, 28/10).
// Page 1 : une carte par slot, dans l'ordre du JSON, deux par ligne : chaque
// ligne est un groupe de deux slots et porte sa couleur (pas de titre de
// groupe). Un clic ouvre le slot (/coucher?slot=…) ; le Retour de la barre du
// bas ramène à la grille.
// ----------------------------------------------------------------------------

const PLAYFAIR = "var(--font-playfair), Georgia, serif";
const EUCAL = "#8A9E98";
const SOUS_TITRE_THEME = "Ce qu'on travaille en ce moment";

// 29/10 : soleil levant (jaune, orangé doux) pour repères / comprendre, ciel en bleus pour le milieu,
// soleil couchant (rouge-violet doux) pour mon rituel / thème du mois.
// Couleur de la carte, par groupe de slots (même groupe = même couleur).
const CARTE: Record<string, string> = {
  "reperes-cles": "#DCDDBB",
  "comprendre-son-sommeil": "#C7E1CA",
  "journee-et-siestes": "#CEE4E8",
  "fin-de-journee": "#B6D6DD",
  endormissement: "#9EC9D1",
  "reveils-nocturnes": "#89BDC8",
  "mon-rituel": "#CDC2D6",
  "theme-du-mois": "#DAC3D3",
};

// Slots qui changent chaque mois : pas de tranche d'âge affichée.
const MENSUELS = new Set(["reperes-cles", "comprendre-son-sommeil", "mon-rituel", "theme-du-mois"]);

// Tranche d'âge : « 2 à 5 mois » (cartes et pages des slots, Laura 29/10).
const ageCarte = (s: SommeilMois) =>
  s.tranche ? `${s.tranche.debut} à ${s.tranche.fin} mois` : `${s.mois} mois`;

// « M3 · Un sommeil qui se réorganise » → « Un sommeil qui se réorganise » :
// on n'affiche qu'un mois à la fois, le repère « M3 » est inutile à l'écran.
const sansMois = (titre: string | null) =>
  titre ? titre.replace(/^M\d+\s*·\s*/, "") : titre;

// 29/10 : couleurs des blocs FIXES par rôle dans l'argumentaire, quel que soit le slot
// (même logique que les protocoles de Guide-moi, protocole-view.tsx) :
//   ce qui se passe = observation / explication · action = quoi faire · co-parent · cadre de sécurité.
const OBSERVATION: ThemeVolet = { bg: "#E8F0F2", accent: "#8FB4BC", label: "#3A5A64" };
const ACTION: ThemeVolet = { bg: "#F8E4D4", accent: "#DB936B", label: "#9A4F2A" };
const CO_PARENT: ThemeVolet = { bg: "#DDF1EC", accent: "#7CC4B4", label: "#1F5E52" };
// 04/11 : Réveils nocturnes — trois parties qui se détachent, couleurs Guide-moi.
const CAUSES_MEDICALES: ThemeVolet = { bg: "#DBD7EA", accent: "#BBB4D1", label: "#46405A" }; // violet « parent submergé »
const POUR_TOI_PARENT: ThemeVolet = { bg: "#F8E0D8", accent: "#E0A48E", label: "#8A4030" }; // « pour toi parent »
const ACTION_IMMEDIATE: ThemeVolet = { bg: "#F5D0C8", accent: "#D4604A", label: "#8A3020" }; // rouge « action immédiate »
const GESTE_DOUX: ThemeVolet = { bg: "#DCE9CF", accent: "#82A56A", label: "#3F5C2E" }; // vert « geste doux »
const CADRE = { bg: "#EDE9E4", accent: "#D4604A", label: "#8A3020", texte: "#5A4A40" };

// 04/11 : Comprendre son sommeil — bleu (observation), orange-beige (de l'intérieur / apprentissages),
// « pour toi parent » (ce que ça veut dire, bouleversement, et toi), vert « geste doux » (besoins de bébé).
const voletTheme = (partieId: string, base: ThemeVolet, titre: string | null): ThemeVolet => {
  if (partieId !== "comprendre-son-sommeil") return base;
  const ti = (titre ?? "").replace(/^M\d+\s*·\s*/, "");
  if (/^(et toi|ce que ça veut dire|un bouleversement)/i.test(ti)) return POUR_TOI_PARENT;
  if (/^(si les pensées noires)/i.test(ti)) return POUR_TOI_PARENT;
  if (/^(ce que tu vas|m\d+\s*·)/i.test(titre ?? "")) return OBSERVATION;
  return base;
};

const estCoParent = (s: SommeilPartie["sections"][number]) =>
  /co-parent|relais|partager les nuits/i.test(s.titre ?? "");
const estCadre = (s: SommeilPartie["sections"][number]) =>
  /^(quand consulter)$/i.test(s.titre ?? "");
const estAction = (s: SommeilPartie["sections"][number]) =>
  /redescendre|le coucher|façons de s'endormir|chemin vers|que regarder|ses siestes|premier rituel|besoins|la pose|rythme|tes gestes|cette semaine|dans cet ordre|demande-toi|diversifier ses conditions/i.test(
    s.titre ?? "",
  );
// 04/11 : Journée et siestes — une couleur Guide-moi par grande partie.
const roleTheme = (s: SommeilPartie["sections"][number], partieId = ""): ThemeVolet => {
  const ti = s.titre ?? "";
  if (/causes médicales|^ses signaux de fatigue/i.test(ti)) return CAUSES_MEDICALES; // violet « parent submergé »
  if (/prenez soin de vous|^toi aussi, tu as besoin/i.test(ti)) return POUR_TOI_PARENT;
  if (/^à noter cette semaine|^des repères à mettre en place/i.test(ti)) return ACTION_IMMEDIATE;
  if (/^ses siestes/i.test(ti)) return GESTE_DOUX;
  if (partieId === "endormissement" && /^le relais du co-parent/i.test(ti)) return POUR_TOI_PARENT;
  if (partieId === "mon-rituel") {
    if (/^la pose/i.test(ti)) return GESTE_DOUX;
    if (/^la place du co-parent/i.test(ti)) return POUR_TOI_PARENT;
    if (/rituel|^des repères|^un geste de fin|^un temps calme/i.test(ti)) return OBSERVATION; // 1re section : « ce qui se passe »
  }
  if (partieId === "fin-de-journee" && /^le coucher$/i.test(ti)) return GESTE_DOUX;
  if (partieId === "fin-de-journee" && /^le relais du co-parent/i.test(ti)) return POUR_TOI_PARENT;
  if (/^ce dont (ton|votre) (bébé|enfant)/i.test(ti)) return GESTE_DOUX;
  if (/^(son sommeil, de l'intérieur|ses apprentissages)/i.test(ti)) return ACTION;
  if (/^ce qu'on va analyser/i.test(ti)) return ACTION; // orange-beige, comme « demande-toi »
  return estCoParent(s) ? CO_PARENT : estAction(s) ? ACTION : OBSERVATION;
};

// 29/10 : un pictogramme par slot (traits simples, style infographie).
const SOL = (n: number) => (
  <>
    <circle cx="12" cy="12" r="3.6" />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return (
        <line key={i} x1={12 + 6.5 * Math.cos(a)} y1={12 + 6.5 * Math.sin(a)} x2={12 + n * Math.cos(a)} y2={12 + n * Math.sin(a)} />
      );
    })}
  </>
);
const PICTO_SLOT: Record<string, React.ReactNode> = {
  "reperes-cles": (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
  "comprendre-son-sommeil": (
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
  ),
  "journee-et-siestes": SOL(9),
  "fin-de-journee": <path d="M4 18h16M7 18a5 5 0 0 1 10 0M12 6v3M5.5 10.5l2 2M18.5 10.5l-2 2" />,
  endormissement: <path d="M17 15.5A7.5 7.5 0 0 1 9.5 8 7.5 7.5 0 1 0 17 15.5zM18 3.5v4M16 5.5h4" />,
  "reveils-nocturnes": (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  "mon-rituel": <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  "theme-du-mois": (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4" />
    </>
  ),
};

function SlotPicto({
  id,
  taille = 22,
  couleur = "#3A3228",
  epaisseur = 1.6,
}: {
  id: string;
  taille?: number;
  couleur?: string;
  epaisseur?: number;
}) {
  return (
    <svg
      width={taille}
      height={taille}
      viewBox="0 0 24 24"
      fill="none"
      stroke={couleur}
      strokeWidth={epaisseur}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {PICTO_SLOT[id] ?? PICTO_SLOT["reperes-cles"]}
    </svg>
  );
}

function Entete({
  titre,
  suite,
  sousTitre,
  petit,
  phrase,
  picto,
}: {
  /** null = pas de picto (Repères clés, 29/10). */
  picto?: React.ReactNode;
  titre: string;
  /** Suite du titre en majuscules, sur la même ligne : « Repères clés / 3 MOIS ». */
  suite?: string;
  sousTitre?: string;
  petit?: string;
  phrase?: string;
}) {
  return (
    <header style={{ textAlign: "center", marginBottom: picto === null && phrase ? 6 : 16 }}>
      {picto === null ? null : (picto ?? <LuneEtoile />)}
      <h1
        style={{
          fontFamily: PLAYFAIR,
          fontSize: 21,
          fontWeight: 600,
          color: TEXT,
          lineHeight: 1.2,
          margin: "6px 0 5px",
          textWrap: "balance",
        }}
      >
        {titre}
        {suite ? (
          <>
            {" / "}
            <span style={{ ...labelStyle, fontFamily: "Arial, Helvetica, sans-serif", fontSize: 13, color: TEXT, letterSpacing: ".08em" }}>
              {suite}
            </span>
          </>
        ) : null}
      </h1>
      {/* 29/10 : la tranche d'âge passe sous le titre. */}
      {petit ? (
        <div style={{ ...labelStyle, color: EUCAL, letterSpacing: ".15em", marginBottom: 2 }}>{petit}</div>
      ) : null}
      {sousTitre ? (
        <div style={{ ...labelStyle, color: EUCAL, letterSpacing: ".15em" }}>{sousTitre}</div>
      ) : null}
      {phrase ? (
        // 29/10 : la phrase prend la typo du sous-titre (capitales eucalyptus).
        <p style={{ ...labelStyle, color: EUCAL, letterSpacing: ".15em", lineHeight: 1.5, margin: "4px 0 0", textWrap: "balance" }}>{phrase}</p>
      ) : null}
    </header>
  );
}

function Grille({ sommeil }: { sommeil: SommeilMois }) {
  return (
    // 29/10 : grille centrée entre le haut de l'écran et la barre du bas (espaces égaux).
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "0 16px 8px" }}>
      <div aria-hidden style={{ flex: 1 }} />
      <Entete picto={null} titre="Sommeil & Endormissement" sousTitre="Rythmes et Rituels" />
      {/* 29/10 : mêmes cartes que la page 1 de Guide-moi (taille, rond, flèche à droite).
          La tranche d'âge suit le titre sur la même ligne : « Fin de journée / 2 À 5 MOIS ». */}
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "grid",
          gridTemplateColumns: "max-content",
          justifyContent: "center",
          gap: 10,
          maxWidth: "100%",
        }}
      >
        {sommeil.parties.map((pt) => (
          <li key={pt.id} style={{ display: "flex" }}>
            <Link
              prefetch
              href={`/coucher?slot=${pt.id}`}
              style={{
                background: CARTE[pt.id] ?? "#E4EEF0",
                borderRadius: 11,
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "11px 14px",
                width: "100%",
                textDecoration: "none",
              }}
            >
              <span
                aria-hidden
                style={{ width: 28, height: 28, borderRadius: "50%", background: teinteAuDessus(CARTE[pt.id] ?? "#E4EEF0"), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
              >
                <SlotPicto id={pt.id} taille={17} couleur={TEXT} />
              </span>
              <span
                style={{
                  flex: 1,
                  fontFamily: PLAYFAIR,
                  fontWeight: 600,
                  fontSize: 15,
                  color: TEXT,
                  letterSpacing: "-.01em",
                  whiteSpace: "nowrap",
                }}
              >
                {pt.titre}
                {MENSUELS.has(pt.id) ? null : (
                  <>
                    {" / "}
                    <span style={{ ...labelStyle, fontFamily: "Arial, Helvetica, sans-serif", fontSize: 10, color: TEXT, letterSpacing: ".08em" }}>
                      {ageCarte(sommeil)}
                    </span>
                  </>
                )}
              </span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={TEXT} strokeWidth="1.7" strokeLinecap="round" aria-hidden>
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden style={{ flex: 1 }} />
    </div>
  );
}

// Bandeau en haut de chaque partie, le temps de finaliser les textes (Laura, 21/11/2026).
// Pour le retirer partout : remplacer la phrase par `null`.
const BANDEAU_EN_COURS: string | null = "En cours de travail";

function BandeauEnCours() {
  if (!BANDEAU_EN_COURS) return null;
  return (
    <div
      role="status"
      style={{
        ...labelStyle,
        background: CADRE.bg,
        color: CADRE.label,
        borderRadius: 8,
        padding: "7px 10px",
        marginBottom: 8,
        textAlign: "center",
        flexShrink: 0,
      }}
    >
      {BANDEAU_EN_COURS}
    </div>
  );
}

function Slot({
  sommeil,
  partie,
  p,
}: {
  sommeil: SommeilMois;
  partie: SommeilPartie;
  p: (t?: string) => string;
}) {
  const theme = THEME_SLOT[partie.id] ?? THEME_DEFAUT;
  const estTheme = partie.id === "theme-du-mois";
  // Repères clés : page à part, qui tient sur un écran (infographie du 30/11).
  if (partie.id === "reperes-cles") return <ReperesCles sommeil={sommeil} />;
  return (
    <div style={{ padding: "4px 16px 80px" }}>
      <BandeauEnCours />
      <NavBack href="/coucher" label="Sommeil" />
      <Entete
        picto={
          // 29/10 : pas de rond autour du picto, juste la couleur du slot.
          <span style={{ display: "flex", justifyContent: "center" }}>
            <SlotPicto id={partie.id} taille={36} epaisseur={2} couleur={CARTE[partie.id] ?? theme.label} />
          </span>
        }
        titre={partie.titre}
        petit={MENSUELS.has(partie.id) && partie.id !== "comprendre-son-sommeil" ? undefined : ageCarte(sommeil)}
        sousTitre={estTheme ? SOUS_TITRE_THEME : undefined}
      />

      {partie.sections.map((s) => {
        if (estCadre(s)) {
          return (
            <div
              key={s.id}
              style={{
                background: CADRE.bg,
                border: `1px solid ${CADRE.accent}`,
                borderRadius: 10,
                padding: "11px 13px",
                margin: "14px 0 10px",
              }}
            >
              <div style={{ ...labelStyle, color: CADRE.label, marginBottom: 6 }}>{s.titre}</div>
              {s.volets.map((v, i) => (
                <Blocs key={i} blocs={v.blocs} p={p} color={CADRE.texte} accent={CADRE.accent} />
              ))}
              {s.sources ? <Sources texte={s.sources} p={p} /> : null}
            </div>
          );
        }
        const th = roleTheme(s, partie.id);
        return (
          <div key={s.id}>
            {/* Thème du mois : la section porte seulement le mois (« M3 »), déjà dans le titre. */}
            {estTheme ? null : <TitreSection titre={s.titre} color={th.label} grand />}
            {s.chapeau ? (
              <div style={{ fontSize: 11, color: th.label, marginBottom: 7 }}>
                <Inline texte={p(s.chapeau)} />
              </div>
            ) : null}
            {s.volets.map((v, i) => (
              <Volet
                key={i}
                volet={{ ...v, titre: sansMois(v.titre) }}
                p={p}
                theme={voletTheme(partie.id, th, v.titre)}
                majuscules
                numero={Number(v.titre?.match(/^(\d+)\./)?.[1]) || undefined}
              />
            ))}
            {s.sources ? <Sources texte={s.sources} p={p} /> : null}
          </div>
        );
      })}

      {partie.sources ? <Sources texte={partie.sources} p={p} /> : null}
    </div>
  );
}

export function SommeilSlots({
  sommeil,
  slot,
  babyName,
  genre,
}: {
  sommeil: SommeilMois;
  slot: string | null;
  babyName: string;
  genre: Genre | null;
}) {
  const p = (t?: string) => personaliser(t, babyName, genre).replaceAll("{prenom}", babyName);
  const partie = slot ? sommeil.parties.find((pt) => pt.id === slot) : undefined;
  return partie ? <Slot sommeil={sommeil} partie={partie} p={p} /> : <Grille sommeil={sommeil} />;
}
