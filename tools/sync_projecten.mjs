/**
 * Haalt de gepubliceerde projecten uit Supabase, zet het beeldmateriaal lokaal
 * neer als WebP en schrijft docs/data/projecten.json.
 *
 * Draaien:  node tools/sync_projecten.mjs
 * De GitHub Action `projecten-sync` doet dit automatisch; daarna draait
 * tools/build_projecten.py om de HTML opnieuw te genereren.
 *
 * Leest de Supabase-gegevens uit docs/admin/config.js, zodat er maar één plek
 * is waar ze staan. De 'anon public'-sleutel is bedoeld om openbaar te zijn.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONFIG = path.join(ROOT, "docs/admin/config.js");
const BEELD_MAP = path.join(ROOT, "docs/assets/projecten");
const DATA = path.join(ROOT, "docs/data/projecten.json");

function leesConfig(bron) {
  const pak = (sleutel) =>
    bron.match(new RegExp(`${sleutel}\\s*:\\s*["']([^"']*)["']`))?.[1] || "";
  return {
    url: pak("SUPABASE_URL").replace(/\/+$/, ""),
    key: pak("SUPABASE_ANON_KEY"),
    bucket: pak("BUCKET") || "project-media",
  };
}

// De view projecten_openbaar (supabase/schema.sql) geeft alleen gepubliceerde
// projecten en laat de opdrachtgever leeg als die niet getoond mag worden. De
// tabel zelf geeft de kolom opdrachtgever niet meer aan de anon-sleutel.
const KOLOMMEN = [
  "slug", "naam", "opdrachtgever", "opdrachtgever_tonen", "locatie", "periode",
  "samenvatting", "werkzaamheden", "resultaten", "diensten", "afbeeldingen",
  "status", "volgorde",
].join(",");

async function haalProjecten({ url, key }) {
  const query = new URLSearchParams({
    select: KOLOMMEN,
    status: "eq.gepubliceerd",
    order: "volgorde.asc,naam.asc",
  });
  const res = await fetch(`${url}/rest/v1/projecten_openbaar?${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  if (!res.ok) {
    throw new Error(`Supabase gaf ${res.status}: ${await res.text()}`);
  }
  return res.json();
}

// Een slug wordt een bestandsnaam en een map op de website. Hij komt uit de
// database, dus alleen kleine letters, cijfers en losse streepjes; zo kan een
// slug als "../../index" nooit buiten de bedoelde map schrijven. Dezelfde regel
// staat in tools/build_projecten.py en als CHECK in supabase/schema.sql.
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SLUG_MAX = 80;
const geldigeSlug = (slug) =>
  typeof slug === "string" && slug.length <= SLUG_MAX && SLUG_RE.test(slug);

// Groter dan dit is geen projectfoto meer; de bucket staat zelf op 10 MB.
const MAX_BEELD_BYTES = 15 * 1024 * 1024;

/** Pad binnen `map`, of een fout als het er (via ../ of zo) buiten valt. */
function binnen(map, naam) {
  const doel = path.resolve(map, naam);
  if (!doel.startsWith(path.resolve(map) + path.sep)) {
    throw new Error(`Geweigerd: ${naam} valt buiten ${map}`);
  }
  return doel;
}

/**
 * Downloadt een afbeelding uit de eigen Supabase-bucket en zet hem om naar
 * WebP. Alleen URL's uit de publieke map van die bucket worden opgehaald; een
 * willekeurige URL in de database levert dus geen download van elders op.
 */
async function haalBeeld(sharp, bronUrl, basisnaam, mediaPrefix) {
  let bron;
  try { bron = new URL(bronUrl); } catch { throw new Error(`ongeldige URL ${bronUrl}`); }
  // new URL() lost ../ al op, dus de prefix-controle kijkt naar het echte pad.
  if (!bron.href.startsWith(mediaPrefix)) {
    throw new Error(`URL valt buiten ${mediaPrefix}: ${bronUrl}`);
  }
  const res = await fetch(bron, { redirect: "error" });
  if (!res.ok) throw new Error(`Kon ${bronUrl} niet ophalen (${res.status})`);
  const ruw = Buffer.from(await res.arrayBuffer());
  if (ruw.length > MAX_BEELD_BYTES) throw new Error(`${bronUrl} is groter dan 15 MB`);

  const data = await sharp(ruw)
    .rotate()                                  // EXIF-oriëntatie toepassen
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toBuffer();
  const meta = await sharp(data).metadata();
  // Altijd .webp: de extensie komt nooit uit de database.
  const naam = `${basisnaam}.webp`;
  await fs.writeFile(binnen(BEELD_MAP, naam), data);
  return { url: `/assets/projecten/${naam}`, breedte: meta.width, hoogte: meta.height };
}

async function main() {
  const cfg = leesConfig(await fs.readFile(CONFIG, "utf8"));
  if (!cfg.url || !cfg.key) {
    console.log("Supabase is nog niet ingesteld in docs/admin/config.js — niets te doen.");
    return;
  }

  // sharp is verplicht: zonder omzetting zou het origineel met een extensie
  // uit de database op de website komen. Liever een mislukte run.
  let sharp;
  try {
    ({ default: sharp } = await import("sharp"));
  } catch {
    throw new Error("sharp ontbreekt. Installeer eerst de afhankelijkheden: npm ci --prefix tools");
  }
  const mediaPrefix = `${cfg.url}/storage/v1/object/public/${cfg.bucket}/`;

  const rijen = await haalProjecten(cfg);
  console.log(`${rijen.length} gepubliceerd(e) project(en) opgehaald.`);

  await fs.rm(BEELD_MAP, { recursive: true, force: true });
  await fs.mkdir(BEELD_MAP, { recursive: true });

  const projecten = [];
  for (const r of rijen) {
    if (!geldigeSlug(r.slug)) {
      console.error(`FOUT: project "${r.naam}" overgeslagen, ongeldige slug ${JSON.stringify(r.slug)} ` +
        `(alleen a-z, 0-9 en streepjes, max. ${SLUG_MAX} tekens)`);
      process.exitCode = 1;
      continue;
    }
    const afbeeldingen = [];
    const bron = Array.isArray(r.afbeeldingen) ? r.afbeeldingen : [];
    for (const [i, a] of bron.entries()) {
      if (!a?.url) continue;
      try {
        const beeld = await haalBeeld(sharp, a.url, `${r.slug}-${i + 1}`, mediaPrefix);
        afbeeldingen.push({ ...beeld, alt: a.alt || "", bijschrift: a.bijschrift || "" });
      } catch (e) {
        console.warn(`  afbeelding ${i + 1} van "${r.naam}" overgeslagen: ${e.message}`);
      }
    }
    // docs/data/projecten.json staat openbaar op de website. De naam van de
    // opdrachtgever komt er alleen in als die getoond mag worden.
    const tonen = !!r.opdrachtgever_tonen;
    projecten.push({
      slug: r.slug,
      naam: r.naam,
      opdrachtgever: tonen ? r.opdrachtgever || "" : "",
      opdrachtgever_tonen: tonen,
      locatie: r.locatie || "",
      periode: r.periode || "",
      status: "gepubliceerd",
      volgorde: r.volgorde ?? 100,
      diensten: r.diensten || [],
      samenvatting: r.samenvatting || "",
      werkzaamheden: r.werkzaamheden || [],
      resultaten: r.resultaten || [],
      afbeeldingen,
    });
  }

  // Concepten die alleen lokaal bestaan (zoals de voorbeeldinvulling) blijven staan,
  // tenzij Supabase inmiddels een project met dezelfde slug publiceert.
  let bestaand = { projecten: [] };
  try { bestaand = JSON.parse(await fs.readFile(DATA, "utf8")); } catch { /* eerste keer */ }
  const gepubliceerdeSlugs = new Set(projecten.map((p) => p.slug));
  const concepten = (bestaand.projecten || [])
    .filter((p) => p.status !== "gepubliceerd" && !gepubliceerdeSlugs.has(p.slug));

  const uit = {
    _toelichting: bestaand._toelichting,
    bijgewerkt: new Date().toISOString().slice(0, 10),
    projecten: [...projecten, ...concepten],
  };
  await fs.writeFile(DATA, JSON.stringify(uit, null, 2) + "\n");
  console.log(`docs/data/projecten.json bijgewerkt (${uit.projecten.length} project(en) totaal).`);
}

main().catch((e) => { console.error(e); process.exit(1); });
