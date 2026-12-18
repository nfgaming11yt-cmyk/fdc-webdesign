export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="container-x pb-24 pt-10 sm:pb-32 sm:pt-16">
      <h1 className="display text-[clamp(40px,5.6vw,72px)]">{title}</h1>
      <p className="card mt-8 max-w-[680px] bg-blush p-5 text-[15px] leading-relaxed">
        Modèle à valider par Filip (et idéalement relu par un professionnel du droit). Ce texte n’est pas un avis juridique. Les éléments
        entre crochets restent à compléter.
      </p>
      <div className="prose-legal mt-6 max-w-[680px]">{children}</div>
    </section>
  );
}
