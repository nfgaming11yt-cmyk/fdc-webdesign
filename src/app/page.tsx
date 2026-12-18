import Link from "next/link";
import DeviceIntro from "@/components/DeviceIntro";
import PlanCards from "@/components/PlanCards";
import SectionHead from "@/components/SectionHead";
import { eur, minimumMonths, plans, sectors, site } from "@/content/site";

export const metadata = {
  title: { absolute: "FDC — Studio web à Wavre, sites sur abonnement" },
  alternates: { canonical: "/" },
};

// A real sequence, so it is numbered.
const steps = [
  { title: "Maquette offerte", text: "Vous recevez la maquette de votre page d’accueil en 72 h. Gratuitement, sans engagement." },
  { title: "Vos retours", text: "On ajuste ensemble textes, couleurs et photos jusqu’à ce que ce soit vraiment vous." },
  { title: "En ligne en 14 jours", text: "Votre site est publié, rapide sur mobile et prêt à être trouvé sur Google." },
  { title: "On s’en occupe", text: "Hébergement, sécurité, modifications : un abonnement, un seul interlocuteur." },
];

const promises = [
  { big: "14 j", text: "pour mettre votre site en ligne après validation de la maquette" },
  { big: "0 €", text: "pour la maquette, sans engagement" },
  { big: "1", text: "seul interlocuteur, du premier appel au suivi mensuel" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  alternateName: `${site.name}, ${site.descriptor}`,
  url: site.url,
  description: "Création et maintenance de sites web sur abonnement pour indépendants et PME.",
  areaServed: site.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
  knowsLanguage: "fr-BE",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: laid out like the symbol (a bar, a column, a block), in soft rounded panels.
          It is shown inside a laptop first; scrolling zooms into it (DeviceIntro). */}
      <DeviceIntro>
      <section className="container-x pt-2 pb-8 sm:pt-4" aria-labelledby="hero-title">
        <div className="grid grid-cols-12 gap-3 sm:gap-4">
          <div className="panel build-x col-span-12 bg-blush px-6 pb-8 pt-20 sm:px-10 sm:pt-32 lg:col-span-10">
            <h1 id="hero-title" className="display build-content text-[clamp(50px,8.4vw,124px)]">
              Votre site, notre{"\u00a0"}affaire.
            </h1>
          </div>

          <div className="on-ink panel build-y col-span-12 flex flex-col bg-ink p-6 text-white sm:col-span-5 sm:p-8 lg:col-span-3 lg:min-h-[440px]">
            <div className="build-content flex h-full flex-col">
              <p className="title text-[22px]">Pour les métiers qui n’ont pas le temps de s’en occuper.</p>
              <ul className="mt-auto columns-2 gap-4 pt-8 text-[15px] text-on-ink lg:columns-1">
                {sectors.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="on-signal panel build-block col-span-12 self-start bg-signal p-6 text-white sm:col-span-7 sm:p-8 lg:col-span-4">
            <div className="build-content">
              <p className="title text-[clamp(26px,2.6vw,36px)]">Votre maquette, gratuite, en 72 h.</p>
              <p className="mt-3 text-[15px] text-white/90">{site.launchSpots} places de lancement, sans engagement.</p>
              <Link href="/contact/" className="btn btn-white mt-8">
                Demander ma maquette
              </Link>
            </div>
          </div>

          <div className="build-content col-span-12 self-start pt-2 lg:col-span-5 lg:pl-6 lg:pt-6">
            <p className="max-w-[42ch] text-[19px] leading-[1.55]">
              Un site rapide, clair et entretenu pour votre entreprise. Création, hébergement et modifications sont compris dans un
              abonnement mensuel. Vous voyez votre maquette avant de payer quoi que ce soit.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[16px] font-semibold">
              <Link href="/offres/" className="link">Voir les prix</Link>
              <Link href="/realisations/" className="link">Voir les réalisations</Link>
            </p>
            <p className="mt-10 text-[15px] text-steel">
              Basé à {site.locality}. Brabant wallon et Bruxelles.
            </p>
          </div>
        </div>
      </section>
      </DeviceIntro>

      {/* Méthode */}
      <section className="container-x pt-24 sm:pt-32" aria-labelledby="methode">
        <SectionHead id="methode" title="De la maquette au suivi, en quatre étapes." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="card flex flex-col bg-sand p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[17px] font-semibold text-signal-dark">{i + 1}</span>
              <h3 className="title mt-10 text-[22px]">{s.title}</h3>
              <p className="mt-2 max-w-[34ch] text-steel">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Offres */}
      <section className="container-x pt-24 sm:pt-32" aria-labelledby="offres">
        <SectionHead
          id="offres"
          title="Un prix par mois. Tout est compris."
          intro={
            <>
              Hébergement, sécurité et modifications : pas de facture surprise. TVA non applicable.{" "}
              <Link href="/offres/" className="link font-semibold text-ink">Comparer les formules</Link>
            </>
          }
        />
        <div className="mt-12">
          <PlanCards compact />
        </div>
        <div className="panel mt-4 flex flex-col gap-4 bg-sand p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="title text-[20px]">Formule sans apport</p>
            <p className="mt-1 text-steel">
              0&nbsp;€ de création, dès {eur(plans[0].price.nosetup)}/mois, engagement {minimumMonths} mois.
            </p>
          </div>
          <Link href="/offres/" className="btn btn-line w-fit">
            Voir la formule
          </Link>
        </div>
      </section>

      {/* Engagements */}
      <section className="container-x py-24 sm:py-32" aria-labelledby="engagements">
        <SectionHead id="engagements" title="Ce qu’on vous promet, noir sur blanc." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {promises.map((p) => (
            <li key={p.big} className="panel bg-white p-6 ring-1 ring-rule sm:p-8">
              <span className="display block text-[clamp(64px,7.4vw,112px)] text-signal">{p.big}</span>
              <span className="mt-3 block max-w-[26ch] text-[17px] text-steel">{p.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
