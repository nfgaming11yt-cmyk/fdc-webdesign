"""Build the FDC logo SVGs.

Usage:  pip install fonttools && python3 brand/_src/build_logos.py
The wordmark is Figtree (SIL OFL) converted to outlines, so the SVGs need no font.
The symbol is drawn on a 12-unit grid (the same 12 columns as the website), with soft corners:
the square is rounded at 3 units, the three inner shapes at 1 unit.
"""
import os
import urllib.request
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.varLib.instancer import instantiateVariableFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "logos")
FONT = os.path.join(HERE, "Figtree.ttf")
FONT_URL = "https://raw.githubusercontent.com/google/fonts/main/ofl/figtree/Figtree%5Bwght%5D.ttf"

ROUGE, NOIR, BLANC = "#D2352B", "#1D1D1F", "#FFFFFF"

if not os.path.exists(FONT):
    urllib.request.urlretrieve(FONT_URL, FONT)


def instance(wght):
    f = TTFont(FONT)
    return instantiateVariableFont(f, {"wght": wght})


def text_path(font, text, cap_height, x0, baseline, tracking=0.0):
    """Return (svg path d, advance width) for text, scaled so caps are cap_height tall."""
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    upm_cap = font["OS/2"].sCapHeight
    s = cap_height / upm_cap
    x = x0
    ds = []
    for i, ch in enumerate(text):
        name = cmap[ord(ch)]
        pen = SVGPathPen(gs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        tp = TransformPen(pen, (s, 0, 0, -s, x, baseline))
        gs[name].draw(tp)
        ds.append(pen.getCommands())
        x += gs[name].width * s
        if i < len(text) - 1:
            x += tracking * cap_height
    return " ".join(d for d in ds if d), x - x0


def ink_bounds(font, text, cap_height, tracking):
    """Left side bearing of first glyph and right side bearing of last, scaled."""
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    s = cap_height / font["OS/2"].sCapHeight
    glyf = font["glyf"]
    first, last = cmap[ord(text[0])], cmap[ord(text[-1])]
    g1, g2 = glyf[first], glyf[last]
    g1.recalcBounds(glyf); g2.recalcBounds(glyf)
    lsb = g1.xMin * s
    rsb = (gs[last].width - g2.xMax) * s
    return lsb, rsb


# ---- symbol: 12 x 12 grid, unit u ------------------------------------------
def rrect(x, y, w, h, r):
    """Rounded rectangle as a closed path."""
    f = lambda v: f"{v:.3f}".rstrip("0").rstrip(".")
    return (
        f"M{f(x + r)},{f(y)}h{f(w - 2 * r)}a{f(r)},{f(r)} 0 0 1 {f(r)},{f(r)}"
        f"v{f(h - 2 * r)}a{f(r)},{f(r)} 0 0 1 {f(-r)},{f(r)}"
        f"h{f(-(w - 2 * r))}a{f(r)},{f(r)} 0 0 1 {f(-r)},{f(-r)}"
        f"v{f(-(h - 2 * r))}a{f(r)},{f(r)} 0 0 1 {f(r)},{f(-r)}z"
    )


def symbol_path(size, x=0.0, y=0.0):
    u = size / 12
    outer = rrect(x, y, size, size, 3 * u)
    # header bar, column, content block (a page layout that reads as an F)
    rects = [(2, 2, 8, 2), (2, 5, 2, 5), (5, 5, 3, 2)]
    holes = "".join(rrect(x + cx * u, y + cy * u, w * u, h * u, 1 * u) for cx, cy, w, h in rects)
    return outer + holes


def svg(w, h, body, title):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" '
        f'role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
    )


COLORWAYS = {
    # name: (symbol fill, wordmark fill, background for previews)
    "couleur": (ROUGE, NOIR),
    "negatif": (ROUGE, BLANC),
    "noir": (NOIR, NOIR),
    "blanc": (BLANC, BLANC),
}

heavy = instance(700)    # wordmark: bold, round
medium = instance(500)   # descriptor

M = 120.0          # symbol size
GAP = M / 12 * 1.5  # one and a half grid units between the symbol (the F) and "DC"
TRACK = -0.01      # slightly tight tracking, as a fraction of cap height


def build():
    os.makedirs(OUT, exist_ok=True)
    for cw, (c_sym, c_word) in COLORWAYS.items():
        # 1. symbole
        open(os.path.join(OUT, f"fdc-symbole-{cw}.svg"), "w").write(
            svg(M, M, f'<path fill="{c_sym}" fill-rule="evenodd" d="{symbol_path(M)}"/>', "FDC")
        )

        # 2. logo petit: the symbol is the F, followed by "DC" as tall as the symbol
        lsb, rsb = ink_bounds(heavy, "DC", M, TRACK)
        d, adv = text_path(heavy, "DC", M, M + GAP - lsb, M, TRACK)
        w = M + GAP + adv - lsb - rsb
        open(os.path.join(OUT, f"fdc-logo-petit-{cw}.svg"), "w").write(
            svg(w, M,
                f'<path fill="{c_sym}" fill-rule="evenodd" d="{symbol_path(M)}"/>'
                f'<path fill="{c_word}" d="{d}"/>', "FDC")
        )

        # 3. logo grand: symbol + DC, rule, descriptor on the grid below
        u = M / 12
        rule_y = M + 2 * u
        desc_cap = 2 * u
        desc_base = rule_y + 2 * u + desc_cap
        dlsb, _ = ink_bounds(medium, "Studio web à Wavre", desc_cap, 0)
        dd, _ = text_path(medium, "Studio web à Wavre", desc_cap, -dlsb, desc_base, 0.0)
        h = desc_base + 0.35 * desc_cap  # room for descenders
        open(os.path.join(OUT, f"fdc-logo-grand-{cw}.svg"), "w").write(
            svg(w, h,
                f'<path fill="{c_sym}" fill-rule="evenodd" d="{symbol_path(M)}"/>'
                f'<path fill="{c_word}" d="{d}"/>'
                f'<rect fill="{c_word}" x="0" y="{rule_y:.2f}" width="{w:.2f}" height="{u / 5:.2f}" rx="{u / 10:.2f}" opacity=".25"/>'
                f'<path fill="{c_word}" d="{dd}"/>', "FDC, studio web à Wavre")
        )

    # favicon: symbol only, red
    open(os.path.join(HERE, "..", "..", "public", "favicon.svg"), "w").write(
        svg(M, M, f'<path fill="{ROUGE}" fill-rule="evenodd" d="{symbol_path(M)}"/>', "FDC")
    )


if __name__ == "__main__":
    build()
    print("ok")
