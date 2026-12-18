# Nulle Part Ailleurs — fiche de visite

Not published, not committed to `public/`: this folder never deploys. Their texts, prices and
photos belong to the restaurant; the mockup loads the photos from their own site.

## L’entreprise (vérifié le 18 décembre 2026)
- **Nulle Part Ailleurs**, Grand-Rue 9, 1348 Louvain-la-Neuve · 010 45 13 27 · info@resto-npa.com
- Société : **SAIDHOLI SRL**, BCE 0864.462.020, statut *Actif*, situation *normale*, depuis 2004.
- Cuisine marocaine et française : couscous, tajines, lunch de la semaine, menu du marché, menu d’ailleurs, plats à emporter.
- **Actif, et ça se voit** : leur site affiche le lunch du 14 au 19 décembre et un menu du marché du 18 au 31 décembre 2026. Le patron met donc son site à jour lui-même, chaque semaine.

## Leur site aujourd’hui (resto-npa.com, vu le 18/12/2026)
1. **Pas de version mobile** : aucune balise viewport, la page fait 908 px de large. Sur un téléphone, le logo et le menu sont coupés et il faut zoomer. → voir `avant-apres-mobile.png`
2. Le numéro de téléphone n’est **pas cliquable**.
3. Pas de description pour Google, pas de titre principal (H1) ; le titre de page est seulement « Nulle Part Ailleurs - Restaurant ». Sur Google, on tombe d’abord sur le Nulle Part Ailleurs de Couvin (Michelin).
4. **Horaires contradictoires** : « 18h00 » sur la page Lunch, « 18h30 » en bas de page.
5. Réservation par un formulaire simple, sans confirmation visible. Une feuille de style manque (erreur 404 sur `jquery.fancybox.css`).
6. Photos : uniquement la salle, aucune photo de plat.

À ne pas dire : « votre site est mauvais ». Ils l’entretiennent avec soin.

## Ce que montre la maquette (`index.html`)
- Réserver et appeler en un geste, sur mobile (barre fixe en bas).
- La semaine en premier : lunch, menu du marché, menu d’ailleurs, avec les vrais plats et prix de leur site.
- Couscous et tajines lisibles, le reste de la carte en raccourcis.
- Horaires, adresse, paiements, au même endroit. Titre et description pensés pour « restaurant marocain Louvain-la-Neuve ».

## Phrase d’ouverture
> « Bonjour, je suis Filip, j’ai un petit studio web à Wavre. J’ai vu que vous mettez votre lunch à jour chaque semaine sur votre site, c’est rare. Sur un téléphone, par contre, il s’affiche en tout petit. J’ai préparé une maquette pour vous montrer à quoi il pourrait ressembler. Je peux vous la montrer, deux minutes ? »

Puis montrer `avant-apres-mobile.png`, ensuite la maquette sur ton téléphone. Référence : le-maca.be.

**Quand passer** : en semaine vers 15h, après le service de midi (12h–14h30) et avant le soir. Pas le vendredi ou le samedi soir.

## Leur argument probable, et la réponse
« Je mets déjà mon site à jour moi-même. » → C’est justement un point fort à garder. Deux pistes à proposer, **à décider par Filip avant la visite** :
- vous continuez à envoyer le lunch chaque semaine et FDC le publie (inclus dans l’abonnement : 1, 3 ou 5 modifications par mois selon la formule ; un lunch hebdomadaire = ~4 par mois, donc plutôt Premium) ;
- ou un petit espace où ils modifient eux-mêmes le lunch et le menu du marché (n’existe pas encore chez FDC : ne pas le promettre).

## À confirmer avec eux
- Heure d’ouverture du soir : 18h00 ou 18h30 ?
- Le formulaire de réservation : par téléphone, par e-mail, ou un outil (TheFork, Zenchef) ?
- Des photos de plats : en ont-ils, ou faut-il une séance photo ?
- Accord pour réutiliser leurs textes et photos sur le nouveau site.
- Le nom de domaine resto-npa.com : à leur nom ? (règle FDC : il reste à eux)
