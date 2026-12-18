// Real projects only. No demo or invented businesses (Filip's rule, December 2026).
// Bracketed values are placeholders to confirm with Filip / the client.

export type Project = {
  slug: string;
  name: string;
  domain: string;
  url: string;
  sector: string;
  town: string;
  summary: string;
  tags: string[];
  /** Screenshot in public/realisations/, 1440×900 (16:10). Optional until taken. */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "le-maca",
    name: "Le Maca",
    domain: "le-maca.be",
    url: "https://www.le-maca.be/",
    sector: "Bar d’événements et d’activités",
    town: "Wavre",
    summary: "Le site d’un bar de la rue piétonne de Wavre : le programme des soirées, la carte et ses pekets, la privatisation et les horaires, avec un bouton pour réserver.",
    tags: ["Programme des événements", "Carte & pekets", "Privatisation", "Horaires & accès"],
    image: "/realisations/le-maca.jpg",
  },
];
