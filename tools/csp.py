#!/usr/bin/env python3
"""
Zet in elke pagina onder docs/ een Content-Security-Policy als <meta>-tag.

GitHub Pages stuurt geen eigen HTTP-headers mee, dus de meta-variant is hier
de enige mogelijkheid. Eén beperking hoort daarbij: frame-ancestors werkt
alleen als echte header en wordt in een meta-tag genegeerd. Bescherming tegen
clickjacking zit er dus niet in; dat lukt pas met een proxy als Cloudflare.

De inline scripts krijgen een hash in plaats van 'unsafe-inline'. Voor stijl
is dat niet haalbaar: de pagina's gebruiken honderden style-attributen, en
daar bestaat geen werkbare hash-variant voor.

Belangrijk: niet elk inline script krijgt een hash. Zou dit script blind alles
hashen wat in de uiteindelijke HTML staat, dan zet het een script dat een
aanvaller in een pagina weet te krijgen (bijvoorbeeld via een projectnaam uit
de beheeromgeving) zelf op de witte lijst. Daarom:
  - alleen <script data-eigen>-blokken krijgen een hash. Dat attribuut zet je
    zelf op elk inline script dat bij de site hoort;
  - JSON-LD (type="application/ld+json") wordt niet uitgevoerd en heeft geen
    hash nodig;
  - pagina's onder projecten/ worden opgebouwd uit gegevens uit Supabase en
    hebben geen eigen inline scripts. Daar krijgt niets een hash;
  - inline event-handlers (onclick=...) alleen als de code letterlijk in
    EIGEN_HANDLERS hieronder staat.
Een inline script zonder data-eigen wordt gemeld en geblokkeerd door de
browser. Voeg je een nieuw inline script toe, zet er dan data-eigen op.

Draai dit na elke wijziging aan de pagina's onder docs/:  python3 tools/csp.py
"""
import base64
import hashlib
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"

MERK = '<meta http-equiv="Content-Security-Policy"'

# Inline <script>-blokken zonder src: groep 1 zijn de attributen, groep 2 de inhoud.
SCRIPTS = re.compile(r'<script(?![^>]*\ssrc=)([^>]*)>(.*?)</script>', re.S)
HANDLERS = re.compile(r'\son(?:click|error|load|change|submit)="([^"]*)"')
EIGEN = re.compile(r'\sdata-eigen(?:[\s=>]|$)')
JSON_LD = re.compile(r'\stype=["\']?application/ld\+json', re.I)

# Pagina's die uit Supabase-gegevens worden opgebouwd. Hier hoort geen enkel
# inline script te staan, dus hier wordt ook niets op de witte lijst gezet.
GEGENEREERD_UIT_DATABASE = ("projecten/",)

# De enige inline event-handlers die op de site horen. Staat er een andere
# in een pagina, dan krijgt die geen hash (en weigert de browser hem).
EIGEN_HANDLERS = {
    "window.resetCookieConsent && window.resetCookieConsent()",
    "this.style.display='none';this.nextElementSibling.style.display='flex';",
}


def hash_van(inhoud: str) -> str:
    digest = hashlib.sha256(inhoud.encode("utf-8")).digest()
    return "'sha256-" + base64.b64encode(digest).decode("ascii") + "'"


def eigen_scripts(html: str, pad: str) -> list[str]:
    """Inhoud van de inline scripts die bij de site horen (zie de uitleg bovenaan)."""
    uit = []
    database = pad.startswith(GEGENEREERD_UIT_DATABASE)
    for m in SCRIPTS.finditer(html):
        attrs, inhoud = m.group(1), m.group(2)
        if not inhoud or JSON_LD.search(attrs):
            continue
        if database:
            print(f"LET OP: inline script in {pad} genegeerd (pagina uit de database "
                  f"mag geen inline scripts bevatten): {inhoud.strip()[:60]!r}")
        elif not EIGEN.search(attrs):
            print(f"LET OP: inline script zonder data-eigen in {pad} krijgt geen hash: "
                  f"{inhoud.strip()[:60]!r}")
        else:
            uit.append(inhoud)
    return uit


def eigen_handlers(html: str, pad: str) -> list[str]:
    uit = []
    for m in HANDLERS.finditer(html):
        if m.group(1) in EIGEN_HANDLERS and not pad.startswith(GEGENEREERD_UIT_DATABASE):
            uit.append(m.group(1))
        else:
            print(f"LET OP: onbekende event-handler in {pad} krijgt geen hash: {m.group(1)[:60]!r}")
    return uit


def beleid(html: str, pad: str) -> str:
    scripts = dict.fromkeys(hash_van(c) for c in eigen_scripts(html, pad))
    handlers = dict.fromkeys(hash_van(c) for c in eigen_handlers(html, pad))

    script_src = ["'self'", *scripts]
    # Een onclick of onerror in de tag zelf draait niet op een gewone hash; dat
    # vraagt om 'unsafe-hashes' plus de hash van precies die ene regel code.
    if handlers:
        script_src.append("'unsafe-hashes'")
        script_src.extend(handlers)

    connect_src = ["'self'", "https://api.web3forms.com"]
    frame_src = ["https://www.youtube.com", "https://www.youtube-nocookie.com"]
    img_src = ["'self'", "data:", "https://img.youtube.com"]

    # De beheeromgeving haalt de Supabase-bibliotheek van een CDN en praat met
    # het Supabase-project zelf. Alleen die pagina krijgt die uitzondering.
    if pad.startswith("admin/"):
        script_src.append("https://cdn.jsdelivr.net")
        connect_src.extend(["https://*.supabase.co", "https://cdn.jsdelivr.net"])
        img_src.append("https://*.supabase.co")

    return "; ".join([
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "script-src " + " ".join(script_src),
        "style-src 'self' 'unsafe-inline'",
        "img-src " + " ".join(img_src),
        "font-src 'self'",
        "connect-src " + " ".join(connect_src),
        "form-action 'self' https://api.web3forms.com",
        "frame-src " + " ".join(frame_src),
        "upgrade-insecure-requests",
    ])


def main() -> None:
    aangepast = overgeslagen = vervangen = 0
    for bestand in sorted(DOCS.rglob("*.html")):
        html = bestand.read_text(encoding="utf-8")
        pad = str(bestand.relative_to(DOCS))

        if 'http-equiv="refresh"' in html:
            overgeslagen += 1
            continue

        # Een eerdere CSP eerst weghalen, zodat opnieuw draaien de hashes
        # bijwerkt in plaats van een tweede regel toe te voegen.
        nieuw = re.sub(r'\n?[ \t]*' + re.escape(MERK) + r'[^>]*>', "", html)
        if nieuw != html:
            vervangen += 1
        html = nieuw

        tag = f'  {MERK} content="{beleid(html, pad)}">'
        plek = html.find("<head>")
        if plek == -1:
            print(f"geen <head>, overgeslagen: {pad}")
            overgeslagen += 1
            continue

        html = html[: plek + 6] + "\n" + tag + html[plek + 6 :]
        bestand.write_text(html, encoding="utf-8")
        aangepast += 1

    print(f"CSP gezet in {aangepast} pagina's "
          f"({vervangen} bijgewerkt, {overgeslagen} overgeslagen).")


if __name__ == "__main__":
    main()
