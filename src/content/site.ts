// Single source of truth for prices, contact details and navigation.
// Bracketed values are placeholders: Filip must provide them. Never guess.
// Prices validated by Filip, December 2026. FDC is under the Belgian small-business VAT
// franchise (no TVA charged): prices are final. If turnover passes the threshold, TVA must
// be added and every "TVA non applicable" mention changed.

export const site = {
  name: "FDC",
  descriptor: "Studio web à Wavre",
  tagline: "Votre site, notre affaire.",
  // Override with NEXT_PUBLIC_SITE_URL (e.g. for a preview deployment).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fdc-webdesign.be",
  domain: "fdc-webdesign.be",
  locality: "Wavre",
  region: "Brabant wallon",
  areaServed: ["Brabant wallon", "Bruxelles"],
  email: "dudafilip@icloud.com",
  phone: "0488 82 58 06",
  phoneHref: "tel:+32488825806",
  postcode: "1300",
  // Enterprise (BCE) / TVA number: not attributed yet. null hides it in the footer and
  // shows "en cours d’attribution" on the legal pages.
  vat: null as string | null,
  launchSpots: 3,
} as const;

export const nav = [
  { href: "/realisations/", label: "Réalisations" },
  { href: "/offres/", label: "Offres" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/contact/", label: "Contact" },
] as const;

export const legalLinks = [
  { href: "/mentions-legales/", label: "Mentions légales" },
  { href: "/confidentialite/", label: "Confidentialité" },
  { href: "/conditions/", label: "Conditions générales" },
] as const;

// Two ways to pay, same plans:
// - "setup": one-off creation fee, then a lower monthly price, no minimum term.
// - "nosetup" (sans apport): no creation fee, higher monthly price, 12-month minimum, then month to month.
export const setupFee = 590;
export const minimumMonths = 12;

export type Plan = {
  id: "essentiel" | "pro" | "premium";
  name: string;
  price: { setup: number; nosetup: number }; // €/mois, final (TVA non applicable)
  pitch: string;
  features: string[];
  featured?: boolean;
};

/** Belgian formatting: 1 234 € with non-breaking spaces. */
export const eur = (n: number) => `${n.toLocaleString("fr-BE").replace(/\s/g, "\u00a0")}\u00a0€`;

export const plans: Plan[] = [
  {
    id: "essentiel",
    name: "Essentiel",
    price: { setup: 35, nosetup: 59 },
    pitch: "Une présence propre et rapide pour être trouvé.",
    features: ["Site vitrine jusqu’à 5 pages", "Hébergement & SSL inclus", "Mises à jour de sécurité", "1 modification par mois"],
  },
  {
    id: "pro",
    name: "Pro",
    price: { setup: 69, nosetup: 99 },
    pitch: "Le site qui fait sonner le téléphone.",
    features: [
      "Site jusqu’à 10 pages",
      "Hébergement & SSL inclus",
      "Référencement local (Google)",
      "Formulaire de demande de devis",
      "3 modifications par mois",
    ],
    featured: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: { setup: 119, nosetup: 149 },
    pitch: "Pour aller chercher plus de clients, chaque mois.",
    features: [
      "Pages illimitées",
      "Tout le plan Pro",
      "Pages locales par commune",
      "Rapport mensuel de visites",
      "5 modifications par mois",
    ],
  },
];

export const comparison: { label: string; values: [string, string, string] }[] = [
  { label: "Nombre de pages", values: ["5", "10", "Illimité"] },
  { label: "Hébergement & SSL", values: ["✓", "✓", "✓"] },
  { label: "Nom de domaine .be", values: ["✓", "✓", "✓"] },
  { label: "Mises à jour de sécurité", values: ["✓", "✓", "✓"] },
  { label: "Modifications / mois", values: ["1", "3", "5"] },
  { label: "Référencement local", values: ["—", "✓", "✓"] },
  { label: "Formulaire de devis", values: ["—", "✓", "✓"] },
  { label: "Pages par commune", values: ["—", "—", "✓"] },
  { label: "Rapport mensuel", values: ["—", "—", "✓"] },
];

export const faq: { q: string; a: string }[] = [
  { q: "Combien de temps faut-il pour mettre mon site en ligne ?", a: "14 jours après validation de la maquette, à condition d’avoir reçu vos textes et photos." },
  { q: "La maquette est-elle vraiment gratuite ?", a: "Oui. Vous recevez une maquette de votre page d’accueil en 72 h, sans engagement. Si elle ne vous plaît pas, vous ne payez rien." },
  {
    q: "Quelle formule choisir : avec création ou sans apport ?",
    a: `Sans apport, vous ne payez rien au départ, mais l’abonnement est plus élevé et vous vous engagez ${minimumMonths} mois. Avec création, vous payez ${eur(setupFee)} une fois, puis un abonnement plus bas, sans engagement. Au-delà d’environ deux ans, la formule avec création revient moins cher.`,
  },
  {
    q: "Y a-t-il une durée minimale d’engagement ?",
    a: `Pour la formule sans apport : ${minimumMonths} mois, puis l’abonnement continue de mois en mois. Pour la formule avec création : aucune, vous arrêtez quand vous voulez.`,
  },
  {
    q: "Que se passe-t-il si j’arrête l’abonnement ?",
    a: "L’abonnement s’arrête à la fin du mois en cours (après la durée minimale, en formule sans apport). Vous récupérez vos textes, vos photos et une copie complète de votre site, que vous pouvez faire héberger ailleurs.",
  },
  {
    q: "Le nom de domaine m’appartient-il ?",
    a: "Oui. Il est enregistré à votre nom. Si vous partez, il part avec vous.",
  },
  {
    q: "Les prix peuvent-ils augmenter ?",
    a: "Pas pendant les 12 premiers mois. Ensuite, tout changement de prix vous est annoncé par écrit au moins un mois à l’avance, et vous restez libre d’arrêter.",
  },
  {
    q: "Faut-il ajouter la TVA ?",
    a: "Non. FDC relève du régime de la franchise des petites entreprises : la TVA n’est pas applicable. Le prix affiché est le prix que vous payez.",
  },
];

export const sectors = [
  "Toiture",
  "Électricité",
  "Plomberie",
  "HVAC",
  "Rénovation",
  "Piscines",
  "Comptables",
  "Avocats",
  "Dentistes",
  "Immobilier",
] as const;

export const towns = [
  "Wavre",
  "Ottignies",
  "Louvain-la-Neuve",
  "Rixensart",
  "Grez-Doiceau",
  "Chaumont-Gistoux",
  "Overijse",
  "Waterloo",
  "Braine-l’Alleud",
  "Jodoigne",
  "Bruxelles",
] as const;
