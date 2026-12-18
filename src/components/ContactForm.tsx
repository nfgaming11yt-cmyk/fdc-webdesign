"use client";

import { useState } from "react";
import { sectors, site } from "@/content/site";

type Status = "idle" | "sending" | "done" | "error";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactForm() {
  const [sector, setSector] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      if (!accessKey) throw new Error("NEXT_PUBLIC_WEB3FORMS_KEY is not set");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Demande de maquette : ${data.entreprise || data.nom}`,
          from_name: "Site FDC",
          secteur: sector ?? "Non précisé",
          ...data,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("done");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="stamp flex min-h-[480px] flex-col items-start justify-center" role="status">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/fdc-symbole-couleur.svg" alt="" width={48} height={48} />
        <p className="display mt-8 text-[clamp(40px,5vw,72px)]">Demande envoyée. On s’y met.</p>
        <p className="mt-5 max-w-sm text-on-ink">Vous recevez votre maquette par e-mail dans les 72 h.</p>
      </div>
    );
  }

  const input =
    "mt-2 block w-full min-h-[52px] rounded-[14px] border border-white/15 bg-white/[0.06] px-4 text-[16px] text-white placeholder:text-on-ink focus:border-white/60 focus:bg-white/[0.1]";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <fieldset>
        <legend className="text-[15px] font-semibold">Votre secteur</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {[...sectors, "Autre"].map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={sector === s}
              onClick={() => setSector(sector === s ? null : s)}
              className={`min-h-11 rounded-full border px-4 text-[15px] font-medium transition-colors ${
                sector === s ? "border-white bg-white text-ink" : "border-white/25 text-on-ink hover:border-white/60 hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[15px] font-semibold">
          Nom
          <input name="nom" required autoComplete="name" className={input} />
        </label>
        <label className="block text-[15px] font-semibold">
          Entreprise
          <input name="entreprise" required autoComplete="organization" className={input} />
        </label>
      </div>
      <label className="block text-[15px] font-semibold">
        E-mail
        <input name="email" type="email" required autoComplete="email" className={input} />
      </label>
      <label className="block text-[15px] font-semibold">
        Site actuel <span className="font-normal text-on-ink">(facultatif)</span>
        <input name="site_actuel" type="url" inputMode="url" placeholder="https://" autoComplete="url" className={input} />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-signal w-full disabled:opacity-60"
      >
        {status === "sending" ? "Envoi en cours…" : "Demander ma maquette"}
      </button>
      {status === "error" && (
        <p role="alert" className="rounded-[14px] bg-white/[0.08] p-3 text-[15px] text-white">
          La demande n’est pas partie. Vérifiez votre connexion et réessayez, ou écrivez directement à {site.email}.
        </p>
      )}
      <p className="text-[14px] leading-relaxed text-on-ink">
        Vos données servent uniquement à répondre à votre demande. Voir la{" "}
        <a href="/confidentialite/" className="underline underline-offset-2 hover:text-white">politique de confidentialité</a>.
      </p>
    </form>
  );
}
