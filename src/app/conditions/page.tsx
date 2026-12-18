import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { eur, minimumMonths, plans } from "@/content/site";

export const metadata: Metadata = {
  title: "Conditions générales",
  description: "Conditions générales de FDC : abonnement mensuel, frais de création, durée minimale, résiliation et propriété du site.",
  alternates: { canonical: "/conditions/" },
};

export default function Conditions() {
  return (
    <LegalPage title="Conditions générales">
      <h2>1. Objet</h2>
      <p>
        Les présentes conditions encadrent la création, l’hébergement et la maintenance de sites web par FDC sous forme d’abonnement
        mensuel.
      </p>
      <h2>2. Maquette gratuite</h2>
      <p>
        La maquette de page d’accueil est offerte et n’engage le client à rien. Elle reste la propriété de FDC tant qu’aucun contrat
        n’est signé.
      </p>
      <h2>3. Formules et prix</h2>
      <ul>
        {plans.map((p) => (
          <li key={p.id}>
            {p.name} : {eur(p.price)} par mois,{" "}
            {p.setupFee > 0
              ? `plus des frais de création uniques de ${eur(p.setupFee)}, sans durée minimale.`
              : `sans frais de création, avec une durée minimale d’engagement de ${minimumMonths} mois, puis de mois en mois.`}
          </li>
        ))}
        <li>Les prix ne sont pas modifiés pendant les 12 premiers mois. Ensuite, toute modification est annoncée par écrit au moins un mois à l’avance ; le client peut alors résilier sans frais.</li>
        <li>FDC relève du régime de la franchise des petites entreprises : TVA non applicable. Les prix indiqués sont des prix finaux. [À préciser : modalités et échéances de paiement.]</li>
      </ul>
      <h2>4. Délais</h2>
      <p>
        Le site est mis en ligne dans les 14 jours suivant la validation de la maquette, sous réserve de la réception des contenus (textes,
        photos, logo) fournis par le client.
      </p>
      <h2>5. Résiliation</h2>
      <p>
        Le client peut résilier à tout moment, par écrit (e-mail compris). L’abonnement prend fin à la fin du mois en cours. Pour les
        formules sans frais de création (Pro et Premium), une résiliation avant la fin des {minimumMonths} premiers mois reste possible, mais les mensualités restantes
        jusqu’au terme de cette durée sont dues. [À préciser : préavis éventuel.]
      </p>
      <h2>6. Propriété du site</h2>
      <p>
        Le nom de domaine est enregistré au nom du client. Les textes, photos et logos fournis par le client restent sa propriété. À la
        fin de l’abonnement, FDC remet au client ses contenus et une copie complète du site, qu’il peut faire héberger ailleurs.
        [À préciser : droits sur le design et le code, conditions de transfert.]
      </p>
      <h2>7. Droit applicable</h2>
      <p>Droit belge. [À préciser : tribunaux compétents.]</p>
    </LegalPage>
  );
}
