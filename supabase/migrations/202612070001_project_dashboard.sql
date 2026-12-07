create schema if not exists portfolio_private;
revoke all on schema portfolio_private from public, anon, authenticated;

create table portfolio_private.owner (
  singleton boolean primary key default true check (singleton),
  user_id uuid not null references auth.users(id) on delete cascade
);
revoke all on portfolio_private.owner from public, anon, authenticated;

create function public.portfolio_is_owner()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select (select auth.uid()) is not null and exists (
    select 1 from portfolio_private.owner where user_id = (select auth.uid())
  );
$$;
revoke all on function public.portfolio_is_owner() from public, anon, authenticated;
grant execute on function public.portfolio_is_owner() to authenticated;

create table public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (char_length(slug) <= 100 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  draft jsonb not null check (jsonb_typeof(draft) = 'object'),
  draft_revision uuid not null default gen_random_uuid(),
  updated_at timestamptz not null default now()
);

create table public.portfolio_published (
  project_id uuid primary key references public.portfolio_projects(id) on delete cascade,
  slug text not null unique,
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  draft_revision uuid not null,
  published_at timestamptz not null default now()
);

create table public.portfolio_homepage (
  singleton boolean primary key default true check (singleton),
  featured uuid[] not null default '{}' check (cardinality(featured) <= 3),
  revision integer not null default 0
);

insert into public.portfolio_homepage default values;
alter table public.portfolio_projects enable row level security;
alter table public.portfolio_published enable row level security;
alter table public.portfolio_homepage enable row level security;

revoke all on public.portfolio_projects, public.portfolio_published, public.portfolio_homepage
  from public, anon, authenticated;
grant select on public.portfolio_projects to authenticated;
grant select on public.portfolio_published, public.portfolio_homepage to anon, authenticated;

create policy "Owner can read project drafts"
  on public.portfolio_projects for select to authenticated
  using ((select public.portfolio_is_owner()));
create policy "Anyone can read published snapshots"
  on public.portfolio_published for select to anon, authenticated using (true);
create policy "Anyone can read the featured order"
  on public.portfolio_homepage for select to anon, authenticated using (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-media', 'portfolio-media', false, 6291456,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

-- Existing media objects are immutable. A replacement is uploaded at a new path
-- so it cannot modify an image still referenced by a published snapshot.
create policy "Owner can upload portfolio images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'portfolio-media' and (select public.portfolio_is_owner())
    and name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp|gif)$'
    and exists (
      select 1 from public.portfolio_projects
      where id::text = split_part(name, '/', 1)
    )
  );
create policy "Owner can read portfolio images"
  on storage.objects for select to authenticated
  using (bucket_id = 'portfolio-media' and (select public.portfolio_is_owner()));
create policy "Anyone can read images in published snapshots"
  on storage.objects for select to anon, authenticated
  using (
    bucket_id = 'portfolio-media' and exists (
      select 1 from public.portfolio_published p
      where p.content -> 'cover' -> 'asset' ->> 'path' = storage.objects.name
         or exists (
           select 1 from jsonb_array_elements(p.content -> 'screenshots') as image
           where image -> 'asset' ->> 'path' = storage.objects.name
         )
    )
  );

create function portfolio_private.require_owner()
returns void language plpgsql stable
set search_path = ''
as $$
begin
  if not public.portfolio_is_owner() then
    raise exception 'Owner access is required.' using errcode = '42501';
  end if;
end;
$$;

create function portfolio_private.validate_content(p_content jsonb, p_id uuid, p_publish boolean)
returns void language plpgsql stable
set search_path = ''
as $$
declare
  image jsonb;
  asset jsonb;
  path text;
  field text;
  entry jsonb;
begin
  if jsonb_typeof(p_content) is distinct from 'object'
     or jsonb_typeof(p_content -> 'story') is distinct from 'array'
     or jsonb_typeof(p_content -> 'screenshots') is distinct from 'array'
     or jsonb_typeof(p_content -> 'technologies') is distinct from 'array'
     or coalesce(jsonb_typeof(p_content -> 'cover'), 'missing') not in ('null', 'object')
     or octet_length(p_content::text) > 300000 then
    raise exception 'Invalid project content.' using errcode = '22023';
  end if;

  foreach field in array array['title', 'category', 'summary', 'videoUrl', 'liveUrl', 'repositoryUrl', 'mediaNote']
  loop
    if jsonb_typeof(p_content -> field) is distinct from 'string' then
      raise exception 'Invalid project field.' using errcode = '22023';
    end if;
  end loop;

  if char_length(p_content ->> 'title') > 100
     or char_length(p_content ->> 'category') > 60
     or char_length(p_content ->> 'summary') > 220
     or char_length(p_content ->> 'mediaNote') > 300
     or jsonb_array_length(p_content -> 'story') > 20
     or jsonb_array_length(p_content -> 'technologies') > 30
     or jsonb_array_length(p_content -> 'screenshots') > 8 then
    raise exception 'The project exceeds an editor field limit.' using errcode = '22023';
  end if;

  foreach field in array array['videoUrl', 'liveUrl', 'repositoryUrl']
  loop
    if (p_content ->> field) <> '' and (
      char_length(p_content ->> field) > 2000
      or (p_content ->> field) !~* '^https?://[^/?#@[:space:]]+([/?#].*)?$'
    ) then
      raise exception 'Enter complete http or https links.' using errcode = '22023';
    end if;
  end loop;

  for entry in select value from jsonb_array_elements(p_content -> 'story')
  loop
    if jsonb_typeof(entry -> 'title') is distinct from 'string'
       or jsonb_typeof(entry -> 'body') is distinct from 'string'
       or char_length(btrim(entry ->> 'title')) not between 1 and 120
       or char_length(btrim(entry ->> 'body')) not between 1 and 18000 then
      raise exception 'Each write-up section needs a heading and text.' using errcode = '22023';
    end if;
  end loop;

  for entry in select value from jsonb_array_elements(p_content -> 'technologies')
  loop
    if jsonb_typeof(entry) is distinct from 'string'
       or char_length(btrim(entry #>> '{}')) not between 1 and 70 then
      raise exception 'Invalid technology name.' using errcode = '22023';
    end if;
  end loop;

  if btrim(p_content ->> 'title') = '' or (p_publish and (
      btrim(p_content ->> 'category') = '' or btrim(p_content ->> 'summary') = ''
  )) then
    raise exception 'A title, category, and summary are required to publish.' using errcode = '22023';
  end if;

  for image in
    select value from jsonb_array_elements(p_content -> 'screenshots')
    union all
    select p_content -> 'cover' where jsonb_typeof(p_content -> 'cover') = 'object'
  loop
    asset := image -> 'asset';
    if jsonb_typeof(image) is distinct from 'object'
       or jsonb_typeof(image -> 'alt') is distinct from 'string'
       or char_length(btrim(image ->> 'alt')) not between 1 and 300
       or (image ? 'caption' and (jsonb_typeof(image -> 'caption') is distinct from 'string'
         or char_length(image ->> 'caption') > 300)) then
      raise exception 'Each image must have alt text.' using errcode = '22023';
    end if;
    if asset ->> 'kind' = 'bundled' and asset ->> 'key' = 'campusnest' then
      continue;
    end if;
    path := asset ->> 'path';
    if asset ->> 'kind' is distinct from 'upload'
       or path is null
       or split_part(path, '/', 1) <> p_id::text
       or path !~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp|gif)$'
       or not exists (select 1 from storage.objects o where o.bucket_id = 'portfolio-media' and o.name = path) then
      raise exception 'An image does not belong to this project.' using errcode = '22023';
    end if;
  end loop;
end;
$$;

create function public.portfolio_create_project(p_slug text, p_content jsonb)
returns uuid language plpgsql security definer
set search_path = ''
as $$
declare
  project_id uuid := gen_random_uuid();
begin
  perform portfolio_private.require_owner();
  perform portfolio_private.validate_content(p_content, project_id, false);
  insert into public.portfolio_projects (id, slug, draft) values (project_id, p_slug, p_content);
  return project_id;
end;
$$;

create function public.portfolio_write_project(
  p_id uuid, p_expected_revision uuid, p_content jsonb, p_publish boolean
)
returns uuid language plpgsql security definer
set search_path = ''
as $$
declare
  current_project public.portfolio_projects%rowtype;
begin
  perform portfolio_private.require_owner();
  select * into current_project from public.portfolio_projects where id = p_id for update;
  if not found then
    raise exception 'Project not found.' using errcode = 'P0002';
  end if;
  if current_project.draft_revision is distinct from p_expected_revision then
    raise exception 'This project changed in another tab. Reload before saving.' using errcode = '40001';
  end if;
  perform portfolio_private.validate_content(p_content, p_id, p_publish);

  if current_project.draft is distinct from p_content then
    update public.portfolio_projects
    set draft = p_content, draft_revision = gen_random_uuid(), updated_at = now()
    where id = p_id returning * into current_project;
  end if;

  if p_publish then
    insert into public.portfolio_published (project_id, slug, content, draft_revision)
    values (p_id, current_project.slug, current_project.draft, current_project.draft_revision)
    on conflict (project_id) do update
    set content = excluded.content, draft_revision = excluded.draft_revision, published_at = now();
  end if;

  return current_project.draft_revision;
end;
$$;

create function public.portfolio_unpublish_project(p_id uuid, p_expected_revision uuid)
returns void language plpgsql security definer
set search_path = ''
as $$
declare current_revision uuid;
begin
  perform portfolio_private.require_owner();
  select draft_revision into current_revision from public.portfolio_projects where id = p_id for update;
  if not found then
    raise exception 'Project not found.' using errcode = 'P0002';
  end if;
  if current_revision is distinct from p_expected_revision then
    raise exception 'This project changed in another tab. Reload before unpublishing.' using errcode = '40001';
  end if;

  -- The same lock serializes feature saves and unpublishing.
  perform 1 from public.portfolio_homepage where singleton for update;
  update public.portfolio_homepage
  set featured = array_remove(featured, p_id), revision = revision + 1
  where singleton and p_id = any(featured);
  delete from public.portfolio_published where project_id = p_id;
end;
$$;

create function public.portfolio_set_featured(p_ids uuid[], p_expected_revision integer)
returns integer language plpgsql security definer
set search_path = ''
as $$
declare current_revision integer;
begin
  perform portfolio_private.require_owner();
  select revision into current_revision from public.portfolio_homepage where singleton for update;
  if current_revision is distinct from p_expected_revision then
    raise exception 'The homepage order changed. Reload before saving.' using errcode = '40001';
  end if;
  if p_ids is null or cardinality(p_ids) > 3
     or cardinality(p_ids) <> (select count(distinct value) from unnest(p_ids) as ids(value))
     or cardinality(p_ids) <> (select count(*) from public.portfolio_published where project_id = any(p_ids)) then
    raise exception 'Choose up to three different published projects.' using errcode = '22023';
  end if;

  update public.portfolio_homepage set featured = p_ids, revision = revision + 1
  where singleton returning revision into current_revision;
  return current_revision;
end;
$$;

create function public.portfolio_featured_projects()
returns setof public.portfolio_published language sql stable
set search_path = ''
as $$
  select p.*
  from public.portfolio_homepage h
  cross join lateral unnest(h.featured) with ordinality as f(id, position)
  join public.portfolio_published p on p.project_id = f.id
  where h.singleton
  order by f.position;
$$;

revoke all on function public.portfolio_create_project(text, jsonb) from public, anon, authenticated;
revoke all on function public.portfolio_write_project(uuid, uuid, jsonb, boolean) from public, anon, authenticated;
revoke all on function public.portfolio_unpublish_project(uuid, uuid) from public, anon, authenticated;
revoke all on function public.portfolio_set_featured(uuid[], integer) from public, anon, authenticated;
revoke all on function public.portfolio_featured_projects() from public, anon, authenticated;
grant execute on function public.portfolio_create_project(text, jsonb),
  public.portfolio_write_project(uuid, uuid, jsonb, boolean),
  public.portfolio_unpublish_project(uuid, uuid),
  public.portfolio_set_featured(uuid[], integer) to authenticated;
grant execute on function public.portfolio_featured_projects() to anon, authenticated;
