import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { projects, type Project } from "@/content/projects";

export const metadata: Metadata = {
  title: "Réalisations — projets de démonstration",
  description: "Des sites de démonstration pour couvreurs, comptables, électriciens, dentistes et pisciniers. Voyez ce qu’on peut construire pour votre métier.",
  alternates: { canonical: "/realisations/" },
};

export default function Realisations() {
  return (
    <>
      <section className="container-x pt-10 sm:pt-16">
        <SectionHead
          as="h1"
          title="Ce qu’on construit pour des métiers comme le vôtre."
          intro="FDC démarre. Plutôt que d’inventer des clients, on vous montre des projets de démonstration : les entreprises ci-dessous sont fictives, mais chaque site est conçu comme on le ferait pour vous."
        />
      </section>

      <section className="container-x py-16 sm:py-24" aria-label="Projets de démonstration">
        <ul className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.slug} className={i === 0 ? "md:col-span-2" : ""}>
              <DemoCard project={p} wide={i === 0} />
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

function DemoCard({ project: p, wide }: { project: Project; wide: boolean }) {
  return (
    <article className="panel overflow-hidden bg-white ring-1 ring-rule">
      <div className="flex items-center gap-3 px-4 py-3 text-[13px] text-steel">
        <span className="flex gap-1.5" aria-hidden="true"><span className="h-2.5 w-2.5 rounded-full bg-rule" /><span className="h-2.5 w-2.5 rounded-full bg-rule" /><span className="h-2.5 w-2.5 rounded-full bg-rule" /></span>
        <span className="truncate rounded-full bg-sand px-3 py-1">{p.domain}</span>
      </div>
      <div className={`mx-3 rounded-[16px] px-6 py-10 sm:px-10 ${wide ? "sm:py-16" : ""}`} style={{ background: p.bg, color: p.fg }} aria-hidden="true">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-semibold">{p.name}</span>
          <span className="hidden gap-5 opacity-70 sm:flex">
            <span>Services</span>
            <span>Réalisations</span>
            <span>Contact</span>
          </span>
        </div>
        <p className={`mt-10 max-w-[18ch] font-semibold leading-[1.02] tracking-[-0.03em] ${wide ? "text-[clamp(32px,4.4vw,60px)]" : "text-[clamp(28px,3vw,38px)]"}`}>
          {p.headline}
        </p>
        <span className="mt-8 inline-flex rounded-full px-5 py-3 text-[14px] font-semibold" style={{ background: p.accent, color: p.bg }}>
          {p.cta}
        </span>
      </div>
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="title flex items-center gap-2 text-[20px]">
            {p.name}
            <span className="rounded-full bg-sand px-2 py-0.5 text-[12px] font-semibold tracking-normal text-steel">démo</span>
          </h2>
          <p className="mt-1 text-[15px] text-steel">
            {p.sector}, {p.town}
          </p>
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Fonctionnalités">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full bg-sand px-3 py-1 text-[13px]">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
