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
  /** Screenshot in public/realisations/, 1600×1000. Optional until taken. */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "le-maca",
    name: "[NOM]",
    domain: "le-maca.be",
    url: "https://le-maca.be",
    sector: "[SECTEUR]",
    town: "[COMMUNE]",
    summary: "[À préciser : une phrase sur le projet]",
    tags: ["[À préciser]"],
  },
];
