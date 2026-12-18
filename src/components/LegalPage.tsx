export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="container-x pb-24 pt-10 sm:pb-32 sm:pt-16">
      <div className="border-t-2 border-ink pt-6">
        <h1 className="display text-[clamp(40px,5.6vw,80px)]">{title}</h1>
      </div>
      <p className="mt-8 max-w-[680px] border-2 border-dashed border-ink p-5 text-[15px] leading-relaxed">
        Modèle à valider par Filip (et idéalement relu par un professionnel du droit). Ce texte n’est pas un avis juridique. Les éléments
        entre crochets restent à compléter.
      </p>
      <div className="prose-legal mt-6 max-w-[680px]">{children}</div>
    </section>
  );
}
