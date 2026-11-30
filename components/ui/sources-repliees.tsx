"use client";

// Les sources, dans toute l'app (Laura, 30/11/2026) : un lien « Sources »
// souligné, qui ouvre et referme la liste des références. Même composant pour
// Sommeil, Gestes d'apaisement, Guide-moi, Prends soin de toi et S.O.S.

import { useState, type ReactNode } from "react";
import { decouperSources } from "@/lib/sources";

export function SourcesRepliees({ entrees }: { entrees: ReactNode[] }) {
  const [open, setOpen] = useState(false);
  if (entrees.length === 0) return null;
  return (
    <div style={{ margin: "4px 0 10px" }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        style={{
          all: "unset",
          cursor: "pointer",
          fontSize: 10,
          fontWeight: 600,
          color: "#8A9E98",
          textDecoration: "underline",
        }}
      >
        {open ? "Masquer les sources" : "Sources"}
      </button>
      {open ? (
        <div style={{ fontSize: 10, color: "#6E7B72", lineHeight: 1.5, marginTop: 5 }}>
          {entrees.map((e, i) => (
            <div key={i} style={{ marginBottom: 3 }}>
              {e}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** À partir d'une ligne de fiche : « Source : … ; … ». */
export function SourcesFiche({ texte }: { texte: string }) {
  return <SourcesRepliees entrees={decouperSources(texte)} />;
}
