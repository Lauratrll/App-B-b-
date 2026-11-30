"use client";

// Garantit qu'une page tient sur un écran, sans défiler (Laura, 30/11/2026) :
// mesure ce qui dépasse sur le téléphone réel (affichage agrandi, barre du
// navigateur…) et réduit le contenu juste ce qu'il faut. Ne fait rien si tout tient.

import { useLayoutEffect, useRef, type ReactNode } from "react";

const REDUCTION_MAX = 0.62;

export function TenirSurUnEcran({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ajuster = () => {
      el.style.removeProperty("zoom");
      let zoom = 1;
      // Le contenu se réduit, la place restante se mesure à nouveau : 4 passages suffisent.
      for (let i = 0; i < 4; i++) {
        const depasse = document.documentElement.scrollHeight - window.innerHeight;
        if (depasse <= 0) return;
        const hauteur = el.getBoundingClientRect().height;
        if (hauteur <= depasse) return;
        zoom = Math.max(REDUCTION_MAX, zoom * ((hauteur - depasse - 2) / hauteur));
        el.style.setProperty("zoom", String(zoom));
        if (zoom === REDUCTION_MAX) return;
      }
    };

    ajuster();
    window.addEventListener("resize", ajuster);
    window.addEventListener("orientationchange", ajuster);
    // Les polices changent la hauteur des textes une fois chargées.
    document.fonts?.ready.then(ajuster).catch(() => {});
    return () => {
      window.removeEventListener("resize", ajuster);
      window.removeEventListener("orientationchange", ajuster);
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
