import type { MetadataRoute } from "next";

// Manifest PWA — nom affiché sous l'icône sur l'écran d'accueil.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Parentalité consciente",
    short_name: "Parentalité",
    description:
      "Accompagnement de parentalité consciente pour les parents de bébés de 0 à 23 mois.",
    // Directement l'accueil (19/11/2026) : « / » ne fait que rediriger, un
    // aller-retour de plus au lancement. Sans session, l'accueil renvoie à /login.
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#FBF2E7",
    theme_color: "#DB936B",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      // Pastille (08/12/2026) : logo « le long fleuve Parental » sur fond bleu auréolé.
      // Version maskable : logo un peu plus petit, car Android peut découper l'icône en rond.
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
