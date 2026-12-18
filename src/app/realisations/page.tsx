import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { projects, type Project } from "@/content/projects";

export const metadata: Metadata = {
  title: "Réalisations — sites conçus par FDC",
  description: "Les sites web conçus et entretenus par FDC, studio web à Wavre. Voyez le travail en ligne, puis demandez votre maquette gratuite.",
  alternates: { canonical: "/realisations/" },
};

export default function Realisations() {
  return (
    <>
      <section className="container-x pt-10 sm:pt-16">
        <SectionHead
          as="h1"
          title="Ce qu’on a construit, en ligne et entretenu."
          intro="FDC démarre : voici les sites réalisés jusqu’ici, tous visibles en ligne. Pas de projets inventés, pas de faux clients."
        />
      </section>

      <section className="container-x py-16 sm:py-24" aria-label="Sites réalisés">
        <ul className="grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
          <li>
            <Link href="/contact/" className="panel flex h-full min-h-[320px] flex-col justify-end bg-blush p-8">
              <span className="display text-[clamp(32px,3.4vw,48px)]">Votre entreprise pourrait être ici.</span>
              <span className="btn btn-signal mt-8 w-fit">Demander ma maquette</span>
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="panel flex h-full flex-col overflow-hidden bg-white ring-1 ring-rule">
      <div className="flex items-center gap-3 px-4 py-3 text-[13px] text-steel">
        <span className="flex gap-1.5" aria-hidden="true"><span className="h-2.5 w-2.5 rounded-full bg-rule" /><span className="h-2.5 w-2.5 rounded-full bg-rule" /><span className="h-2.5 w-2.5 rounded-full bg-rule" /></span>
        <span className="truncate rounded-full bg-sand px-3 py-1">{p.domain}</span>
      </div>
      <div className="mx-3 aspect-[16/10] overflow-hidden rounded-[16px] bg-sand">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={`Page d’accueil du site ${p.domain}`} className="h-full w-full object-cover object-top" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-[15px] text-steel">[Capture d’écran à venir]</div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="title text-[22px]">{p.name}</h2>
        <p className="mt-1 text-[15px] text-steel">
          {p.sector}, {p.town}
        </p>
        <p className="mt-4 max-w-[48ch]">{p.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Ce que le site comprend">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full bg-sand px-3 py-1 text-[13px]">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <a href={p.url} target="_blank" rel="noopener" className="btn btn-line">
            Voir le site<span className="sr-only"> {p.domain} (nouvel onglet)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
