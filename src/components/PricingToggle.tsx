"use client";

import { useState } from "react";
import { eur, minimumMonths, setupFee } from "@/content/site";
import PlanCards, { type PricingMode } from "./PlanCards";

const options: { id: PricingMode; label: string }[] = [
  { id: "setup", label: "Création + abonnement" },
  { id: "nosetup", label: "Sans apport" },
];

export default function PricingToggle() {
  const [mode, setMode] = useState<PricingMode>("setup");
  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Type de formule" className="inline-flex w-fit gap-1 rounded-full bg-sand p-1">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={mode === o.id}
              onClick={() => setMode(o.id)}
              className={`min-h-11 rounded-full px-5 text-[15px] font-semibold transition-colors ${mode === o.id ? "bg-white text-ink shadow-[0_1px_3px_rgba(29,29,31,0.12)]" : "text-steel hover:text-ink"}`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <p key={mode} className="swap max-w-[52ch] text-steel" aria-live="polite">
          {mode === "setup"
            ? `Vous payez la création une fois (${eur(setupFee)} HTVA), puis un abonnement mensuel tout compris, sans engagement.`
            : `Rien à payer au départ : seulement l’abonnement mensuel, avec un engagement de ${minimumMonths} mois. Ensuite, vous arrêtez quand vous voulez.`}
        </p>
      </div>
      <div className="mt-10">
        <PlanCards mode={mode} />
      </div>
    </div>
  );
}
