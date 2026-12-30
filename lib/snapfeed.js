import { SNAP } from './snapshot';
import { LEAGUES } from './leagues';
import { dayOf } from './time';

/* Turns the preview snapshot into the same shapes the live feed returns. */
const CODES = Object.keys(SNAP.clubs), club = (c) => ({ id: 800000 + CODES.indexOf(c), name: SNAP.clubs[c][0] });
const lgOf = Object.fromEntries(LEAGUES.filter((l) => l.snap).map((l) => [l.snap, l]));
const GRID = ['1:1', '2:4', '2:3', '2:2', '2:1', '3:2', '3:1', '4:3', '4:2', '4:1', '5:1'];
const ALL = SNAP.matches.split(/[|\n]/).map((s, i) => {
  const [k, when, h, a, hs, as] = s.trim().split(' '), [md, t] = when.split('T'), l = lgOf[k];
  if (!l) return null;
  return { id: 900000 + i, ko: `${md < '07' ? 2027 : 2026}-${md}T${t || '15:00'}:00+00:00`, st: hs === undefined ? 'NS' : 'FT', min: null, ex: null, lg: { id: l.id, name: l.name, place: l.place }, h: club(h), a: club(a), hs: hs === undefined ? null : +hs, as: as === undefined ? null : +as, key: h + '-' + a };
}).filter(Boolean).sort((x, y) => LEAGUES.findIndex((l) => l.id === x.lg.id) - LEAGUES.findIndex((l) => l.id === y.lg.id) || x.ko.localeCompare(y.ko));
const trim = ({ key, ...m }) => m;
export const day = (d) => ALL.filter((m) => dayOf(m.ko) === d).map(trim);
export const lastDay = () => { const t = dayOf(), ds = [...new Set(ALL.map((m) => dayOf(m.ko)))].sort(); return ds.filter((d) => d <= t).pop() || ds[0]; };
export const match = (id) => {
  const m = ALL.find((x) => x.id === id); if (!m) return null;
  const i = SNAP.details[m.key], done = m.st === 'FT', kinds = { y: 'Yellow card', r: 'Red card' };
  if (!i || !done) return { ...trim(m), venue: '', round: '', ev: [], stats: [], xi: [] };
  return { ...trim(m), venue: i.venue || '', round: '', ev: i.ev.map(([min, kind, side, who, a]) => ({ min, kind, side, who, note: kinds[kind] || (a ? (a[0] === '!' ? a.slice(1) : 'Assist ' + a) : 'Goal') })),
    stats: ['Possession', 'Shots', 'On target', 'Corners', 'Fouls'].map((name, k) => ({ name, h: i.stats[k][0], a: i.stats[k][1], unit: k ? '' : '%' })),
    xi: i.xi.map((s, k) => ({ side: 'ha'[k], shape: i.shape?.[k] || '', players: s.split(',').map((p, j) => { const n = p.match(/^\d+/)?.[0]; return { n: n ? +n : null, name: n ? p.slice(n.length + 1) : p, grid: i.shape ? GRID[j] : null }; }) })) };
};
export const table = (lg) => {
  const z = SNAP.leagues.find((l) => l.id === lg.snap); if (!z) return [];
  return [{ name: '', rows: SNAP.tables[lg.snap].split(',').map((r, i) => { const [c, w, d, l, p] = r.split(' '), pos = i + 1, hit = z.zones.find((x) => pos <= x[0]), out = z.drop && pos >= z.drop; return { pos, club: club(c), p: +w + +d + +l, w: +w, d: +d, l: +l, pts: p ? +p : 3 * w + +d, z: hit ? hit[2] : out ? 'c' : '', why: hit ? hit[1] : out ? 'Relegation' : '' }; }) }];
};
export const clubGames = (id) => { const g = ALL.filter((m) => m.h.id === id || m.a.id === id).map(trim); return { last: g.filter((m) => m.st === 'FT').sort((a, b) => b.ko.localeCompare(a.ko)), next: g.filter((m) => m.st === 'NS').sort((a, b) => a.ko.localeCompare(b.ko)) }; };
export const clubs = () => LEAGUES.filter((l) => l.snap).reverse().flatMap((l) => table(l)[0].rows.map((r) => ({ ...r.club, lg: l.name }))).filter((c, i, all) => all.findIndex((x) => x.id === c.id) === i).sort((a, b) => a.name.localeCompare(b.name));
export const leagueGames = (lg) => ALL.filter((m) => m.lg.id === lg.id).map((m) => ({ ...trim(m), round: '' }));
export const players = (lg) => { const p = SNAP.players[lg.snap], read = (s) => s.split('|').map((x) => { const w = x.split(' '), n = +w.pop(), c = w.pop(); return { name: w.join(' '), club: club(c), n }; }); return p ? { goals: read(p.goals), assists: read(p.assists) } : { goals: [], assists: [] }; };
