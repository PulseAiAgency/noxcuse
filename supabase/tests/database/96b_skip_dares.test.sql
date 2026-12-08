begin;

select tests.create_user('dared@dare.local') as dared \gset
select tests.create_user('mate@dare.local') as mate \gset
select tests.create_user('outsider@dare.local') as outsider \gset

select tests.authenticate_as(:'mate');
select id as team, invite_code as code from public.create_team('Gages') \gset
select tests.reset_role();
select tests.as_service();
select public.svc_join_team(:'dared', :'code');
insert into public.weeks (team_id, week_start) values (:'team', date '2026-10-26') returning id as w1 \gset
insert into public.skip_cards (week_id, team_id, user_id, line_id) values (:'w1', :'team', :'dared', 'l1')
  returning id as card \gset
select tests.reset_role();

-- Players can neither give themselves a dare nor call the service functions.
select tests.authenticate_as(:'dared');
select tests.throws($$update public.skip_cards set dare_id = 'x'$$, '42501', 'dare_id is not writable');
select tests.throws($$select public.svc_assign_skip_dares(gen_random_uuid(), date '2026-10-26', '{}')$$,
                    '42501', 'players cannot assign dares');
select tests.throws($$select * from public.svc_recent_skip_dares(gen_random_uuid(), 5)$$,
                    '42501', 'players cannot read the dare history');
select tests.throws(format('select public.complete_skip_dare(%L)', :'card'), 'no_dare',
                    'a card without a dare cannot be completed');
select tests.reset_role();

-- close-week gives the dare once and the Canap' announces it in the chat.
select tests.as_service();
select tests.eq(public.svc_assign_skip_dares(:'team', date '2026-10-26',
  jsonb_build_object(:'dared', jsonb_build_object('id', 'musique', 'text', 'Choisir la musique.'),
                     :'mate', jsonb_build_object('id', 'shakers', 'text', 'Préparer les shakers.'))),
  1, 'only existing cards get a dare');
select tests.eq(public.svc_assign_skip_dares(:'team', date '2026-10-26',
  jsonb_build_object(:'dared', jsonb_build_object('id', 'story', 'text', 'Autre.'))),
  0, 'replaying gives nothing');
select tests.eq((select dare_id from public.skip_cards where id = :'card'), 'musique', 'the first dare stays');
select tests.eq((select count(*)::int from public.team_messages
                  where team_id = :'team' and system and body like '🎯 Gage de %'), 1,
                'one Canap'' line announces the dare');
select tests.eq((select dare_id from public.svc_recent_skip_dares(:'team', 5) limit 1), 'musique',
                'the dare history feeds the next draw');
select tests.reset_role();

-- Teammates see the dare; outsiders see nothing.
select tests.authenticate_as(:'mate');
select tests.eq((select dare_id from public.skip_cards where id = :'card'), 'musique', 'teammates read the dare');
select tests.throws(format('select public.complete_skip_dare(%L)', :'card'), 'not_found',
                    'only the skipper completes their dare');
select tests.reset_role();
select tests.authenticate_as(:'outsider');
select tests.eq((select count(*)::int from public.skip_cards where id = :'card'), 0, 'outsiders do not see the card');
select tests.throws(format('select public.complete_skip_dare(%L)', :'card'), 'not_found', 'outsiders cannot complete it');
select tests.reset_role();

-- The skipper marks it done, once; the Canap' tells the team.
select tests.authenticate_as(:'dared');
select public.complete_skip_dare(:'card') as done1 \gset
select public.complete_skip_dare(:'card') as done2 \gset
select tests.eq(:'done1'::text, :'done2'::text, 'completing twice keeps the first time');
select tests.eq((select count(*)::int from public.team_messages
                  where team_id = :'team' and system and body like '✅ % a fait son gage.%'), 1,
                'one Canap'' line for the done dare');
select tests.reset_role();

rollback;
