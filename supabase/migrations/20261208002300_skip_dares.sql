-- SKIP card dares ("gages"): when the week closes, close-week draws a dare for each new SKIP
-- card (bank in content/dares.ts), announces it in the team chat as a Canap' line, and the
-- skipper marks it done from the card. Nothing else depends on it: a card without a dare
-- (older weeks) still works.

alter table public.skip_cards
  add column dare_id text,
  add column dare_done_at timestamptz;

-- Most recent dares of a team (most recent first), so the draw avoids repeating them.
create function app_private.recent_skip_dares(p_team uuid, p_limit int)
returns table (dare_id text)
language sql stable security definer set search_path = ''
as $$
  select c.dare_id from public.skip_cards c
   where c.team_id = p_team and c.dare_id is not null
   order by c.created_at desc
   limit greatest(p_limit, 0)
$$;

-- Gives a dare to the cards of (team, week) that have none yet, and posts one Canap' line per
-- newly dared card in the team chat. p_dares: { "<user_id>": { "id": "...", "text": "..." } }.
-- Idempotent: replaying never changes a dare nor posts a second line.
create function app_private.assign_skip_dares(p_team uuid, p_week date, p_dares jsonb)
returns int
language plpgsql volatile security definer set search_path = ''
as $$
declare
  c record;
  d jsonb;
  who text;
  n int := 0;
begin
  for c in
    select k.id, k.user_id from public.skip_cards k
      join public.weeks w on w.id = k.week_id
     where w.team_id = p_team and w.week_start = p_week and k.dare_id is null
     for update of k
  loop
    d := p_dares -> c.user_id::text;
    if d is null or coalesce(btrim(d ->> 'id'), '') = '' then
      continue;
    end if;
    update public.skip_cards set dare_id = left(d ->> 'id', 64) where id = c.id;
    select coalesce(nullif(btrim(p.pseudo), ''), 'Un pote') into who
      from public.profiles p where p.id = c.user_id;
    if coalesce(btrim(d ->> 'text'), '') <> '' then
      insert into public.team_messages (team_id, user_id, body, system)
      values (p_team, c.user_id,
              left(format('🎯 Gage de %s : %s', who, d ->> 'text'), 500), true);
    end if;
    n := n + 1;
  end loop;
  return n;
end $$;

create function public.svc_recent_skip_dares(p_team uuid, p_limit int)
returns table (dare_id text)
language sql stable security definer set search_path = ''
as $$ select * from app_private.recent_skip_dares(p_team, p_limit) $$;

create function public.svc_assign_skip_dares(p_team uuid, p_week date, p_dares jsonb)
returns int
language sql volatile security definer set search_path = ''
as $$ select app_private.assign_skip_dares(p_team, p_week, p_dares) $$;

-- The skipper marks their dare as done: the Canap' tells the team. Idempotent.
create function public.complete_skip_dare(p_card uuid)
returns timestamptz
language plpgsql volatile security definer set search_path = ''
as $$
declare
  uid uuid := app_private.require_uid();
  k public.skip_cards;
  who text;
begin
  select * into k from public.skip_cards where id = p_card for update;
  if k.id is null or k.user_id <> uid then
    raise exception 'not_found' using errcode = 'P0002';
  end if;
  if k.dare_id is null then
    raise exception 'no_dare' using errcode = 'P0001';
  end if;
  if k.dare_done_at is not null then
    return k.dare_done_at;
  end if;
  update public.skip_cards set dare_done_at = now() where id = k.id
  returning dare_done_at into k.dare_done_at;
  if app_private.is_team_member(k.team_id) then
    select coalesce(nullif(btrim(p.pseudo), ''), 'Un pote') into who
      from public.profiles p where p.id = uid;
    insert into public.team_messages (team_id, user_id, body, system)
    values (k.team_id, uid,
            format('✅ %s a fait son gage. Dette réglée, le Canap'' est déçu.', who), true);
  end if;
  return k.dare_done_at;
end $$;

revoke all on function app_private.recent_skip_dares(uuid, int),
  app_private.assign_skip_dares(uuid, date, jsonb) from public;
revoke all on function public.svc_recent_skip_dares(uuid, int),
  public.svc_assign_skip_dares(uuid, date, jsonb) from public, anon, authenticated;
grant execute on function public.svc_recent_skip_dares(uuid, int),
  public.svc_assign_skip_dares(uuid, date, jsonb) to service_role;
revoke all on function public.complete_skip_dare(uuid) from public, anon;
grant execute on function public.complete_skip_dare(uuid) to authenticated, service_role;
