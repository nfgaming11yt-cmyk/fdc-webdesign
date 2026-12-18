import Link from "next/link";
import { plans, setupFee } from "@/content/site";

export type PricingMode = "setup" | "nosetup";

export default function PlanCards({ mode = "setup", compact = false }: { mode?: PricingMode; compact?: boolean }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {plans.map((p) => {
        const dark = !!p.featured;
        const unavailable = mode === "nosetup" && !p.availableWithoutSetup;
        const setupLine = unavailable
          ? "Non disponible sans apport"
          : mode === "setup"
            ? `+ ${setupFee} € de création, une seule fois`
            : "0 € de création, durée minimale d’engagement";
        return (
          <article
            key={p.id}
            className={`flex flex-col p-6 sm:p-8 ${dark ? "on-ink bg-ink text-white" : "border-2 border-ink bg-white"} ${
              unavailable ? "opacity-55" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="title text-[26px]">{p.name}</h3>
              {/* "Recommandé", not "Le plus choisi": there are no clients yet to have chosen it. */}
              {p.featured && <span className="bg-signal px-2.5 py-1 text-[13px] font-semibold text-white">Recommandé</span>}
            </div>
            <p className={`mt-2 min-h-[3.1em] ${dark ? "text-on-ink" : "text-steel"}`}>{p.pitch}</p>
            <p className="mt-10 flex items-baseline gap-2">
              <span className="display text-[64px]">{p.price}</span>
              <span className={dark ? "text-on-ink" : "text-steel"}>€/mois HTVA</span>
            </p>
            <p key={mode} className={`swap mt-2 text-[15px] font-semibold ${unavailable ? "" : dark ? "text-white" : "text-signal"}`}>
              {setupLine}
            </p>
            {!compact && (
              <ul className={`mt-8 space-y-2.5 border-t-2 pt-6 ${dark ? "border-white text-on-ink" : "border-ink text-steel"}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span aria-hidden="true" className={`mt-[9px] h-2 w-2 shrink-0 ${dark ? "bg-white" : "bg-signal"}`} />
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
