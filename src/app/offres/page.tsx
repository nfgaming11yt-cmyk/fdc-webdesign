import type { Metadata } from "next";
import PricingToggle from "@/components/PricingToggle";
import SectionHead from "@/components/SectionHead";
import { comparison, faq, plans } from "@/content/site";

export const metadata: Metadata = {
  title: "Offres et tarifs — sites web sur abonnement",
  description: "Trois formules mensuelles tout compris : hébergement, sécurité et modifications. Avec ou sans frais de création. TVA non applicable.",
  alternates: { canonical: "/offres/" },
};

export default function Offres() {
  return (
    <>
      <section className="container-x pt-10 sm:pt-16">
        <SectionHead
          as="h1"
          title="Un prix par mois. Tout est compris."
          intro="Hébergement, nom de domaine, sécurité et modifications : pas de facture surprise. Prix finaux, TVA non applicable."
        />
      </section>

      <section className="container-x pt-12 sm:pt-16" aria-label="Formules">
        <PricingToggle />
      </section>

      <section className="container-x pt-24 sm:pt-32" aria-labelledby="comparatif">
        <SectionHead id="comparatif" title="Formule par formule, sans petites lignes." />
        <div className="panel mt-12 overflow-x-auto bg-white ring-1 ring-rule" tabIndex={0} role="region" aria-label="Tableau comparatif (défilable)">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-rule">
                <th scope="col" className="p-4 font-semibold text-steel sm:p-5">Inclus</th>
                {plans.map((p) => (
                  <th key={p.id} scope="col" className={`title p-4 text-[19px] sm:p-5 ${p.featured ? "bg-blush" : ""}`}>
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-b border-rule last:border-0">
                  <th scope="row" className="p-4 font-normal sm:p-5">{row.label}</th>
                  {row.values.map((v, i) => (
                    <td key={i} className={`p-4 sm:p-5 ${v === "—" ? "text-steel" : "font-semibold"}`}>
                      {v === "✓" ? (
                        <span className="inline-block h-3 w-3 rounded-full bg-signal" role="img" aria-label="Inclus" />
                      ) : v === "—" ? (
                        <span aria-label="Non inclus">—</span>
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container-x py-24 sm:py-32" aria-labelledby="faq">
        <SectionHead id="faq" title="Les questions qu’on nous pose." />
        <div className="mt-10 lg:ml-[calc(100%/3)]">
          {faq.map((item) => (
            <details key={item.q} className="card mb-3 bg-white px-5 ring-1 ring-rule open:bg-white sm:px-6">
              <summary className="flex min-h-16 items-center justify-between gap-6 py-5 text-[19px] font-semibold">
                {item.q}
                <span className="faq-sign flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand text-[22px] font-normal leading-none text-ink transition-transform" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-steel">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
