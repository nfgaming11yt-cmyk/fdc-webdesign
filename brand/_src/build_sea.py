"""Build the Google Ads Editor CSVs for FDC and check every text against Google's limits.

Usage: python3 brand/_src/build_sea.py
Fill DOMAIN and PRICE_FROM first: while they are bracketed, the script still writes the
CSVs but leaves the price headline out and warns that the Final URLs are placeholders.
"""
import csv
import os
import sys

DOMAIN = "https://[DOMAINE]"     # e.g. https://fdc.be once bought
PRICE_FROM = "59"                # Essentiel sans apport, €/mois HTVA (0 € de création)

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "sea")
H_MAX, D_MAX, PATH_MAX = 30, 90, 15
errors = []


def check(text, limit, where):
    if len(text) > limit:
        errors.append(f"{where}: {len(text)}/{limit} chars: {text}")
    return text


# ---- shared ad text ---------------------------------------------------------
HEADLINES = [
    "Studio web à Wavre",
    "Maquette gratuite en 72 h",
    "En ligne en 14 jours",
    "Un prix par mois, tout compris",
    "Un seul interlocuteur",
    "Sans engagement",
    "Brabant wallon et Bruxelles",
    "Hébergement et mises à jour",
    "Vous voyez avant de payer",
    "Rapide sur mobile",
    "Prix affichés HTVA",
    "Des sites web carrés",
    "Créé et entretenu pour vous",
]
PRICE_HEADLINE = f"Sans apport, dès {PRICE_FROM} €/mois"

DESCRIPTIONS = [
    "Recevez la maquette de votre page d’accueil en 72 h. Gratuite et sans engagement.",
    "Création, hébergement, sécurité et modifications compris dans un abonnement mensuel.",
    "Votre site en ligne 14 jours après validation de la maquette. Rapide sur mobile.",
    "Un seul interlocuteur basé à Wavre, du premier appel au suivi de votre site.",
]

# ---- campaigns ----------------------------------------------------------------
# (campaign, ad group, landing path, path1, path2, extra headlines, extra description, keywords)
GENERIC = "FDC | Search | Création site web"
SECTORS = "FDC | Search | Métiers"
BRAND = "FDC | Search | Marque"

AD_GROUPS = [
    (GENERIC, "Création site web", "/", "site-web", "wavre",
     ["Création de site web à Wavre", "Votre site web, sans tracas"], None,
     ["création site web wavre", "création site internet wavre", "création site web brabant wallon",
      "création site internet brabant wallon", "agence web wavre", "webdesigner wavre",
      "concepteur site web wavre", "faire un site internet wavre", "création site vitrine",
      "site internet pour indépendant", "site web pme", "création site internet ottignies",
      "création site internet louvain-la-neuve", "création site web waterloo"]),
    (GENERIC, "Site web abonnement", "/offres/", "abonnement", "prix",
     ["Site web sur abonnement", "Site web à prix mensuel fixe"],
     "Un prix par mois affiché HTVA. Avec ou sans frais de création, au choix.",
     ["site web abonnement", "site internet abonnement mensuel", "site internet par mois",
      "site web sans frais de création", "location site internet", "site web mensualité"]),
    (GENERIC, "Refonte site web", "/", "refonte", "",
     ["Refonte de votre site web", "Votre site, remis au carré"],
     "Votre site est lent ou daté ? Recevez une maquette de la nouvelle version en 72 h.",
     ["refonte site web", "refonte site internet", "refaire son site internet",
      "moderniser site web", "nouveau site internet entreprise"]),
]

SECTOR_DEFS = [
    # (ad group, url slug, plural for the ad, keywords). Trades get "devis", professions get "contact".
    ("Électricien", "electricien", "électriciens", ["site web électricien", "site internet électricien", "création site électricien"]),
    ("Toiture", "couvreur", "couvreurs", ["site web couvreur", "site internet couvreur", "site internet toiture", "création site couvreur"]),
    ("Plomberie & HVAC", "plombier", "plombiers", ["site web plombier", "site internet plombier", "site internet chauffagiste", "site web hvac"]),
    ("Rénovation", "renovation", "entrepreneurs", ["site web entreprise rénovation", "site internet entrepreneur", "site internet entreprise construction"]),
    ("Comptable", "comptable", "comptables", ["site web comptable", "site internet fiduciaire", "site internet cabinet comptable"]),
    ("Avocat", "avocat", "avocats", ["site web avocat", "site internet avocat", "site internet cabinet d'avocats"]),
    ("Dentiste", "dentiste", "dentistes", ["site web dentiste", "site internet dentiste", "site internet cabinet dentaire"]),
    ("Immobilier", "immobilier", "agences", ["site web agence immobilière", "site internet agent immobilier"]),
]
TRADES = {"electricien", "couvreur", "plombier", "renovation"}
for name, slug, plural, kws in SECTOR_DEFS:
    trade = slug in TRADES
    AD_GROUPS.append((
        SECTORS, name, "/realisations/", "site-web", slug,
        [f"Site web pour {plural}", "Demande de devis en ligne" if trade else "Vos services, clairement"],
        f"Un site pour {plural} : vos services, votre zone et "
        + ("la demande de devis en ligne." if trade else "un formulaire de contact."),
        kws,
    ))

AD_GROUPS.append((BRAND, "Marque", "/", "", "",
                  ["FDC, studio web à Wavre", "Site officiel de FDC"], None,
                  ["fdc studio web", "fdc wavre", "fdc site web"]))

NEGATIVES = [
    "gratuit", "gratuitement", "wix", "wordpress tutoriel", "tuto", "tutoriel", "formation", "cours",
    "emploi", "job", "stage", "stagiaire", "salaire", "offre d'emploi", "freelance mission", "template",
    "thème", "modèle gratuit", "logiciel", "soi-même", "étudiant", "école", "mémoire", "jimdo", "squarespace",
    "shopify", "e-commerce", "boutique en ligne", "application mobile", "jeux", "hébergement gratuit",
]


def build():
    price_ok = "[" not in PRICE_FROM
    if not price_ok:
        print("! PRICE_FROM is a placeholder: the 'Dès … €/mois' headline is left out.")
    if "[" in DOMAIN:
        print("! DOMAIN is a placeholder: replace it before importing into Google Ads Editor.")

    kw_rows, ad_rows = [], []
    for camp, group, path, p1, p2, extra_h, extra_d, kws in AD_GROUPS:
        heads = list(extra_h) + HEADLINES + ([PRICE_HEADLINE] if price_ok else [])
        heads = heads[:15]
        descs = ([extra_d] if extra_d else []) + DESCRIPTIONS
        descs = descs[:4]
        for i, h in enumerate(heads):
            check(h, H_MAX, f"{group} headline {i + 1}")
        for i, d in enumerate(descs):
            check(d, D_MAX, f"{group} description {i + 1}")
        check(p1, PATH_MAX, f"{group} path1"); check(p2, PATH_MAX, f"{group} path2")
        row = {"Campaign": camp, "Ad group": group, "Ad type": "Responsive search ad",
               "Final URL": DOMAIN + path, "Path 1": p1, "Path 2": p2}
        for i in range(15):
            row[f"Headline {i + 1}"] = heads[i] if i < len(heads) else ""
        for i in range(4):
            row[f"Description {i + 1}"] = descs[i] if i < len(descs) else ""
        ad_rows.append(row)
        for kw in kws:
            kw_rows.append({"Campaign": camp, "Ad group": group, "Keyword": kw, "Criterion Type": "Phrase"})
            kw_rows.append({"Campaign": camp, "Ad group": group, "Keyword": kw, "Criterion Type": "Exact"})
    for camp in (GENERIC, SECTORS):
        for n in NEGATIVES:
            kw_rows.append({"Campaign": camp, "Ad group": "", "Keyword": n, "Criterion Type": "Campaign Negative Phrase"})

    if errors:
        print("\n".join(errors)); sys.exit(1)

    with open(os.path.join(OUT, "keywords.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["Campaign", "Ad group", "Keyword", "Criterion Type"])
        w.writeheader(); w.writerows(kw_rows)
    fields = ["Campaign", "Ad group", "Ad type"] + [f"Headline {i}" for i in range(1, 16)] + \
             [f"Description {i}" for i in range(1, 5)] + ["Path 1", "Path 2", "Final URL"]
    with open(os.path.join(OUT, "ads.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader(); w.writerows(ad_rows)
    print(f"ok: {len(ad_rows)} ads, {len(kw_rows)} keyword rows")


if __name__ == "__main__":
    build()
