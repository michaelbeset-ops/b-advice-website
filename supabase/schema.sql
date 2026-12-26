-- ══════════════════════════════════════════════════════════════════════════
-- B-Advice — database voor de projectenbeheeromgeving
--
-- Plak dit bestand in Supabase onder  SQL Editor → New query  en druk op Run.
-- Eén keer uitvoeren is genoeg; het script is veilig om opnieuw te draaien.
-- ══════════════════════════════════════════════════════════════════════════

-- ── 1. Tabel ──────────────────────────────────────────────────────────────
create table if not exists public.projecten (
  id                  uuid primary key default gen_random_uuid(),
  slug                text unique not null,
  naam                text not null,
  opdrachtgever       text        not null default '',
  -- Aan/uit-veld: de naam van de opdrachtgever verschijnt alleen op de website
  -- als publicatie is toegestaan.
  opdrachtgever_tonen boolean     not null default false,
  locatie             text        not null default '',
  periode             text        not null default '',
  samenvatting        text        not null default '',
  werkzaamheden       jsonb       not null default '[]'::jsonb,
  resultaten          jsonb       not null default '[]'::jsonb,
  diensten            jsonb       not null default '[]'::jsonb,
  afbeeldingen        jsonb       not null default '[]'::jsonb,
  status              text        not null default 'concept'
                        check (status in ('concept', 'gepubliceerd')),
  volgorde            integer     not null default 100,
  aangemaakt_op       timestamptz not null default now(),
  bijgewerkt_op       timestamptz not null default now()
);

create index if not exists projecten_status_volgorde_idx
  on public.projecten (status, volgorde);

-- De slug wordt een map en een URL op de website (/projecten/<slug>/). Alleen
-- kleine letters, cijfers en losse streepjes, maximaal 80 tekens. Zo kan een
-- slug als "../../index" nooit buiten de projectenmap terechtkomen. Dezelfde
-- regel controleren tools/build_projecten.py en tools/sync_projecten.mjs.
alter table public.projecten drop constraint if exists projecten_slug_formaat;
alter table public.projecten add constraint projecten_slug_formaat
  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80) not valid;
-- "not valid" + losse validatie: staat er al een afwijkende slug in de tabel,
-- dan geeft dit een waarschuwing in plaats van dat het hele script stopt.
-- Nieuwe en gewijzigde projecten worden hoe dan ook gecontroleerd.
do $$
begin
  alter table public.projecten validate constraint projecten_slug_formaat;
exception when check_violation then
  raise warning 'Er staan projecten met een ongeldige slug in de tabel. Pas die aan '
                '(alleen a-z, 0-9 en streepjes) en draai dit script opnieuw.';
end $$;

-- ── 2. Wie is beheerder? ──────────────────────────────────────────────────
-- Tot nu toe mocht iedere ingelogde gebruiker alles. Dat leunde volledig op
-- de instelling "Allow new users to sign up": zodra die per ongeluk aanstaat,
-- kan iemand zichzelf aanmelden en meteen projecten wijzigen. Daarom staat
-- hieronder een expliciete lijst van beheerders; alleen wie daarin staat mag
-- schrijven.
create table if not exists public.beheerders (
  user_id       uuid primary key references auth.users (id) on delete cascade,
  toegevoegd_op timestamptz not null default now()
);

alter table public.beheerders enable row level security;

-- Een beheerder mag alleen zijn eigen regel zien; de lijst is verder dicht.
drop policy if exists "eigen beheerdersregel is leesbaar" on public.beheerders;
create policy "eigen beheerdersregel is leesbaar"
  on public.beheerders for select
  to authenticated
  using (user_id = auth.uid());

-- Eenmalige vulling: accounts die er nu al zijn blijven beheerder, zodat het
-- draaien van dit bestand niemand buitensluit. Daarna is de lijst handmatig:
--   insert into public.beheerders (user_id)
--   select id from auth.users where email = 'nieuwe@beheerder.nl';
-- Alleen bij de allereerste keer; bij een herhaalde run blijft de lijst zoals
-- hij is, zodat een later aangemaakt gewoon account niet alsnog beheerder wordt.
insert into public.beheerders (user_id)
select id from auth.users
where not exists (select 1 from public.beheerders)
on conflict (user_id) do nothing;

-- Hulpfunctie voor de policies hieronder. security definer, zodat de policy
-- de beheerderslijst kan lezen zonder daar zelf weer een policy voor nodig
-- te hebben.
create or replace function public.is_beheerder()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.beheerders where user_id = auth.uid());
$$;

-- Alleen ingelogde gebruikers hebben deze functie nodig (de policies hieronder
-- gelden alleen voor "authenticated"). Een functie is standaard voor iedereen
-- (PUBLIC) uitvoerbaar, dus die rechten gaan eerst weg.
revoke execute on function public.is_beheerder() from public, anon;
grant execute on function public.is_beheerder() to authenticated;

-- ── 3. Beveiliging (row level security) ───────────────────────────────────
alter table public.projecten enable row level security;

-- Iedereen (ook de publicatie-workflow) mag gepubliceerde projecten lezen.
drop policy if exists "gepubliceerde projecten zijn openbaar" on public.projecten;
create policy "gepubliceerde projecten zijn openbaar"
  on public.projecten for select
  using (status = 'gepubliceerd');

-- De naam van de opdrachtgever is voor bezoekers alleen zichtbaar als
-- opdrachtgever_tonen aanstaat. RLS werkt per rij, niet per kolom, dus zonder
-- deze regels kon iedereen met de openbare anon-sleutel de kolom
-- opdrachtgever van elk gepubliceerd project opvragen. Daarom mag "anon" alle
-- kolommen lezen behalve opdrachtgever.
revoke select on public.projecten from anon;
grant select (id, slug, naam, opdrachtgever_tonen, locatie, periode, samenvatting,
              werkzaamheden, resultaten, diensten, afbeeldingen, status, volgorde,
              aangemaakt_op, bijgewerkt_op)
  on public.projecten to anon;

-- Beheerders uit de lijst hierboven mogen alles: ook concepten lezen,
-- toevoegen, wijzigen en verwijderen. Een ingelogde gebruiker die niet in de
-- lijst staat, kan niets meer dan een willekeurige bezoeker.
drop policy if exists "beheerders mogen alles" on public.projecten;
create policy "beheerders mogen alles"
  on public.projecten for all
  to authenticated
  using (public.is_beheerder()) with check (public.is_beheerder());

-- Openbare weergave voor de publicatie-workflow (tools/sync_projecten.mjs).
-- Geeft alleen gepubliceerde projecten, en de opdrachtgever alleen als die
-- getoond mag worden; anders een lege tekst.
--
-- Deze view draait bewust met de rechten van de eigenaar (security_invoker
-- uit), want anon mag de kolom opdrachtgever zelf niet lezen. De Supabase
-- Security Advisor meldt dat als "Security Definer View"; dat is hier de
-- bedoeling. De filter op status staat daarom in de view zelf.
create or replace view public.projecten_openbaar
  with (security_invoker = false, security_barrier = true) as
select id, slug, naam,
       case when opdrachtgever_tonen then opdrachtgever else '' end as opdrachtgever,
       opdrachtgever_tonen, locatie, periode, samenvatting, werkzaamheden,
       resultaten, diensten, afbeeldingen, status, volgorde, bijgewerkt_op
from public.projecten
where status = 'gepubliceerd';

-- Supabase geeft nieuwe views standaard alle rechten, ook insert/update. Via
-- een view met eigenaarsrechten zou dat RLS omzeilen, dus alles eraf en
-- alleen lezen erop.
revoke all on public.projecten_openbaar from public, anon, authenticated;
grant select on public.projecten_openbaar to anon, authenticated;

-- ── 4. Opslag voor foto's en tekeningen ───────────────────────────────────
-- Maximaal 10 MB per bestand en alleen JPG, PNG of WebP. Daarmee kan de
-- bucket niet worden gebruikt om willekeurige bestanden (HTML, SVG met
-- script, archieven) vanaf het Supabase-domein te verspreiden.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-media', 'project-media', true, 10485760,
        array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public             = true,
      file_size_limit    = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Een publieke bucket levert bestanden via hun URL zonder select-policy. Een
-- select-policy voor iedereen maakte het daarnaast mogelijk de volledige
-- bestandslijst op te vragen, ook van foto's bij concepten. Alleen beheerders
-- mogen de lijst zien (nodig voor verwijderen en vervangen).
drop policy if exists "projectbeeld is openbaar leesbaar" on storage.objects;
drop policy if exists "beheerders mogen beeld bekijken" on storage.objects;
create policy "beheerders mogen beeld bekijken"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'project-media' and public.is_beheerder());

drop policy if exists "beheerders mogen beeld uploaden" on storage.objects;
create policy "beheerders mogen beeld uploaden"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'project-media' and public.is_beheerder());

drop policy if exists "beheerders mogen beeld vervangen" on storage.objects;
create policy "beheerders mogen beeld vervangen"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'project-media' and public.is_beheerder());

drop policy if exists "beheerders mogen beeld verwijderen" on storage.objects;
create policy "beheerders mogen beeld verwijderen"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-media' and public.is_beheerder());

-- ══════════════════════════════════════════════════════════════════════════
-- Klaar. Maak daarna nog één beheerder aan:
--   Authentication → Users → Add user → Create new user
--   Vul e-mailadres en wachtwoord in en zet "Auto Confirm User" aan.
--
-- Zet die nieuwe gebruiker daarna in de beheerderslijst, anders kan hij wel
-- inloggen maar niets wijzigen:
--   insert into public.beheerders (user_id)
--   select id from auth.users where email = 'nieuwe@beheerder.nl';
--
-- Zet tot slot registratie van nieuwe gebruikers UIT, zodat niemand zichzelf
-- een account kan aanmaken:
--   Authentication → Sign In / Providers → Email → "Allow new users to sign up" uit.
-- En zet tweestapsverificatie (MFA) aan voor elke beheerder; zie
-- BEHEEROMGEVING.md, stap 3.
-- De beheerderslijst is de tweede slot op die deur: staat registratie toch
-- een keer open, dan levert een zelfgemaakt account nog steeds geen rechten.
-- ══════════════════════════════════════════════════════════════════════════
