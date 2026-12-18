import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact — votre maquette gratuite en 72 h",
  description: "Demandez votre maquette gratuite : on vous l’envoie en 72 h, sans engagement. Site en ligne 14 jours après validation.",
  alternates: { canonical: "/contact/" },
};

// A real timeline, so it is sequenced by day.
const timeline = [
  { day: "J+0", text: "Vous remplissez le formulaire. Deux minutes, pas plus." },
  { day: "J+3", text: "Vous recevez la maquette de votre page d’accueil. Gratuite, sans engagement." },
  { day: "J+17", text: "Votre site est en ligne, 14 jours après validation de la maquette." },
];

export default function Contact() {
  return (
    <section className="container-x pb-24 pt-10 sm:pb-32 sm:pt-16">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="display text-[clamp(40px,4.8vw,72px)]">Votre maquette, gratuite, en 72 h.</h1>
          <ol className="mt-12">
            {timeline.map((t) => (
              <li key={t.day} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-rule py-4">
                <span className="title text-[20px] text-signal-dark">{t.day}</span>
                <span className="text-steel">{t.text}</span>
              </li>
            ))}
          </ol>
          <dl className="mt-10 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-[14px] font-semibold text-steel">E-mail</dt>
              <dd className="mt-1"><a href={`mailto:${site.email}`} className="link">{site.email}</a></dd>
            </div>
            <div>
              <dt className="text-[14px] font-semibold text-steel">Téléphone</dt>
              <dd className="mt-1"><a href={site.phoneHref} className="link">{site.phone}</a></dd>
            </div>
            <div>
              <dt className="text-[14px] font-semibold text-steel">Basé à</dt>
              <dd className="mt-1">
                {site.locality}, {site.region}
              </dd>
            </div>
          </dl>
        </div>

        <div className="on-ink panel bg-ink p-6 text-white sm:p-10 lg:col-span-7">
          <h2 className="title text-[24px]">Demande de maquette</h2>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
