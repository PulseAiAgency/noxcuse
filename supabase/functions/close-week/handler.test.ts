import assert from 'node:assert/strict';

import { cronAuthorizer, formatKg } from '../_shared/cron.ts';
import { DARE_IDS, DARE_TEXTS } from '../_shared/generated/dares.ts';
import { SKIP_LINE_IDS, SKIP_LINE_PACKS } from '../_shared/generated/skipLineIds.ts';
import type { PushMessage } from '../_shared/push.ts';
import {
  createHandler,
  prMessage,
  recapMessage,
  skipMessage,
  type WeekStore,
  type WeekSummary,
} from './handler.ts';

const SECRET = 's'.repeat(40);

/** In-memory store with the same semantics as the SQL (idempotent close, one-shot claims). */
function fakeStore(opts: { failTeam?: string; failDares?: boolean } = {}) {
  const state = {
    closed: new Map<string, Record<string, string>>(),
    dares: new Map<string, { id: string; text: string }>(),
    claims: new Set<string>(),
    deleted: [] as string[][],
    closeCalls: 0,
  };
  const summaries: Record<string, WeekSummary> = {
    'week-t1': {
      week_id: 'week-t1',
      team_id: 't1',
      team_name: 'Les Déchaînés',
      week_start: '2026-10-26',
      total_kg: 1240,
      skips_count: 1,
      is_team_pr: false,
      is_record: false,
      machine_pseudo: 'Karim',
      skip_cards: [{ card_id: 'c1', user_id: 'maxime', pseudo: 'Maxime' }],
    },
    'week-t2': {
      week_id: 'week-t2',
      team_id: 't2',
      team_name: 'Binôme',
      week_start: '2026-10-26',
      total_kg: 100,
      skips_count: 0,
      is_team_pr: true,
      is_record: true,
      machine_pseudo: 'Inès',
      skip_cards: [],
    },
  };
  const store: WeekStore = {
    dueWeek: () => Promise.resolve('2026-10-26'),
    teamsToClose: () => Promise.resolve(['t1', 't2', 't3'].filter((t) => !state.closed.has(t))),
    recentLines: (team) => Promise.resolve(team === 't1' ? SKIP_LINE_IDS.slice(0, 20) : []),
    teamPacks: (team) => Promise.resolve(team === 't2' ? ['foot'] : []),
    memberIds: (team) =>
      Promise.resolve(team === 't1' ? ['karim', 'maxime', 'sofiane'] : ['ines', 'tom']),
    closeTeamWeek: (team, _week, lines) => {
      state.closeCalls += 1;
      if (team === opts.failTeam) return Promise.reject(new Error('boom'));
      const newly = !state.closed.has(team);
      if (newly) state.closed.set(team, lines);
      return Promise.resolve({ week_id: `week-${team}`, newly_closed: newly });
    },
    recentDares: (team) => Promise.resolve(team === 't1' ? DARE_IDS.slice(0, 20) : []),
    assignDares: (team, _week, dares) => {
      if (opts.failDares) return Promise.reject(new Error('dares down'));
      let n = 0;
      for (const [user, dare] of Object.entries(dares)) {
        const key = `${team}:${user}`;
        if (state.dares.has(key)) continue;
        state.dares.set(key, dare);
        n += 1;
      }
      return Promise.resolve(n);
    },
    pending: (step) =>
      Promise.resolve(
        [...state.closed.keys()]
          .map((t) => `week-${t}`)
          .filter((w) => summaries[w] && !state.claims.has(`${w}:${step}`)),
      ),
    claim: (weekId, step) => {
      const key = `${weekId}:${step}`;
      if (state.claims.has(key)) return Promise.resolve(false);
      state.claims.add(key);
      return Promise.resolve(true);
    },
    summary: (weekId) => Promise.resolve(summaries[weekId] ?? null),
    teamTargets: (team, pref) =>
      Promise.resolve(pref === 'recap' && team === 't2' ? [] : [`tok-${team}-a`, `tok-${team}-b`]),
    deleteTokens: (tokens) => {
      state.deleted.push(tokens);
      return Promise.resolve();
    },
  };
  return { store, state };
}

function setup(opts: { failTeam?: string; failDares?: boolean } = {}) {
  const { store, state } = fakeStore(opts);
  const pushed: PushMessage[][] = [];
  const handler = createHandler({
    authorize: cronAuthorizer((s) => Promise.resolve(s === SECRET)),
    store,
    push: (m) => {
      pushed.push(m);
      return Promise.resolve({ sent: m.length, invalidTokens: ['tok-t1-b'] });
    },
    random: () => 0.5,
  });
  return { handler, state, pushed };
}

const post = (body: unknown, secret: string | null = SECRET) =>
  new Request('http://localhost/close-week', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(secret ? { 'x-cron-secret': secret } : {}),
    },
    body: JSON.stringify(body),
  });

Deno.test('only pg_cron (the shared secret) can run it', async () => {
  const { handler, state } = setup();
  assert.equal((await handler(post({ step: 'close' }, null))).status, 401);
  assert.equal((await handler(post({ step: 'close' }, 't'.repeat(40)))).status, 401);
  assert.equal((await handler(post({ step: 'close' }, 'short'))).status, 401);
  assert.equal(state.closeCalls, 0);
});

Deno.test('validates the body', async () => {
  const { handler } = setup();
  assert.equal((await handler(post({ step: 'nope' }))).status, 400);
  assert.equal((await handler(post({ step: 'close', extra: 1 }))).status, 400);
  assert.equal((await handler(post({ step: 'close', week_start: '2026-10-27' }))).status, 400);
  const get = new Request('http://localhost/close-week', { method: 'GET' });
  assert.equal((await handler(get)).status, 405);
});

Deno.test('closes every team with fresh, distinct lines, then pushes SKIP and PR', async () => {
  const { handler, state, pushed } = setup();
  const res = await handler(post({ step: 'close' }));
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.week_start, '2026-10-26');
  assert.equal(body.closed, 3);

  const t1Lines = Object.values(state.closed.get('t1')!);
  assert.equal(new Set(t1Lines).size, 3);
  for (const line of t1Lines) assert.ok(!SKIP_LINE_IDS.slice(0, 20).includes(line));
  assert.deepEqual(Object.keys(state.closed.get('t1')!), ['karim', 'maxime', 'sofiane']);

  const bodies = pushed.flat().map((m) => m.body);
  assert.ok(bodies.includes("SKIP. Maxime a choisi le canap'. Gage à la clé 🎯"));
  assert.ok(bodies.includes('PR DE LA TEAM ! 100 kg soulevés cette semaine 🏆'));
  const skip = pushed.flat().find((m) => m.data?.type === 'skip')!;
  assert.deepEqual(skip.data, { type: 'skip', card_id: 'c1', week_id: 'week-t1', team_id: 't1' });
  assert.equal(skip.title, 'Les Déchaînés');
  assert.ok(state.deleted.length > 0, 'dead tokens are deleted');
});

Deno.test('replaying close-week sends nothing twice', async () => {
  const { handler, pushed } = setup();
  await handler(post({ step: 'close' }));
  const before = pushed.flat().length;
  const res = await handler(post({ step: 'close' }));
  assert.equal((await res.json()).closed, 0);
  assert.equal(pushed.flat().length, before);
});

Deno.test('one failing team does not block the others', async () => {
  const { handler, state } = setup({ failTeam: 't2' });
  const body = await (await handler(post({ step: 'close' }))).json();
  assert.equal(body.failed, 1);
  assert.equal(body.closed, 2);
  assert.ok(state.closed.has('t1'));
});

Deno.test('recap at 20:05, once', async () => {
  const { handler, pushed } = setup();
  await handler(post({ step: 'close' }));
  pushed.length = 0;
  const body = await (await handler(post({ step: 'recap' }))).json();
  assert.equal(body.weeks, 2);
  const recap = pushed.flat();
  assert.equal(recap.length, 2);
  assert.equal(recap[0].body, 'Bilan : la team a soulevé 1 240 kg. Machine de la semaine : Karim.');
  assert.equal(recap[0].data?.type, 'recap');
  pushed.length = 0;
  await handler(post({ step: 'recap' }));
  assert.equal(pushed.flat().length, 0);
});

Deno.test('French copy', () => {
  assert.equal(skipMessage(null), "SKIP. Un pote a choisi le canap'. Gage à la clé 🎯");
  assert.equal(prMessage(12000), 'PR DE LA TEAM ! 12 000 kg soulevés cette semaine 🏆');
  assert.equal(
    recapMessage(0, null),
    "Bilan : la team a soulevé 0 kg. Le Canap' remporte la semaine.",
  );
  assert.equal(formatKg(980), '980');
});

Deno.test('a team draws its members shop packs on top of the base lines', () => {
  const foot = SKIP_LINE_PACKS.foot;
  assert.ok(foot.length >= 10);
  for (const id of foot) assert.ok(!SKIP_LINE_IDS.includes(id), 'pack lines are not in the base');
});

Deno.test('gives each member a fresh dare with its text, once', async () => {
  const { handler, state } = setup();
  await handler(post({ step: 'close' }));
  const t1 = ['karim', 'maxime', 'sofiane'].map((u) => state.dares.get(`t1:${u}`)!);
  assert.equal(new Set(t1.map((d) => d.id)).size, 3);
  for (const d of t1) {
    assert.ok(!DARE_IDS.slice(0, 20).includes(d.id), 'recent dares are avoided');
    assert.equal(d.text, DARE_TEXTS[d.id]);
    assert.ok(d.text.length > 0);
  }
  const before = JSON.stringify([...state.dares]);
  await handler(post({ step: 'close' }));
  assert.equal(JSON.stringify([...state.dares]), before, 'replaying keeps the same dares');
});

Deno.test('a dare failure never blocks the closing nor the SKIP push', async () => {
  const { handler, state, pushed } = setup({ failDares: true });
  const body = await (await handler(post({ step: 'close' }))).json();
  assert.equal(body.failed, 0);
  assert.equal(body.closed, 3);
  assert.equal(state.dares.size, 0);
  assert.ok(pushed.flat().some((m) => m.data?.type === 'skip'));
});

Deno.test('the dare bank is big enough and every dare has a text', () => {
  assert.ok(DARE_IDS.length >= 40);
  for (const id of DARE_IDS) assert.ok(DARE_TEXTS[id].length > 10);
});
