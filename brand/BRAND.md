# FDC — Brand guidelines

Version 2 ("Carré doux"), December 2026. Replaces the "FDC Webdesign / Orbite" identity and the first, hard-edged Swiss version of this brand.
Visual reference: open `brand/index.html` in a browser (logos, colours, type, grid on one page).

---

## 1. Name

| | |
|---|---|
| **Brand name** | **FDC** (always capitals, never "Fdc", never "F.D.C.") |
| **Descriptor** | *Studio web à Wavre* (used under the large logo, in titles and in the legal line) |
| **Legal / first mention** | "FDC, studio web à Wavre" |
| **Tagline** | *Votre site, notre affaire.* (replaced *Des sites web carrés.* in December 2026: the pun needed decoding and spoke about us, not the client) |
| Retired | "FDC Webdesign", "fdc/webdesign", "agence" (we are one person: "studio" is honest, "agence" oversells) |

**Domain.** `fdc-webdesign.be` is dropped. Candidates, in order of preference: `fdc.be`, `fdcstudio.be`, `studiofdc.be`, `fdc-studio.be`, `fdcweb.be`. **Availability has not been checked**: look them up on dns.be (or at the registrar) before buying. Short beats descriptive; avoid hyphens if a hyphen-free option is free. Once bought, set `NEXT_PUBLIC_SITE_URL` and the e-mail address in `src/content/site.ts`.

---

## 2. The idea: *notre affaire*

*C’est notre affaire* means: we handle it, it is our job. The site, the hosting, the changes: the client does not have to think about it. That is the whole promise to a roofer, an accountant or a dentist who does not want to think about their website.

The identity is built on a soft square:

- **The symbol is a square with soft corners**: rigorous on the inside, friendly on the outside (*carré, sans la raideur*). Inside it, three white shapes: a full-width bar, a column and a block. It is the wireframe of a web page, and together the shapes read as an **F**. It is also a nod to the *F-pattern*, the way people actually scan a web page: across the top, across again, then down the left.
- **The symbol is drawn on a 12-unit grid**, the same 12 columns as the website. Margins are 2 units, gutters 1 unit. Corners: 3 units on the square, 1 unit on the inner shapes (so the bar and column end in round caps).
- **The website's home hero is the symbol at page scale**, in rounded panels: a pale-pink bar with the headline, an ink column, a red block with the offer, and open space for the explanation.

What *notre affaire* means in practice (use these as a checklist for every piece we publish):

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
- Un prix mensuel affiché, final (TVA non applicable, régime de la franchise).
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
| `-couleur` | Rouge tomate | Encre | Lait, white, Sable, Rose pâle (default) |
| `-negatif` | Rouge tomate | Blanc | Encre |
| `-noir` | Encre | Encre | Light backgrounds when colour is not available (fax, stamp, engraving) |
| `-blanc` | Blanc | Blanc | Rouge or photos |

The F is cut out of the square (transparent), so the background always shows through it.

### Clear space and minimum size

- Clear space on every side: **2 grid units = 1/6 of the symbol's height**. Nothing enters it.
- Minimum sizes: symbole 16 px / 5 mm; logo petit 20 px / 6 mm tall; logo grand 140 px / 35 mm wide (below that, use logo petit).

### Don’t

- Don’t change the corner radii, add shadows, outlines or gradients.
- Don’t recolour the symbol in anything other than Rouge tomate, Encre or Blanc.
- Don’t retype "DC" in another font, or change the spacing.
- Don’t put the colour logo on red or a busy photo: use `-blanc` on red, `-negatif` on Encre.
- Don’t stretch, rotate or rearrange the three shapes.

---

## 5. Colour

One warm red carries the brand; soft tints do the large surfaces, so pages feel calm rather than loud. Hex values are the screen versions.

| Name | Ref. | HEX | RGB | CMYK (approx.) | Use |
|---|---|---|---|---|---|
| **Rouge tomate** | ≈ RAL 3028 | `#D2352B` | 210 53 43 | 0 85 85 10 | Symbol, primary buttons, one red block per screen. White text on it: 4.9:1 (AA). |
| Rouge profond | — | `#B02A21` | 176 42 33 | 0 85 85 28 | Hover, small red text on light (prices, labels) |
| **Encre** | — | `#1D1D1F` | 29 29 31 | 60 40 40 95 | Text, dark panels (column, plan Pro, form, footer) |
| **Rose pâle** | — | `#FCE9E6` | 252 233 230 | 0 8 8 0 | Large soft panels (hero bar), badges, highlighted table column |
| **Sable** | — | `#F1EFEA` | 241 239 234 | 0 1 3 5 | Neutral panels: steps, values, totals, nav pills |
| Lait | — | `#FAF9F7` | 250 249 247 | 0 0 1 2 | Page background |
| Blanc | — | `#FFFFFF` | 255 255 255 | — | Cards, fields, tables |
| Gris doux | — | `#5F5E5B` | 95 94 91 | 0 1 4 63 | Secondary text (≥ 5.5:1 on Lait, Sable, Rose pâle) |
| Trait | — | `#E7E4DF` | 231 228 223 | 0 1 3 9 | Hairline card outlines, table dividers |
| Texte sur encre | — | `#C9C7C3` | 201 199 195 | — | Secondary text on Encre |

**Proportions.** Roughly 50 % Lait, 25 % Sable and Rose pâle, 15 % Encre, 10 % Rouge tomate. Red is still a signal: one red block or one red button per screen view.

Rules: red text only in Rouge profond and at 15 px semibold or larger; never red text on Encre; no gradients; Rose pâle never sits behind red text.

---

## 6. Typography

One family: **Figtree** (Google Fonts, SIL Open Font License, free for commercial use). A geometric sans with soft, open curves: modern and friendly without being childish. Hierarchy comes from size and weight, not from a second typeface.

| Role | Setting | Size (web) |
|---|---|---|
| Display (H1, big numbers) | Figtree 650, tracking −3.5 %, line-height 1.02 | 50–124 px fluid |
| Title (H2/H3, card titles) | Figtree 600, tracking −1.5 %, line-height 1.2 | 20–36 px |
| Body | Figtree 400, line-height 1.6 | 17–19 px |
| Small / meta | Figtree 400 or 600 | 14–15 px |

- Sentence case everywhere, including buttons and labels. No all-caps labels, no letter-spaced eyebrows, no monospace.
- Numbers are tabular (`font-variant-numeric: tabular-nums`) so prices and dates line up.
- Line length 45–75 characters for body text.
- Office documents (Word, Google Docs) without Figtree installed: use **Arial** as fallback; install Figtree from Google Fonts to match. E-mails fall back to Arial.

---

## 7. Grid and layout

- **12 columns**, gutter 16 px, max width 1280 px, side margins 32 px / 20 px.
- **Flush left, ragged right.** No centred text blocks except a single button in a narrow column.
- **Soft corners, one scale:** panels 28 px, cards and FAQ items 20 px, fields 14 px, buttons, badges, tags and toggles fully round (pills).
- **Surfaces, not lines.** Group content in Sable or Rose pâle panels, or white cards with a 1 px Trait outline. No heavy rules; hairlines only inside tables and forms.
- Section title on 8 columns, optional intro on the remaining 4, bottom-aligned.
- **Numbering only for real sequences** (the 4 steps of the method, the J+0 / J+3 / J+17 timeline), shown in small round white badges.
- Buttons: pills, min. 44 px tall (52 px for main calls to action). Primary = Rouge tomate with white text; secondary = 1.5 px outline at 22 % Encre, solid on hover.
- Focus state: 2 px solid outline (Encre, or white on dark), offset 3 px, following the element's radius.
- Shadows: none, except the 1 px lift on the active segment of a toggle.

### Motion

One orchestrated moment only, on the home page: the site is first shown inside a laptop (a phone on mobile), drawn flat in Encre with a Filet base, surrounded by a few floating soft shapes in the brand colours. Scrolling zooms into the screen until it becomes the page. Inside it, the hero's three panels settle in one after the other (a short rise and fade). The device is the only place where depth (a slight lid tilt) is allowed. Everything else is still, apart from feedback on what the user does (pricing toggle, form sent). All motion is disabled under `prefers-reduced-motion`.

---

## 8. Imagery

- **Screens, not stock.** Show sites in simple rounded browser frames (three grey dots and an address pill).
- Photos, when there are some: real people and real places in Brabant wallon (Filip, client premises, actual job sites), shot in daylight, unfiltered. Black-and-white is fine; never tinted red or pink.
- Never: handshakes, laptops on beaches, smiling call-centre models, 3D illustrations, generated images presented as real.
- Icons: avoid. When unavoidable, dots and pills from the symbol's vocabulary (the comparison table uses a red dot for "included").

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

**Mechanics.** Typographic apostrophe (’), non-breaking space before `€ ? ! :` and `%`, "TVA non applicable" stated once near prices (franchise regime: prices are final), dates as "18 décembre 2026", times as "14 h".

---

## 10. Honesty rules (non-negotiable)

- **No mention of AI** anywhere: site, ads, e-mails, devis.
- **No fake proof**: no testimonials, ratings, client logos, "X clients satisfaits", "le plus choisi", "n°1", "meilleur". Réalisations shows real, live projects only (no demos, no invented businesses), shown with the client’s agreement.
- **Only the promises in §3.** A new promise (e.g. "réponse en 24 h") needs Filip’s decision first, because it becomes a commitment everywhere at once.
- **Placeholders stay bracketed** until Filip provides the real value: `[BE0XXX.XXX.XXX]` (enterprise number, not attributed yet), `[À préciser …]`.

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
