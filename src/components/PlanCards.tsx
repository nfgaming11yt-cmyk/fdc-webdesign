import Link from "next/link";
import { eur, minimumMonths, plans, setupFee } from "@/content/site";

export type PricingMode = "setup" | "nosetup";

export default function PlanCards({ mode = "setup", compact = false }: { mode?: PricingMode; compact?: boolean }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {plans.map((p) => {
        const dark = !!p.featured;
        const price = p.price[mode];
        const setupLine =
          mode === "setup"
            ? `+ ${eur(setupFee)} de création, une seule fois. Sans engagement.`
            : `0\u00a0€ de création. Engagement ${minimumMonths} mois, soit ${eur(price * minimumMonths)} HTVA la première année.`;
        return (
          <article
            key={p.id}
            className={`panel flex flex-col p-6 sm:p-8 ${dark ? "on-ink bg-ink text-white" : "bg-white ring-1 ring-rule"}`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="title text-[26px]">{p.name}</h3>
              {/* "Recommandé", not "Le plus choisi": there are no clients yet to have chosen it. */}
              {p.featured && <span className="rounded-full bg-signal px-3 py-1 text-[13px] font-semibold text-white">Recommandé</span>}
            </div>
            <p className={`mt-2 min-h-[3.1em] ${dark ? "text-on-ink" : "text-steel"}`}>{p.pitch}</p>
            <p className="mt-10 flex items-baseline gap-2">
              <span key={mode} className="swap display text-[60px]">{price}</span>
              <span className={dark ? "text-on-ink" : "text-steel"}>€/mois HTVA</span>
            </p>
            <p key={mode} className={`swap mt-2 text-[15px] font-semibold ${dark ? "text-white" : "text-signal-dark"}`}>
              {setupLine}
            </p>
            {!compact && (
              <ul className={`mt-8 space-y-2.5 border-t pt-6 ${dark ? "border-white/15 text-on-ink" : "border-rule text-steel"}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span aria-hidden="true" className={`mt-[9px] h-2 w-2 shrink-0 rounded-full ${dark ? "bg-white" : "bg-signal"}`} />
                    {f}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-auto pt-8">
              <Link
                href="/contact/"
                aria-label={`Demander ma maquette, formule ${p.name}`}
                className={`btn w-full ${dark ? "btn-signal" : "btn-line"}`}
              >
                Demander ma maquette
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
