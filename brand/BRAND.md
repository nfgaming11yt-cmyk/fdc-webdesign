# FDC — Brand guidelines

Version 1, December 2026. Replaces the "FDC Webdesign / Orbite" identity.
Visual reference: open `brand/index.html` in a browser (logos, colours, type, grid on one page).

---

## 1. Name

| | |
|---|---|
| **Brand name** | **FDC** (always capitals, never "Fdc", never "F.D.C.") |
| **Descriptor** | *Studio web à Wavre* (used under the large logo, in titles and in the legal line) |
| **Legal / first mention** | "FDC, studio web à Wavre" |
| **Tagline** | *Des sites web carrés.* |
| Retired | "FDC Webdesign", "fdc/webdesign", "agence" (we are one person: "studio" is honest, "agence" oversells) |

**Domain.** `fdc-webdesign.be` is dropped. Candidates, in order of preference: `fdc.be`, `fdcstudio.be`, `studiofdc.be`, `fdc-studio.be`, `fdcweb.be`. **Availability has not been checked**: look them up on dns.be (or at the registrar) before buying. Short beats descriptive; avoid hyphens if a hyphen-free option is free. Once bought, set `NEXT_PUBLIC_SITE_URL` and the e-mail address in `src/content/site.ts`.

---

## 2. The idea: *carré*

In Belgian French, *c’est carré* means: done properly, on time, no loose ends. That is the whole promise to a roofer, an accountant or a dentist who does not want to think about their website.

The identity takes the word literally:

- **The symbol is a square.** Inside it, three white shapes: a full-width bar, a column and a block. It is the wireframe of a web page, and together the shapes read as an **F**. It is also a nod to the *F-pattern*, the way people actually scan a web page: across the top, across again, then down the left.
- **The symbol is drawn on a 12-unit grid**, the same 12 columns as the website. Margins are 2 units, gutters 1 unit.
- **The website's home hero is the symbol at page scale**: a red header bar with the headline, a black column, a red block with the offer, and empty space for the explanation.

What *carré* means in practice (use these as a checklist for every piece we publish):

1. **Clair** — one price per month, what is included written out, no jargon.
2. **Tenu** — dates are commitments: maquette in 72 h, online in 14 days.
3. **Net** — nothing decorative that does not help the reader.
4. **Direct** — one person, who answers.

---

## 3. Positioning

**For** independents and small businesses in Brabant wallon and Brussels (trades, liberal professions, local services) **who** need a website that brings in requests but have no time to manage one, **FDC is** a one-person web studio in Wavre **that** builds, hosts and maintains their site for a fixed monthly price. **Unlike** freelancers who disappear after delivery or agencies with account managers, **you always talk to the person who builds your site**, and you see your maquette before you pay anything.

**Proof we can show today** (and only these, see §10):
- Maquette gratuite en 72 h, sans engagement.
- En ligne 14 jours après validation de la maquette.
- Un prix mensuel affiché, HTVA.
- Un seul interlocuteur.
- Basé à Wavre.

---

## 4. Logo

Files: `brand/logos/` (SVG, vector, no font needed) and `brand/logos/png/` (PNG exports). Regenerate with `python3 brand/_src/build_logos.py` then `node brand/_src/export.mjs`.

### The three versions

| Version | File | Use it for |
|---|---|---|
| **Symbole** (logo only) | `fdc-symbole-*.svg` | Favicon, app/social avatar, stamp on documents, anywhere square or under 80 px wide |
| **Logo petit** (symbol + DC) | `fdc-logo-petit-*.svg` | Website nav, e-mail signature, invoice/devis header, Google Ads image, anything compact |
| **Logo grand** (symbol + DC + rule + descriptor) | `fdc-logo-grand-*.svg` | Footer, cover pages, signage, van/vehicle, first slide, business card front |

In both lockups the red square **is** the F: the wordmark is the symbol followed by "DC". Never write "FDC" next to the symbol (that reads "F-FDC").

### Colourways

| File suffix | Symbol | Letters | On |
|---|---|---|---|
| `-couleur` | Rouge | Noir | Paper or white (default) |
| `-negatif` | Rouge | Blanc | Noir |
| `-noir` | Noir | Noir | Light backgrounds when colour is not available (fax, stamp, engraving) |
| `-blanc` | Blanc | Blanc | Rouge or photos |

The F is cut out of the square (transparent), so the background always shows through it.

### Clear space and minimum size

- Clear space on every side: **2 grid units = 1/6 of the symbol's height**. Nothing enters it.
- Minimum sizes: symbole 16 px / 5 mm; logo petit 20 px / 6 mm tall; logo grand 140 px / 35 mm wide (below that, use logo petit).

### Don’t

- Don’t round the square’s corners, add shadows, outlines or gradients.
- Don’t recolour the symbol in anything other than Rouge, Noir or Blanc.
- Don’t retype "DC" in another font, or change the spacing.
- Don’t put the colour logo on a red or a busy photo: use `-blanc` on red, `-negatif` on black.
- Don’t stretch, rotate or rearrange the three shapes.

---

## 5. Colour

Named after RAL references, the colour system the trades we work for already use (painters, joiners, sign makers). Hex values are the screen versions.

| Name | Ref. | HEX | RGB | CMYK (approx.) | Use |
|---|---|---|---|---|---|
| **Rouge signal** | RAL 3020 | `#C1121C` | 193 18 28 | 0 91 85 24 | Symbol, primary buttons, one block per screen. White text on it passes AA (6.2:1). |
| Rouge foncé | — | `#9A0E16` | 154 14 22 | 0 91 86 40 | Hover/pressed state only |
| **Noir** | RAL 9005 | `#0A0A0A` | 10 10 10 | 60 40 40 100 (rich black) | Text, dark sections, rules |
| **Blanc signal** | RAL 9016 | `#F4F4F2` | 244 244 242 | 0 0 1 4 | Page background |
| Blanc | — | `#FFFFFF` | 255 255 255 | — | Cards, form fields, tables |
| Acier | — | `#5A5A58` | 90 90 88 | 0 0 2 65 | Secondary text on light (6.4:1) |
| Trait | ≈ RAL 7035 | `#D6D6D2` | 214 214 210 | 0 0 2 16 | Thin dividers inside tables only |
| Texte sur noir | — | `#BDBDB8` | 189 189 184 | — | Secondary text on Noir |

**Proportions.** Roughly 60 % Blanc signal, 30 % Noir, 10 % Rouge. Red is a signal: if everything is red, nothing is. One red block or one red button per screen view.

Rules: red text only at 15 px bold or larger; never red on black for text (3.2:1, fails); no tints, no gradients.

---

## 6. Typography

One family: **Archivo** (Google Fonts, SIL Open Font License, free for commercial use). It is a grotesque with a width axis, so the brand uses **two widths of the same face** instead of two typefaces.

| Role | Setting | Size (web) |
|---|---|---|
| Display (H1, big numbers) | Archivo **Expanded 125 %**, ExtraBold 800, tracking −3 %, line-height 0.96 | 52–136 px fluid |
| Title (H2/H3, card titles) | Archivo 112 % width, Bold 700, tracking −1.5 %, line-height 1.1 | 20–36 px |
| Body | Archivo 100 %, Regular 400, line-height 1.55 | 17–19 px |
| Small / meta | Archivo 100 %, Regular or SemiBold 600 | 14–15 px |

- Sentence case everywhere, including buttons and labels. No all-caps labels, no letter-spaced eyebrows.
- Numbers are tabular (`font-variant-numeric: tabular-nums`) so prices and dates line up.
- Line length 45–75 characters for body text.
- Office documents (Word, Google Docs) without Archivo installed: use **Arial** as fallback; install Archivo from Google Fonts to match.

---

## 7. Grid and layout

- **12 columns**, gutter 20 px (desktop) / 12 px (mobile), max width 1360 px, side margins 32 px / 20 px.
- **Flush left, ragged right.** No centred text blocks except a single button in a narrow column.
- **Square corners, always.** Buttons, cards, fields, images, badges.
- **Rules carry the structure**: a 2 px Noir rule sits above every section title; content blocks start under a 2 px rule. Thin 1 px Trait lines only inside tables.
- Section title on 8 columns, optional intro on the remaining 4.
- **Numbering only for real sequences** (the 4 steps of the method, the J+0 / J+3 / J+17 timeline). Never number things that are not in order.
- Buttons: rectangles, min. 44 px tall (52 px for main calls to action). Primary = Rouge with white text; secondary = 2 px Noir outline.
- Focus state: 3 px solid outline (Noir, or white on dark), offset 3 px.

### Motion

One orchestrated moment only: the home hero assembles like the symbol (bar grows from the left, column drops, block slides in, then the text appears). Everything else is still, apart from feedback on what the user does (pricing toggle, form sent). All motion is disabled under `prefers-reduced-motion`.

---

## 8. Imagery

- **Screens, not stock.** Show sites in plain square frames (a 2 px black border and a one-line address bar).
- Photos, when there are some: real people and real places in Brabant wallon (Filip, client premises, actual job sites), shot in daylight, unfiltered. Black-and-white is fine; never tinted red.
- Never: handshakes, laptops on beaches, smiling call-centre models, 3D illustrations, generated images presented as real.
- Icons: avoid. When unavoidable, solid squares and bars from the symbol's vocabulary (the comparison table uses a red square for "included").

---

## 9. Voice and tone

**We sound like a good tradesperson writing a quote**: precise, polite, short, no sales talk.

| We are | We are not |
|---|---|
| Direct ("Votre site est en ligne en 14 jours.") | Hyped ("Boostez votre présence digitale !") |
| Concrete (numbers, dates, what is included) | Vague ("des solutions sur mesure") |
| Polite, *vouvoiement* always | Familiar, or stiff and administrative |
| Belgian French (TVA, HTVA, GSM, *septante*, *nonante*) | French-from-France marketing |
| Honest about being small and new | Pretending to be an agency |

**Who speaks.** On the website, the studio speaks: "on" ("On s’y met."). In e-mails, devis and calls, Filip speaks: "je", signed by name. The À propos page is in Filip’s voice.

**Words.**

| Use | Avoid |
|---|---|
| site, site web | solution digitale, écosystème |
| maquette | prototype, wireframe, mockup |
| abonnement, par mois | forfait récurrent, MRR |
| être trouvé sur Google | SEO, référencement naturel (except in the price table) |
| modification | ticket, requête |
| Demander ma maquette (CTA, identical everywhere) | Cliquez ici, En savoir plus, Découvrir |

**Mechanics.** Typographic apostrophe (’), non-breaking space before `€ ? ! :` and `%`, "HTVA" after every price, dates as "18 décembre 2026", times as "14 h".

---

## 10. Honesty rules (non-negotiable)

- **No mention of AI** anywhere: site, ads, e-mails, devis.
- **No fake proof**: no testimonials, ratings, client logos, "X clients satisfaits", "le plus choisi", "n°1", "meilleur". Demo projects are labelled *démo* and the businesses are called fictional.
- **Only the promises in §3.** A new promise (e.g. "réponse en 24 h") needs Filip’s decision first, because it becomes a commitment everywhere at once.
- **Placeholders stay bracketed** until Filip provides the real value: `[59]` `[99]` `[149]` €/mois, `[790]` € création, `[EMAIL]`, `[TÉLÉPHONE]`, `[BE0XXX.XXX.XXX]`, `[IBAN]`, `[ADRESSE]`, `[À préciser …]`.

---

## 11. Where everything is

```
brand/
  BRAND.md              this file
  index.html            visual brand sheet (logos, colours, type, grid)
  logos/                SVG logos, 3 versions x 4 colourways
  logos/png/            PNG exports (1x / 4x) for e-mail, Ads, social
  copy/COPY.md          taglines, boilerplate, page copy, profiles
  sea/                  Google Ads plan + Google Ads Editor CSVs
  emails/               e-mail templates (text) + HTML layout and signature
  devis/                devis (quote) template, HTML to print as PDF
  _src/                 scripts that generate the logos and PNG/PDF exports
```
