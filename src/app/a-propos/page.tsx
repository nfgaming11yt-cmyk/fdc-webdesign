import type { Metadata } from "next";
import SectionHead from "@/components/SectionHead";
import { towns } from "@/content/site";

export const metadata: Metadata = {
  title: "À propos — une agence, un seul interlocuteur",
  description: "FDC, c’est Filip, basé à Wavre. Un seul interlocuteur pour créer, héberger et faire vivre votre site, en Brabant wallon et à Bruxelles.",
  alternates: { canonical: "/a-propos/" },
};

const values = [
  { title: "Local", text: "Basé à Wavre. On peut se voir, chez vous ou autour d’un café, et je connais votre marché." },
  { title: "Clair", text: "Un prix mensuel affiché, ce qui est inclus écrit noir sur blanc. Pas de jargon, pas de surprise." },
  { title: "Suivi", text: "Votre site n’est pas livré puis oublié : je m’en occupe chaque mois, et vous savez qui appeler." },
];

export default function APropos() {
  return (
    <>
      <section className="container-x pt-10 sm:pt-16">
        <SectionHead as="h1" title="Un studio. Un seul interlocuteur." />
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-[18px] leading-[1.65] lg:col-span-7">
            <p>Bonjour, moi c’est Filip. J’habite à Bierges, à Wavre, et je crée des sites web pour les indépendants et les PME du Brabant wallon et de Bruxelles.</p>
            <p>
              J’ai étudié l’informatique, et en parallèle de mes jobs étudiants, je construisais des sites web, d’abord pour le plaisir. C’est comme
              ça que j’ai appris le développement web et le design d’interfaces : en créant, en testant, en recommençant jusqu’à ce que ce soit
              propre.
            </p>
            <p>
              Ce qui me motive, c’est de créer des choses qui servent vraiment. Le développement logiciel est ma passion, et FDC est né
              d’une idée simple : un artisan, un comptable ou un dentiste ne devrait pas avoir à se soucier de son site. Il doit être rapide, clair,
              et vous amener des demandes. Moi, je m’occupe du reste.
            </p>
            <p>
              Quand vous travaillez avec FDC, vous parlez toujours à la même personne : celle qui conçoit votre site, le met en ligne et
              s’en occupe ensuite.
            </p>
          </div>
          <div
            className="flex aspect-[4/5] w-full max-w-[420px] items-center justify-center border-2 border-dashed border-ink bg-white lg:col-span-4 lg:col-start-9"
            role="img"
            aria-label="Emplacement pour la photo de Filip"
          >
            <span className="text-steel">[Photo de Filip]</span>
          </div>
        </div>
      </section>

      <section className="container-x pt-24 sm:pt-32" aria-labelledby="valeurs">
        <SectionHead id="valeurs" title="Trois principes, tenus chaque mois." />
        <ul className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="border-t-2 border-ink pt-5">
              <h3 className="display text-[44px]">{v.title}</h3>
              <p className="mt-4 max-w-[36ch] text-steel">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x py-24 sm:py-32" aria-labelledby="zone">
        <SectionHead
          id="zone"
          title="Depuis Wavre, en Brabant wallon et à Bruxelles."
          intro="On peut se voir chez vous, ou autour d’un café."
        />
        <ul className="mt-12 grid grid-cols-2 border-l-2 border-t-2 border-ink sm:grid-cols-3 lg:grid-cols-6">
          {towns.map((t) => (
            <li
              key={t}
              className={`flex min-h-24 items-end border-b-2 border-r-2 border-ink p-4 font-semibold ${t === "Wavre" ? "bg-signal text-white" : "bg-white"}`}
            >
              {t}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
