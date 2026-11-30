"use client";

// Mesure d'audience Vercel (Laura, 18/11/2026) : globale et anonyme, sans
// cookie, jamais reliée à un compte. Les visites des admins ne sont pas
// comptées : dès qu'un admin ouvre l'app, son appareil est marqué (stockage
// local du navigateur) et plus rien n'est envoyé depuis cet appareil, même
// sur les pages de connexion.

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";

const CLE_SANS_MESURE = "beserene_sans_mesure";

// L'accueil n'est pas compté : passage obligé, pas un contenu (Laura, 30/11/2026).
const PAGES_NON_COMPTEES = new Set(["/dashboard"]);

function pageNonComptee(url: string): boolean {
  try {
    const chemin = new URL(url, window.location.origin).pathname;
    return PAGES_NON_COMPTEES.has(chemin.replace(/\/+$/, ""));
  } catch {
    return false;
  }
}

function appareilExclu(): boolean {
  try {
    return window.localStorage.getItem(CLE_SANS_MESURE) === "1";
  } catch {
    return false;
  }
}

export function MesureAudience() {
  return (
    <Analytics
      beforeSend={(event) =>
        appareilExclu() || pageNonComptee(event.url) ? null : event
      }
    />
  );
}

// Rendu seulement pour les admins (app/(app)/layout.tsx).
export function ExclureAppareilDeLaMesure() {
  useEffect(() => {
    try {
      window.localStorage.setItem(CLE_SANS_MESURE, "1");
    } catch {
      // Stockage bloqué (navigation privée) : rien à faire.
    }
  }, []);
  return null;
}
