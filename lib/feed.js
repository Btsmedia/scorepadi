import 'server-only';
import { unstable_cache } from 'next/cache';
import { LEAGUES, RANK } from './leagues';
import { dayOf, season } from './time';
import { isDone, isLive } from './match';
import * as snap from './snapfeed';

/* Everything about the data provider lives in this file. Pages only see the plain shapes returned here.
   Every call is cached and shared by all visitors, so traffic does not use up the daily request limit. */
const KEY = process.env.API_FOOTBALL_KEY;
export const preview = !KEY;

export async function call(path) {
  const r = await fetch((process.env.API_FOOTBALL_URL || 'https://v3.football.api-sports.io') + path, { headers: { 'x-apisports-key': KEY }, cache: 'no-store', signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error(`Feed answered ${r.status}`);
  const j = await r.json(), e = Array.isArray(j.errors) ? j.errors : Object.values(j.errors || {});
  if (e.length) throw new Error('Feed: ' + e.join(' '));
  return j.response;
}
const cached = (name, ttl, fn) => unstable_cache(fn, ['v1', name], { revalidate: ttl })();
const club = (t) => ({ id: t.id, name: t.name });
const fixture = (x) => ({ id: x.fixture.id, ko: x.fixture.date, st: x.fixture.status.short, min: x.fixture.status.elapsed, ex: x.fixture.status.extra || null,
  lg: { id: x.league.id, name: x.league.name, place: x.league.country }, h: club(x.teams.home), a: club(x.teams.away), hs: x.goals.home, as: x.goals.away });
const order = (l) => l.sort((a, b) => (RANK[a.lg.id] ?? 99) - (RANK[b.lg.id] ?? 99) || a.lg.place.localeCompare(b.lg.place) || a.lg.name.localeCompare(b.lg.name) || a.ko.localeCompare(b.ko) || a.id - b.id);

/* Every match in progress anywhere: one request every 30 seconds at most. */
export const liveNow = async () => preview ? [] : cached('live', 30, async () => order((await call('/fixtures?live=all')).map(fixture)));

/* All matches on one day, with live scores laid on top when the day is today. */
export async function day(date) {
  if (preview) return snap.day(date);
  const today = dayOf(), ttl = date === today ? 120 : 21600;
  const list = await cached('day-' + date, ttl, async () => order((await call(`/fixtures?date=${date}&timezone=Africa/Lagos`)).map(fixture)));
  if (date !== today) return list;
  const now = new Map((await liveNow()).map((m) => [m.id, m]));
  return list.map((m) => (now.has(m.id) && !isDone(m) ? now.get(m.id) : m));
}

const num = (v) => parseInt(v ?? 0, 10) || 0;
const STATS = [['Ball Possession', 'Possession'], ['Total Shots', 'Shots'], ['Shots on Goal', 'On target'], ['Corner Kicks', 'Corners'], ['Fouls', 'Fouls']];
const details = (x) => {
  const m = fixture(x), side = (t) => (t.id === m.h.id ? 'h' : 'a');
  const ev = (x.events || []).filter((e) => e.comments !== 'Penalty Shootout').flatMap((e) => {
    const kind = e.type === 'Goal' ? (e.detail === 'Missed Penalty' ? 'x' : 'g') : e.type === 'Card' ? (e.detail === 'Yellow Card' ? 'y' : 'r') : '';
    if (!kind) return [];
    const note = kind === 'x' ? 'Missed penalty' : kind === 'y' ? 'Yellow card' : kind === 'r' ? 'Red card' : e.detail === 'Penalty' ? 'Penalty' : e.detail === 'Own Goal' ? 'Own goal' : e.assist?.name ? 'Assist ' + e.assist.name : 'Goal';
    return [{ min: e.time.elapsed + (e.time.extra ? '+' + e.time.extra : ''), kind, side: side(e.team), who: e.player?.name || 'Unknown', note }];
  });
  const s = x.statistics || [], get = (t, k) => num(s.find((v) => side(v.team) === t)?.statistics.find((v) => v.type === k)?.value);
  const xi = (x.lineups || []).filter((l) => l.startXI?.length).map((l) => ({ side: side(l.team), shape: l.formation || '', players: l.startXI.map(({ player: p }) => ({ n: p.number, name: p.name, grid: p.grid })) })).sort((a) => (a.side === 'h' ? -1 : 1));
  return { ...m, venue: [x.fixture.venue?.name, x.fixture.venue?.city].filter(Boolean).join(', '), round: x.league.round || '', ev, stats: s.length === 2 ? STATS.map(([k, n]) => ({ name: n, h: get('h', k), a: get('a', k), unit: n === 'Possession' ? '%' : '' })) : [], xi };
};

/* One match. Games in progress in the main leagues share one request for up to 20 of them. */
export async function match(id) {
  if (preview) return snap.match(id);
  const now = await liveNow().catch(() => []), at = now.filter((m) => m.lg.id in RANK).findIndex((m) => m.id === id);
  if (at >= 0) {
    const group = Math.floor(at / 20), ids = now.filter((m) => m.lg.id in RANK).slice(group * 20, group * 20 + 20).map((m) => m.id);
    const all = await cached('live-details-' + ids.join('-'), 30, async () => (await call('/fixtures?ids=' + ids.join('-'))).map(details));
    const hit = all.find((m) => m.id === id);
    if (hit) return hit;
  }
  const one = async () => { const r = await call('/fixtures?id=' + id); return r[0] ? details(r[0]) : null; };
  const m = await cached('match-' + id, 3600, one);
  if (!m || isDone(m) && m.ev) return m && Date.now() - new Date(m.ko) < 144e5 ? cached('match-end-' + id, 300, one) : m;
  const wait = Date.now() - new Date(m.ko);
  return wait > -42e5 && wait < 144e5 ? cached('match-soon-' + id, isLive(m) ? 60 : 180, one) : m;
}

const zone = (d) => (!d ? '' : /relegation/i.test(d) ? 'c' : /champions league|final|1\/8|promotion - (premier|serie a|la liga|bundesliga|ligue 1)/i.test(d) && !/qualif|play/i.test(d) ? 'a' : 'b');
export async function table(lg) {
  if (preview) return snap.table(lg);
  return cached(`table2-${lg.id}-${season()}`, 1800, async () => {
    const r = await call(`/standings?league=${lg.id}&season=${season()}`);
    const part = (y) => ({ p: y.played, w: y.win, d: y.draw, l: y.lose, gd: y.goals.for - y.goals.against, pts: 3 * y.win + y.draw });
    return (r[0]?.league.standings || []).map((g) => ({ name: g[0]?.group || '', rows: g.map((x) => ({ pos: x.rank, club: club(x.team), p: x.all.played, w: x.all.win, d: x.all.draw, l: x.all.lose, pts: x.points, ...(x.all.goals && { gd: x.goalsDiff }), ...(x.home?.goals && x.away?.goals && { home: part(x.home), away: part(x.away) }), z: zone(x.description), why: (x.description || '').replace(/^Promotion - /, '').replace(/\s*\(.*$/, '') })) }));
  });
}

export async function clubGames(id) {
  if (preview) return snap.clubGames(id);
  return cached('club-' + id, 3600, async () => {
    const [last, next] = await Promise.all([call(`/fixtures?team=${id}&last=8&timezone=Africa/Lagos`), call(`/fixtures?team=${id}&next=8&timezone=Africa/Lagos`)]);
    return { last: last.map(fixture).sort((a, b) => b.ko.localeCompare(a.ko)), next: next.map(fixture).sort((a, b) => a.ko.localeCompare(b.ko)) };
  });
}

/* Clubs that search can find: everyone in the main league tables. */
export async function clubs() {
  if (preview) return snap.clubs();
  return cached('clubs-' + season(), 86400, async () => {
    const out = new Map();
    for (const l of LEAGUES.filter((x) => !x.cup)) { const t = await table(l).catch(() => []); for (const g of t) for (const r of g.rows) if (!out.has(r.club.id) || l.place !== 'Europe') out.set(r.club.id, { ...r.club, lg: l.name }); }
    if (!out.size) throw new Error('No clubs yet');
    return [...out.values()].sort((a, b) => a.name.localeCompare(b.name));
  });
}

/* A whole season of one league, with live scores laid on top. One request an hour. */
export async function leagueGames(lg) {
  if (preview) return snap.leagueGames(lg);
  const list = await cached(`season-${lg.id}-${season()}`, 3600, async () => (await call(`/fixtures?league=${lg.id}&season=${season()}&timezone=Africa/Lagos`)).map((x) => ({ ...fixture(x), round: (x.league.round || '').replace(/^(Regular Season|League Stage) - /, 'Round ') })).sort((a, b) => a.ko.localeCompare(b.ko)));
  const now = new Map((await liveNow().catch(() => [])).map((m) => [m.id, m]));
  return list.map((m) => (now.has(m.id) && !isDone(m) ? { ...now.get(m.id), round: m.round } : m));
}

/* Top scorers and assists: two requests every six hours for each league. */
export async function players(lg) {
  if (preview) return snap.players(lg);
  const read = (path, n) => cached(`${path}-${lg.id}-${season()}`, 21600, async () => (await call(`/players/${path}?league=${lg.id}&season=${season()}`)).map(({ player, statistics: [s] }) => ({ name: player.name, club: club(s.team), n: n(s) || 0, apps: s.games.appearences || 0, goals: s.goals.total || 0, assists: s.goals.assists || 0 })).filter((p) => p.n));
  const [goals, assists] = await Promise.all([read('topscorers', (s) => s.goals.total), read('topassists', (s) => s.goals.assists)]);
  return { goals, assists };
}

/* One club's season in one league, every six hours. */
export async function clubSeason(id, lg) {
  if (preview) return null;
  return cached(`club-season-${id}-${lg.id}-${season()}`, 21600, async () => {
    const x = await call(`/teams/statistics?league=${lg.id}&season=${season()}&team=${id}`), sum = (o) => Object.values(o || {}).reduce((t, v) => t + (v.total || 0), 0);
    return x?.fixtures?.played.total ? { p: x.fixtures.played.total, goals: x.goals.for.total.total, against: x.goals.against.total.total, clean: x.clean_sheet.total, yellow: sum(x.cards.yellow), red: sum(x.cards.red) } : null;
  });
}
