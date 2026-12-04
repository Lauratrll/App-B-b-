import React from "react";
import Link from "next/link";
import type { ProtocoleGuide, SectionLibre } from "@/lib/content";
import { SourcesFiche } from "@/components/ui/sources-repliees";
import { GUIDE_MUTED, parseSituation } from "@/components/modules/guide-design";

// ----------------------------------------------------------------------------
// Composant d'affichage d'un protocole Guide-moi !
// Spec de référence : skills/CONSIGNES_CLAUDE_CODE_guide-moi.md
//
// Règles imposées par le spec :
//  - 8 blocs colorés, ordre figé
//  - Amorce avant le premier ":" en gras
//  - En-tête : partie 1 de `situation` en petites capitales (sous-titre),
//    puis `titre` = le principe de la solution (bascule du 26/08).
//    La partie 2 de `situation` n'est PAS réaffichée (déjà lue en page 2).
//  - Les `couleur_fond` / `couleur_texte` du JSON sont IGNORÉS — couleurs
//    pilotées par ce composant.
// ----------------------------------------------------------------------------

const C = {
  text: "#3A3228",
  cequisepasse: { bg: "#E8F0F2", accent: "#8FB4BC", label: "#3A5A64" },
  pourtoiparent: { bg: "#F8E0D8", accent: "#E0A48E", label: "#8A4030" },
  actionimm: { bg: "#F5D0C8", accent: "#D4604A", label: "#8A3020" },
  pourallerplus: { bg: "#F8DBC8", accent: "#DB936B", label: "#9A4F2A" },
  gestedoux: { bg: "#DCE9CF", accent: "#82A56A", label: "#3F5C2E" },
  principe: { bg: "#E8F0F2", accent: "#8A9E98", label: "#384E48" },
  erreurs: {
    bg: "#E4DDD6",
    accent: "#B4A89C",
    label: "#5A4A40",
    croix: "#D4604A",
  },
  cadre: {
    bg: "#EDE9E4",
    accent: "#D4604A",
    label: "#8A3020",
    textBody: "#5A4A40",
  },
};

/* Met en gras la partie avant le premier séparateur d'amorce.
 * Séparateurs reconnus : ":" et tiret cadratin "—" (le premier qui apparaît).
 * Le séparateur d'origine est conservé tel quel après l'amorce en gras. */
// Deux marques, deux usages, et rien d'autre (regles des 08 et 09/09/2026) :
//   *...*   -> italique, RESERVE a la citation d'une etude juste apres le chiffre
//              qu'elle appuie (« ..., *d'apres l'Inserm* »).
//   **...** -> gras, pour accentuer quelques mots dans un corps de texte.
// La ligne `source` ne sert qu'a la protection legale ; le credit se joue dans la phrase.
function Ital({ texte }: { texte: string }) {
  if (!texte.includes("*")) return <>{texte}</>;
  const parts = texte.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((seg, i) => {
        if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) {
          return (
            <strong key={i} style={{ fontWeight: 700 }}>
              {seg.slice(2, -2)}
            </strong>
          );
        }
        if (seg.startsWith("*") && seg.endsWith("*") && seg.length > 2) {
          return (
            <em key={i} style={{ fontStyle: "italic" }}>
              {seg.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={i}>{seg}</React.Fragment>;
      })}
    </>
  );
}

function LigneAvecAmorce({ texte }: { texte: string }) {
  const iColon = texte.indexOf(":");
  const iDash = texte.indexOf("—");
  const candidats = [iColon, iDash].filter((i) => i !== -1);
  if (candidats.length === 0) return <Ital texte={texte} />;
  const i = Math.min(...candidats);
  const sep = texte[i];
  return (
    <>
      <strong style={{ fontWeight: 700 }}>
        {texte.slice(0, i).trim()} {sep}
      </strong>
      <Ital texte={texte.slice(i + 1)} />
    </>
  );
}

const labelStyle = (color: string): React.CSSProperties => ({
  fontSize: 9,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: ".07em",
  color,
  marginBottom: 6,
});

function EncartSimple({
  label,
  color,
  accent,
  bg,
  italic,
  children,
}: {
  label: string;
  color: string;
  accent: string;
  bg: string;
  italic?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: bg,
        borderLeft: `3px solid ${accent}`,
        borderRadius: "0 12px 12px 0",
        padding: "11px 13px",
        marginBottom: 8,
      }}
    >
      <div style={labelStyle(color)}>{label}</div>
      <div
        style={{
          fontSize: 11,
          color,
          lineHeight: 1.55,
          fontStyle: italic ? "italic" : "normal",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function EncartEtapes({
  titre,
  etapes,
  theme,
  lien,
}: {
  titre: string;
  etapes: string[];
  theme: { bg: string; accent: string; label: string };
  lien?: { id: string; titre: string };
}) {
  return (
    <div
      style={{
        background: theme.bg,
        borderLeft: `3px solid ${theme.accent}`,
        borderRadius: "0 12px 12px 0",
        padding: "11px 13px",
        marginBottom: 8,
      }}
    >
      <div style={{ ...labelStyle(theme.label), marginBottom: 7 }}>{titre}</div>
      {etapes.map((step, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            gap: 6,
            alignItems: "flex-start",
            marginBottom: 5,
          }}
        >
          <div
            style={{
              width: 17,
              height: 17,
              borderRadius: "50%",
              fontSize: 9,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              marginTop: 1,
              background: theme.accent,
              color: "#FFFFFF",
            }}
          >
            {i + 1}
          </div>
          <div style={{ fontSize: 11, color: C.text, lineHeight: 1.5 }}>
            <LigneAvecAmorce texte={step} />
          </div>
        </div>
      ))}
      {lien ? (
        <Link
          href={`/reflexologie/${lien.id}`}
          style={{
            display: "block",
            textAlign: "center",
            background: theme.accent,
            color: "#FFFFFF",
            fontSize: 11,
            fontWeight: 700,
            borderRadius: 9,
            padding: "8px 12px",
            textDecoration: "none",
            marginTop: 8,
          }}
        >
          Ouvrir la séquence « {lien.titre} »
        </Link>
      ) : null}
    </div>
  );
}

// Cartes à mise en page libre : sections dans l'ordre du JSON, titres du JSON.
const THEMES_LIBRES: Record<
  SectionLibre["theme"],
  { bg: string; accent: string; label: string }
> = {
  intro: C.pourtoiparent,
  info: C.cequisepasse,
  action: C.actionimm,
  geste: C.gestedoux,
  parent: C.pourtoiparent,
  principe: C.principe,
  plusloin: C.pourallerplus,
  cadre: C.cadre,
};

function SectionsLibres({ sections }: { sections: SectionLibre[] }) {
  return (
    <>
      {sections.map((sec, i) => {
        // Section sans texte (ex. « Pour toi, parent » vidée) : pas de case.
        const aDuTexte = (sec.contenu ?? []).some((bloc) =>
          Array.isArray(bloc)
            ? bloc.some((li) => li && li.trim() !== "")
            : bloc && bloc.trim() !== "",
        );
        if (!aDuTexte) return null;
        const t = THEMES_LIBRES[sec.theme];
        const cadre = sec.theme === "cadre";
        return (
          <div
            key={i}
            style={{
              background: t.bg,
              ...(cadre
                ? { border: `1px solid ${t.accent}`, borderRadius: 10 }
                : {
                    borderLeft: `3px solid ${t.accent}`,
                    borderRadius: "0 12px 12px 0",
                  }),
              padding: "11px 13px",
              marginBottom: 8,
            }}
          >
            {sec.titre ? <div style={labelStyle(t.label)}>{sec.titre}</div> : null}
            {sec.contenu.map((bloc, j) =>
              Array.isArray(bloc) ? (
                // Puces en points colorés, de la couleur du bloc (comme le Sommeil).
                <ul key={j} style={{ margin: "2px 0 6px", padding: 0, listStyle: "none" }}>
                  {bloc.map((li, k) => (
                    <li
                      key={k}
                      style={{ display: "flex", gap: 7, alignItems: "flex-start", marginBottom: 5 }}
                    >
                      <span
                        aria-hidden
                        style={{ color: t.accent, fontWeight: 700, lineHeight: 1.55, fontSize: 11, flexShrink: 0 }}
                      >
                        •
                      </span>
                      <span style={{ fontSize: 11, color: cadre ? C.cadre.textBody : C.text, lineHeight: 1.55 }}>
                        <Ital texte={li} />
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div
                  key={j}
                  style={{
                    fontSize: 11,
                    color: cadre ? C.cadre.textBody : C.text,
                    lineHeight: 1.55,
                    marginBottom: 6,
                  }}
                >
                  <Ital texte={bloc} />
                </div>
              ),
            )}
          </div>
        );
      })}
    </>
  );
}

export function ProtocoleView({ protocole }: { protocole: ProtocoleGuide }) {
  const p = protocole;
  return (
    <div style={{ padding: "14px 16px 80px" }}>
      {/* Sous-titre = partie 1 de `situation` : le parent retrouve d'un coup
          d'oeil la situation sur laquelle il vient de cliquer. */}
      <div
        style={{
          fontSize: 10,
          color: GUIDE_MUTED,
          letterSpacing: ".08em",
          textTransform: "uppercase",
          fontWeight: 600,
          lineHeight: 1.3,
          margin: "0 0 6px",
        }}
      >
        {parseSituation(p.situation).firstPart}
      </div>

      {/* Titre = le principe de la solution */}
      <h1
        style={{
          fontSize: 17,
          fontWeight: 600,
          color: C.text,
          lineHeight: 1.25,
          margin: "0 0 14px",
          fontFamily: "Georgia, serif",
        }}
      >
        {p.titre}
      </h1>

      {p.sections ? (
        <SectionsLibres sections={p.sections} />
      ) : (
        <>
      {/* 1. Ce qui se passe */}
      <EncartSimple
        label="Ce qui se passe"
        color={C.cequisepasse.label}
        bg={C.cequisepasse.bg}
        accent={C.cequisepasse.accent}
      >
        <Ital texte={p.explication} />
      </EncartSimple>

      {/* 2. Pour toi, parent (facultatif) */}
      {p.ancrage && p.ancrage.trim() !== "" && (
      <EncartSimple
        label="Pour toi, parent"
        color={C.pourtoiparent.label}
        bg={C.pourtoiparent.bg}
        accent={C.pourtoiparent.accent}
        italic
      >
        {p.ancrage}
      </EncartSimple>
      )}

      {/* 3. Action immédiate */}
      <EncartEtapes
        titre={p.action_immediate.titre}
        etapes={p.action_immediate.etapes}
        theme={C.actionimm}
      />

      {/* 4. Pour aller plus loin (facultatif) */}
      {p.pour_aller_plus_loin && p.pour_aller_plus_loin.length > 0 && (
      <div
        style={{
          background: C.pourallerplus.bg,
          borderLeft: `3px solid ${C.pourallerplus.accent}`,
          borderRadius: "0 12px 12px 0",
          padding: "11px 13px",
          marginBottom: 8,
        }}
      >
        <div style={{ ...labelStyle(C.pourallerplus.label), marginBottom: 7 }}>
          Pour aller plus loin
        </div>
        {p.pour_aller_plus_loin.map((pt, i) => (
          <div
            key={i}
            style={{
              fontSize: 11,
              color: C.text,
              lineHeight: 1.5,
              marginBottom: 5,
            }}
          >
            <LigneAvecAmorce texte={pt} />
          </div>
        ))}
      </div>
      )}

      {/* 5. Geste doux (facultatif) */}
      {p.geste_doux && (p.geste_doux.etapes?.length > 0 || p.geste_doux.lien_reflexologie) && (
      <EncartEtapes
        titre={p.geste_doux.titre}
        etapes={p.geste_doux.etapes}
        theme={C.gestedoux}
        lien={p.geste_doux.lien_reflexologie}
      />
      )}

      {/* 6. Principe à retenir */}
      <EncartSimple
        label="Principe à retenir"
        color={C.principe.label}
        bg={C.principe.bg}
        accent={C.principe.accent}
      >
        <Ital texte={p.principe} />
      </EncartSimple>

      {/* 7. Erreurs à éviter (facultatif) */}
      {p.erreurs_a_eviter && p.erreurs_a_eviter.length > 0 && (
      <div
        style={{
          background: C.erreurs.bg,
          borderLeft: `3px solid ${C.erreurs.accent}`,
          borderRadius: "0 12px 12px 0",
          padding: "11px 13px",
          marginBottom: 8,
        }}
      >
        <div style={{ ...labelStyle(C.erreurs.label), marginBottom: 7 }}>
          Erreurs à éviter
        </div>
        {p.erreurs_a_eviter.map((err, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 7,
              alignItems: "flex-start",
              marginBottom: 5,
            }}
          >
            <span
              style={{
                color: C.erreurs.croix,
                fontWeight: 700,
                fontSize: 12,
                lineHeight: 1.4,
                flexShrink: 0,
              }}
            >
              ✕
            </span>
            <div
              style={{
                fontSize: 11,
                color: C.erreurs.label,
                lineHeight: 1.5,
              }}
            >
              {err}
            </div>
          </div>
        ))}
      </div>
      )}

      {/* 8. Cadre de sécurité — cadre rouge complet */}
      <div
        style={{
          background: C.cadre.bg,
          border: `1px solid ${C.cadre.accent}`,
          borderRadius: 10,
          padding: "11px 13px",
          marginBottom: 0,
        }}
      >
        <div style={labelStyle(C.cadre.label)}>Cadre de sécurité</div>
        <div
          style={{
            fontSize: 11,
            color: C.cadre.textBody,
            lineHeight: 1.55,
          }}
        >
          {p.consulter_si}
        </div>
      </div>

        </>
      )}

      {/* 9. Sources : lien souligné, références repliées (30/11) */}
      {p.source && (
        <div
          style={{
            marginTop: 10,
            paddingTop: 8,
            borderTop: "0.5px solid #E4DDD6",
          }}
        >
          <SourcesFiche texte={p.source} />
        </div>
      )}
    </div>
  );
}
