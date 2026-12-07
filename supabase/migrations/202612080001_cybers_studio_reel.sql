-- Update the existing snapshots independently to preserve any unpublished edits.
do $$
declare
  reel_url constant text := 'https://web.facebook.com/share/r/1KRpsNs8Lu/';
  pending_note constant text := 'The video isn’t available here yet.';
  project public.portfolio_projects%rowtype;
  snapshot public.portfolio_published%rowtype;
  updated_content jsonb;
begin
  select * into project from public.portfolio_projects
  where slug = 'cybers-studio-advert' for update;
  if not found then return; end if;

  updated_content := project.draft || jsonb_build_object(
    'videoUrl', reel_url,
    'mediaNote', case when project.draft ->> 'mediaNote' = pending_note then '' else project.draft ->> 'mediaNote' end
  );
  if updated_content is distinct from project.draft then
    update public.portfolio_projects
    set draft = updated_content, draft_revision = gen_random_uuid(), updated_at = now()
    where id = project.id returning * into project;
  end if;

  select * into snapshot from public.portfolio_published
  where project_id = project.id for update;
  if not found then return; end if;

  updated_content := snapshot.content || jsonb_build_object(
    'videoUrl', reel_url,
    'mediaNote', case when snapshot.content ->> 'mediaNote' = pending_note then '' else snapshot.content ->> 'mediaNote' end
  );
  if updated_content is distinct from snapshot.content or (
    updated_content = project.draft and snapshot.draft_revision <> project.draft_revision
  ) then
    update public.portfolio_published
    set content = updated_content,
        draft_revision = case when updated_content = project.draft then project.draft_revision else snapshot.draft_revision end,
        published_at = case when updated_content <> snapshot.content then now() else snapshot.published_at end
    where project_id = project.id;
  end if;
end;
$$;
