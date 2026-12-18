"use client";

import { useState } from "react";
import { setupFee } from "@/content/site";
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
        <div role="group" aria-label="Type de formule" className="inline-flex w-fit border-2 border-ink">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={mode === o.id}
              onClick={() => setMode(o.id)}
              className={`min-h-12 px-5 text-[15px] font-semibold ${mode === o.id ? "bg-ink text-white" : "hover:bg-white"}`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <p key={mode} className="swap max-w-[52ch] text-steel" aria-live="polite">
          {mode === "setup"
            ? `Vous payez la création une fois (${setupFee} € HTVA), puis un abonnement mensuel tout compris.`
            : "Aucun frais de création : seulement l’abonnement mensuel, avec une durée minimale d’engagement [À préciser]."}
        </p>
      </div>
      <div className="mt-10">
        <PlanCards mode={mode} />
      </div>
    </div>
  );
}
