# Supabase-bibliotheek (zelf gehost)

`supabase-js-<versie>.js` is de ongewijzigde UMD-bundel `dist/umd/supabase.js`
uit het npm-pakket `@supabase/supabase-js` (MIT, zie `LICENSE-supabase-js.txt`).
Hij staat hier zodat de beheeromgeving geen code van een CDN hoeft te laden.

Huidige versie: **2.120.0**
sha256: `41d8bb734a812c41b876a55beb410fe817b5f3910effa2c0cae5199efdd1e474`

Bijwerken:

```sh
npm pack @supabase/supabase-js@<versie>
tar xzf supabase-supabase-js-<versie>.tgz
cp package/dist/umd/supabase.js docs/admin/vendor/supabase-js-<versie>.js
```

Pas daarna `SUPABASE_JS` in `docs/admin/admin.js` aan, verwijder het oude
bestand en draai `python3 tools/csp.py`.
