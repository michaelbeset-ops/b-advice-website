-- ══════════════════════════════════════════════════════════════════════════
-- B-Advice — beveiligingsupdate december 2026
--
-- Voor een Supabase-project dat al is ingericht met supabase/schema.sql.
-- Plak dit bestand in Supabase onder  SQL Editor → New query  en druk op Run.
-- Het is veilig om opnieuw te draaien. (Een nieuw project hoeft dit niet: de
-- regels hieronder staan ook in supabase/schema.sql.)
--
-- Wat het doet, in het kort:
--   1. Een webadres (slug) mag alleen nog kleine letters, cijfers en losse
--      streepjes bevatten, maximaal 80 tekens.
--   2. De hulpfunctie is_beheerder() is niet meer aan te roepen zonder login.
--   3. De naam van de opdrachtgever is met de openbare sleutel niet meer op te
--      vragen als "naam tonen" uitstaat.
--   4. Nieuwe weergave projecten_openbaar voor de publicatie-workflow.
--   5. De fotomap accepteert alleen JPG, PNG en WebP tot 10 MB, en de lijst
--      met alle bestanden is alleen nog zichtbaar voor beheerders.
--
-- Let op: draai dit vóórdat de nieuwe versie van tools/sync_projecten.mjs
-- draait; die leest uit projecten_openbaar.
-- ══════════════════════════════════════════════════════════════════════════

-- ── 1. Vorm van het webadres ──────────────────────────────────────────────
-- De slug wordt een map en een URL op de website (/projecten/<slug>/). Een
-- slug als "../../index" kon daardoor buiten de projectenmap schrijven.
alter table public.projecten drop constraint if exists projecten_slug_formaat;
alter table public.projecten add constraint projecten_slug_formaat
  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80) not valid;
-- Staat er al een afwijkende slug in de tabel, dan krijg je een waarschuwing
-- in plaats van een fout. Pas die slug dan aan en draai dit opnieuw.
do $$
begin
  alter table public.projecten validate constraint projecten_slug_formaat;
exception when check_violation then
  raise warning 'Er staan projecten met een ongeldige slug in de tabel. Pas die aan '
                '(alleen a-z, 0-9 en streepjes) en draai dit script opnieuw.';
end $$;

-- ── 2. is_beheerder() alleen voor ingelogde gebruikers ───────────────────
-- Een functie is standaard voor iedereen uitvoerbaar. De policies die hem
-- gebruiken gelden alleen voor ingelogde gebruikers.
revoke execute on function public.is_beheerder() from public, anon;
grant execute on function public.is_beheerder() to authenticated;

-- ── 3. Opdrachtgever niet leesbaar met de openbare sleutel ───────────────
-- De beveiliging per rij (RLS) liet elk gepubliceerd project zien, inclusief
-- de kolom opdrachtgever — ook als "naam tonen" uitstond. Met de openbare
-- sleutel (anon) zijn nu alle kolommen leesbaar behalve opdrachtgever.
revoke select on public.projecten from anon;
grant select (id, slug, naam, opdrachtgever_tonen, locatie, periode, samenvatting,
              werkzaamheden, resultaten, diensten, afbeeldingen, status, volgorde,
              aangemaakt_op, bijgewerkt_op)
  on public.projecten to anon;

-- ── 4. Openbare weergave voor de publicatie-workflow ─────────────────────
-- Alleen gepubliceerde projecten, en de opdrachtgever alleen als die getoond
-- mag worden. De view draait bewust met de rechten van de eigenaar, omdat
-- anon de kolom opdrachtgever zelf niet mag lezen. De Supabase Security
-- Advisor meldt dit als "Security Definer View"; dat is hier de bedoeling.
create or replace view public.projecten_openbaar
  with (security_invoker = false, security_barrier = true) as
select id, slug, naam,
       case when opdrachtgever_tonen then opdrachtgever else '' end as opdrachtgever,
       opdrachtgever_tonen, locatie, periode, samenvatting, werkzaamheden,
       resultaten, diensten, afbeeldingen, status, volgorde, bijgewerkt_op
from public.projecten
where status = 'gepubliceerd';

-- Supabase geeft nieuwe views standaard alle rechten, ook wijzigen. Via deze
-- view zou dat de beveiliging omzeilen, dus alleen lezen.
revoke all on public.projecten_openbaar from public, anon, authenticated;
grant select on public.projecten_openbaar to anon, authenticated;

-- ── 5. Fotomap ────────────────────────────────────────────────────────────
-- Alleen afbeeldingen (JPG, PNG, WebP) en maximaal 10 MB per bestand.
update storage.buckets
   set file_size_limit    = 10485760,
       allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
 where id = 'project-media';

-- Foto's blijven gewoon via hun URL op de website te zien (de map is
-- openbaar). Wat verdwijnt is de mogelijkheid om met de openbare sleutel de
-- volledige bestandslijst op te vragen, ook van foto's bij concepten.
drop policy if exists "projectbeeld is openbaar leesbaar" on storage.objects;
drop policy if exists "beheerders mogen beeld bekijken" on storage.objects;
create policy "beheerders mogen beeld bekijken"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'project-media' and public.is_beheerder());

-- ══════════════════════════════════════════════════════════════════════════
-- Daarna nog twee instellingen in het Supabase-dashboard (zie
-- BEHEEROMGEVING.md, stap 3):
--   - Authentication → Sign In / Providers → Email:
--       "Allow new users to sign up" UIT.
--   - Tweestapsverificatie (MFA) aan voor elke beheerder.
-- ══════════════════════════════════════════════════════════════════════════
