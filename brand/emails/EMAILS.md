# FDC — E-mail templates

Plain-text first: they are written to be pasted into Gmail (or saved as Gmail templates). For a branded layout, use `base.html`; for the signature, `signature.html`.

**Voice:** Filip writes, in the first person ("je"), *vouvoiement* always. Short paragraphs, one request per e-mail, one link. Rules: `brand/BRAND.md` §9–10.
**Fields:** `{{prénom}}` `{{entreprise}}` `{{secteur}}` `{{commune}}` `{{site_actuel}}` `{{lien_maquette}}` `{{numéro_devis}}` … are filled per e-mail. `[…]` = Filip's details, filled once.
**Subject lines:** sentence case, no emoji, no "RE:" tricks, no capitals.

---

## A. Prospection (cold outreach)

> **Before sending (Belgium / GDPR):** unsolicited e-mail to *businesses* is allowed in Belgium mainly towards a company's generic addresses (info@, contact@…) of legal persons; personal addresses of independents (jean.dupont@…, gmail) generally need prior consent. Every message must identify FDC and offer an easy opt-out, and the address source must be noted. This is a summary, not legal advice: check the current rules (SPF Économie, Autorité de protection des données) before a campaign. Max ~20 personal e-mails a day, sent by hand.

### A1. Premier contact
**Objet :** Le site de {{entreprise}}

Bonjour,

Je suis Filip, je crée des sites web pour les indépendants du Brabant wallon depuis Wavre.

En regardant le site de {{entreprise}}, j’ai remarqué {{une observation précise et vérifiable : il ne s’affiche pas bien sur GSM / le numéro n’est pas cliquable / il n’apparaît pas quand on cherche « {{secteur}} {{commune}} »}}.

Je vous propose de vous envoyer, gratuitement, une maquette de ce que pourrait être votre page d’accueil. Vous la recevez en 72 h, et vous n’êtes engagé à rien.

Ça vous intéresse ? Un simple « oui » en réponse suffit.

Filip
FDC, studio web à Wavre
0488 82 58 06

*Vous ne souhaitez plus recevoir de message de ma part ? Répondez « stop », je ne vous recontacterai pas.*

### A2. Relance (J+5, sans réponse)
**Objet :** Re: Le site de {{entreprise}}

Bonjour,

Je me permets une seule relance : la maquette gratuite de votre page d’accueil tient toujours. 72 h après votre « oui », vous l’avez dans votre boîte mail.

Pour vous faire une idée de ce que je construis : fdc-webdesign.be/realisations/

Bonne journée,
Filip

*Répondez « stop » pour ne plus recevoir de message.*

### A3. Dernier message (J+12)
**Objet :** Je clôture

Bonjour,

Je ne veux pas encombrer votre boîte : c’est mon dernier message. Si un jour votre site devient une priorité, la proposition reste valable, il suffit de répondre à cet e-mail.

Filip
FDC, studio web à Wavre

---

## B. Demande de maquette (inbound)

### B1. Accusé de réception (le jour même)
**Objet :** Votre maquette est en route

Bonjour {{prénom}},

Merci pour votre demande. Je commence la maquette de la page d’accueil de {{entreprise}} et vous l’envoie au plus tard le {{date J+3}}.

Pour qu’elle vous ressemble, vous pouvez m’envoyer (facultatif) :
- votre logo, si vous en avez un ;
- 3 à 5 photos de votre travail ou de vos locaux ;
- les services que vous voulez mettre en avant.

Sans ces éléments, je travaille avec des photos et textes provisoires : vous verrez quand même la structure et le style.

À très vite,
Filip

### B2. Envoi de la maquette (J+3)
**Objet :** Votre maquette, {{entreprise}}

Bonjour {{prénom}},

Voici la maquette de votre page d’accueil :
{{lien_maquette}}

Ce que j’ai voulu faire :
- {{choix 1, ex. votre numéro visible et cliquable en haut, sur GSM}}
- {{choix 2, ex. vos trois services principaux dès l’ouverture}}
- {{choix 3, ex. vos communes d’intervention, pour être trouvé sur Google}}

Tout est modifiable : textes, couleurs, photos. Dites-moi ce qui vous plaît et ce qui ne vous plaît pas, même en vrac.

Si vous voulez aller plus loin, je vous envoie un devis. Votre site peut être en ligne 14 jours après validation de la maquette.

Filip

### B3. Relance maquette (J+7 après envoi)
**Objet :** Re: Votre maquette, {{entreprise}}

Bonjour {{prénom}},

Avez-vous eu le temps de regarder la maquette ? Si c’est plus simple, je peux vous la présenter en 15 minutes par téléphone ou passer vous voir à {{commune}}.

Filip
0488 82 58 06

---

## C. Devis

### C1. Envoi du devis
**Objet :** Devis {{numéro_devis}} — site web {{entreprise}}

Bonjour {{prénom}},

Comme convenu, voici le devis pour le site de {{entreprise}} (en pièce jointe).

En résumé :
- Formule {{Essentiel / Pro / Premium}} : {{prix}} €/mois
- Création : {{270 €, une seule fois, sans engagement (Essentiel) / offerte, engagement 12 mois (Pro, Premium)}}
- Mise en ligne : 14 jours après validation de la maquette

Le devis est valable 30 jours. Pour l’accepter, il suffit de me le renvoyer signé avec la mention « Bon pour accord », ou de répondre « J’accepte le devis {{numéro_devis}} » à cet e-mail.

Une question sur une ligne ? Appelez-moi, c’est plus rapide.

Filip
0488 82 58 06

### C2. Relance devis (J+7)
**Objet :** Re: Devis {{numéro_devis}}

Bonjour {{prénom}},

Je reviens vers vous pour le devis {{numéro_devis}}. Y a-t-il un point à ajuster (formule, contenu, calendrier) ? Je peux l’adapter.

Le devis reste valable jusqu’au {{date de fin de validité}}.

Filip

---

## D. Projet

### D1. Bienvenue (devis accepté)
**Objet :** C’est parti pour le site de {{entreprise}}

Bonjour {{prénom}},

Merci pour votre confiance. Voici la suite :

1. **Aujourd’hui** — vous recevez la facture de création{{ / la première mensualité}}.
2. **Cette semaine** — vous m’envoyez les éléments ci-dessous.
3. **{{date}}** — votre site est en ligne (14 jours après validation de la maquette et réception des éléments).

Ce dont j’ai besoin :
- [ ] vos textes (ou des notes en vrac : je les rédige avec vous) ;
- [ ] vos photos, en taille originale ;
- [ ] votre logo (fichier original si possible) ;
- [ ] votre nom de domaine actuel et son registrar, s’il existe ;
- [ ] vos coordonnées exactes : adresse, téléphone, TVA, horaires.

Le plus simple : un dossier partagé (Google Drive, WeTransfer) ou une réponse à cet e-mail.

Filip

### D2. Site en ligne
**Objet :** Votre site est en ligne

Bonjour {{prénom}},

Le site de {{entreprise}} est en ligne : {{url}}

Ce qui est en place :
- hébergement et certificat de sécurité (https) ;
- {{fiche Google Business Profile reliée / référencement local}} ;
- formulaire de contact : les demandes arrivent sur {{e-mail client}}.

Pour toute modification, écrivez-moi simplement à dudafilip@icloud.com en décrivant ce que vous voulez changer. Votre formule comprend {{1 / 3 / 5}} modification(s) par mois.

Bonne continuation,
Filip

### D3. Modification reçue
**Objet :** Re: {{objet de la demande}}

Bonjour {{prénom}},

Bien reçu. Je m’en occupe et vous préviens dès que c’est en ligne.

Filip

### D4. Modification faite
**Objet :** Modification en ligne

Bonjour {{prénom}},

C’est fait : {{description courte}}. Vous pouvez le voir ici : {{url}}

Il vous reste {{n}} modification(s) ce mois-ci.

Filip

### D5. Rapport mensuel (formule Premium)
**Objet :** Votre site en {{mois}}

Bonjour {{prénom}},

Voici le point du mois pour {{url}} :

- Visites : {{n}} ({{+/- n}} par rapport à {{mois précédent}})
- Demandes reçues via le formulaire : {{n}}
- Pages les plus vues : {{page 1}}, {{page 2}}
- Ce que j’ai fait : {{mises à jour, modifications}}

Ma suggestion pour le mois prochain : {{une action concrète}}.

Filip

---

## E. Facturation

### E1. Rappel aimable (J+7 après échéance)
**Objet :** Facture {{numéro}} — petit rappel

Bonjour {{prénom}},

Sauf erreur de ma part, la facture {{numéro}} de {{montant}} €, échue le {{date}}, n’est pas encore réglée. Si le paiement est parti entre-temps, ignorez ce message.

IBAN : BE29 3632 1677 8064 — communication : {{communication structurée}}

Merci,
Filip

### E2. Second rappel (J+21)
**Objet :** Facture {{numéro}} — second rappel

Bonjour {{prénom}},

La facture {{numéro}} ({{montant}} €, échue le {{date}}) reste impayée. Pouvez-vous me dire quand le paiement est prévu ? Si quelque chose pose problème, appelez-moi : on trouve une solution.

Conformément aux conditions générales, [À préciser : intérêts / indemnité forfaitaire / suspension du service].

Filip
0488 82 58 06

---

## F. Fin de contrat

### F1. Confirmation de résiliation
**Objet :** Confirmation de la résiliation

Bonjour {{prénom}},

Je confirme la résiliation de votre abonnement {{formule}}, effective le {{date}}, conformément aux conditions générales.

Ce qui se passe ensuite : votre nom de domaine reste à votre nom, et je vous envoie d’ici le {{date}} vos contenus et une copie complète de votre site. L’hébergement s’arrête le {{date_fin}} ; si vous voulez le transférer chez un autre prestataire, je m’en occupe avec lui.

Merci pour ces {{n}} mois. Si vous avez un retour à me faire, même critique, il m’aidera.

Filip
