/**
 * JSON voor binnen een <script type="application/ld+json">-blok.
 *
 * JSON.stringify laat < en > gewoon staan. Een tekst als
 * `Demo</script><script>alert(1)</script>` sluit dan het scriptblok en opent
 * een eigen script. Door <, > en & als \u-escape te schrijven blijft het
 * geldige JSON met precies dezelfde betekenis, maar ziet de browser er nooit
 * een tag in. Gebruik dit voor elk JSON-LD-blok (set:html={jsonLd(...)}).
 */
export function jsonLd(waarde: unknown): string {
  return JSON.stringify(waarde)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}
