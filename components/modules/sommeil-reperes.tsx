import type { CSSProperties } from "react";
import Link from "next/link";
import type { SommeilMois, SommeilReperes } from "@/lib/sommeil";
import { NavBack } from "@/components/ui/nav-context";
import { TenirSurUnEcran } from "@/components/ui/tenir-sur-un-ecran";
import { OBJETS_REPERES } from "@/components/modules/sommeil-reperes-objets";
import { LegendeRoue, RoueSommeil, aUneRoue } from "@/components/modules/sommeil-roue";

// ----------------------------------------------------------------------------
// Repères clés, infographie (Laura, 30/11/2026) : cinq cases alternées, une
// donnée et un objet par case, sur un fond de ciel. Pas de bandeau ici.
// TOUT TIENT SUR UN ÉCRAN : les tailles suivent la HAUTEUR du téléphone (dvh).
// ----------------------------------------------------------------------------

const PLAYFAIR = "var(--font-playfair), Georgia, serif";
// Près de la roue, au-dessus de sa légende ; les deux autres en bas (Laura, 30/11).
const PHRASE_ROUE = "Exemple d'une journée type, pas un objectif.";
const PHRASES_BAS = [
  "Il y a des petits et des gros dormeurs.",
  "Chaque bébé et chaque famille a son rythme.",
];

// Les cases descendent du bleu du soir à l'abricot : le ciel, en aplats.
const CASES: { cle: keyof SommeilReperes; nom: string; fond: string; encre: string }[] = [
  { cle: "sommeil_24h", nom: "Sommeil sur 24h", fond: "#4C7499", encre: "#FFFFFF" },
  { cle: "siestes", nom: "Siestes", fond: "#A9BEDC", encre: "#22374C" },
  { cle: "duree_eveil_moyenne", nom: "Fenêtre d'éveil", fond: "#C6B5D6", encre: "#33274A" },
  { cle: "cycle", nom: "Cycle de sommeil", fond: "#EDB9B3", encre: "#5A2A28" },
  { cle: "coucher", nom: "Coucher", fond: "#F5CFA4", encre: "#5A3517" },
];

const CAPITALES: CSSProperties = { fontWeight: 700, textTransform: "uppercase", letterSpacing: ".07em" };
const TEXTE = "clamp(9.5px, 1.42dvh, 12px)";

function Case({
  c,
  valeur,
  rang,
  dernier,
  hauteur,
}: {
  c: (typeof CASES)[number];
  valeur: string;
  rang: number;
  dernier: boolean;
  hauteur: string;
}) {
  const droite = rang % 2 === 0; // l'objet est à droite, au bout arrondi
  const long = valeur.length > 12;
  return (
    <li
      style={{
        position: "relative",
        zIndex: CASES.length - rang, // la pointe passe sur la case suivante
        height: hauteur,
        // Largeur proche des cartes de Guide-moi (Laura, 30/11).
        margin: droite ? "0 9% 0 17%" : "0 17% 0 9%",
        background: c.fond,
        color: c.encre,
        borderRadius: droite ? "0 999px 999px 0" : "999px 0 0 999px",
        display: "flex",
        flexDirection: droite ? "row" : "row-reverse",
        alignItems: "center",
      }}
    >
      <div
        style={{
          flex: 1,
          minWidth: 0,
          // En miroir : texte à gauche quand l'objet est à droite, et inversement (Laura, 30/11).
          textAlign: droite ? "left" : "right",
          padding: droite ? "0 0 0 7%" : "0 7% 0 0",
        }}
      >
        <div style={{ ...CAPITALES, fontSize: "clamp(9px, 1.25dvh, 10.5px)", lineHeight: 1.2 }}>{c.nom}</div>
        <div
          style={{
            fontFamily: PLAYFAIR,
            fontWeight: 700,
            fontVariantNumeric: "lining-nums",
            fontSize: long ? "clamp(16px, 2.6dvh, 23px)" : "clamp(19px, 3.2dvh, 28px)",
            lineHeight: 1.15,
            marginTop: "clamp(1px, .4dvh, 4px)",
            whiteSpace: "nowrap",
          }}
        >
          {valeur}
        </div>
      </div>
      <svg
        viewBox="-64 -50 130 100"
        aria-hidden
        style={{ height: "min(88%, 64px)", width: "auto", aspectRatio: "1.3", flexShrink: 0, margin: droite ? "0 4% 0 0" : "0 2% 0 3%" }}
      >
        {OBJETS_REPERES[c.cle]}
      </svg>
      {dernier ? null : (
        <svg
          viewBox="0 0 24 15"
          aria-hidden
          style={{ position: "absolute", top: "calc(100% - .5px)", [droite ? "right" : "left"]: "10.5%", width: "clamp(13px, 2.6dvh, 22px)", height: "clamp(7px, 1.55dvh, 13px)" }}
        >
          <path d={droite ? "M0 0H24L8 15Z" : "M0 0H24L16 15Z"} fill={c.fond} />
        </svg>
      )}
    </li>
  );
}

export function ReperesCles({ sommeil }: { sommeil: SommeilMois }) {
  const r = sommeil.reperes ?? {};
  const roue = aUneRoue(sommeil.mois);
  const cases = CASES.filter((c) => r[c.cle]);
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        // Le ciel va d'un bord à l'autre : on annule les marges du <main> (24, 20, 16 px).
        margin: "-24px -20px -16px",
        // En bas : les boutons ronds dépassent au-dessus de la barre.
        padding: "clamp(4px, 2.4dvh - 7px, 20px) 0 clamp(26px, 4dvh, 34px)",
        background: "linear-gradient(180deg, #D3E2EE 0%, #EBE4EE 55%, #FBEBDD 100%)",
      }}
    >
      <NavBack href="/coucher" label="Sommeil" />
      <TenirSurUnEcran>
      <h1
        style={{
          fontFamily: PLAYFAIR,
          fontSize: "clamp(18px, 2.8dvh, 25px)",
          fontWeight: 600,
          fontVariantNumeric: "lining-nums",
          color: "#3A3228",
          lineHeight: 1.15,
          textAlign: "center",
          margin: "0 0 clamp(2px, .9dvh, 8px)",
        }}
      >
        Repères clés à {sommeil.mois} mois
      </h1>

      {/* La roue, centrée (Laura, 30/11) : son titre au-dessus, la phrase puis la légende dessous. */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: "clamp(6px, 1.4dvh, 14px)",
          fontSize: TEXTE,
          lineHeight: 1.3,
          color: "#3F4E5C",
        }}
      >
        {roue ? (
          <>
            <div style={{ ...CAPITALES, fontSize: "clamp(8.5px, 1.15dvh, 10px)", marginBottom: "clamp(1px, .5dvh, 5px)" }}>
              Éveil / sommeil sur 24h
            </div>
            <RoueSommeil mois={sommeil.mois} taille="clamp(108px, 30dvh - 62px, 214px)" />
          </>
        ) : null}
        <p style={{ margin: roue ? "clamp(1px, .5dvh, 5px) 0 clamp(2px, .6dvh, 6px)" : 0, textAlign: "center" }}>{PHRASE_ROUE}</p>
        {roue ? <LegendeRoue /> : null}
      </div>

      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {cases.map((c, i) => (
          <Case
            key={c.cle}
            c={c}
            valeur={String(r[c.cle])}
            rang={i}
            dernier={i === cases.length - 1}
            hauteur={roue ? "clamp(37px, 9.4dvh - 16px, 78px)" : "clamp(50px, 12dvh - 16px, 94px)"}
          />
        ))}
      </ul>

      <ul
        style={{
          listStyle: "none",
          width: "fit-content",
          maxWidth: "92%",
          margin: "clamp(5px, 1.3dvh, 12px) auto 0",
          padding: 0,
          display: "grid",
          gap: "clamp(2px, .5dvh, 4px)",
          ...CAPITALES,
          fontSize: "clamp(7.5px, 1.07dvh, 9px)",
          letterSpacing: ".06em",
          lineHeight: 1.35,
          color: "#3F4E5C",
        }}
      >
        {PHRASES_BAS.map((ph) => (
          <li key={ph} style={{ display: "flex", gap: 7 }}>
            <span
              aria-hidden
              style={{ width: 4, height: 4, borderRadius: "50%", background: "#4C7499", flexShrink: 0, marginTop: ".52em" }}
            />
            <span>{ph}</span>
          </li>
        ))}
      </ul>

      {/* 06/11 : ouvre l'outil « Le rythme de bébé ». */}
      <Link
        href="/rythme"
        style={{
          display: "block",
          margin: "clamp(6px, 2.4dvh - 6px, 16px) 10% 0",
          borderRadius: 999,
          padding: "clamp(6px, 1.7dvh - 4px, 10px) 12px",
          background: "#FFFDF9",
          border: "1px solid #CFC3B4",
          color: "#3A3228",
          fontFamily: PLAYFAIR,
          fontSize: "clamp(13.5px, 1.85dvh, 15.5px)",
          fontWeight: 600,
          textAlign: "center",
          textDecoration: "none",
          whiteSpace: "nowrap",
        }}
      >
        Enregistrer le rythme de mon bébé
      </Link>
      </TenirSurUnEcran>
    </div>
  );
}
