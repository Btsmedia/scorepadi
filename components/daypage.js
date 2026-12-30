import { Day, Refresh } from './client';
import { Problem } from './ui';
import { day, match, players, table } from '@/lib/feed';
import { RANK, byId } from '@/lib/leagues';
import { isDone, isLive } from '@/lib/match';
import { dayOf, full } from '@/lib/time';
export async function DayPage({ date }) {
  const today = dayOf(), list = await day(date).catch((e) => { console.error(e.message); return null; });
  if (!list) return <div className="C"><h1 className="ttl">Football scores, {full(date)}</h1><Problem /></div>;
  const main = list.filter((m) => m.lg.id in RANK), lg = main.map((m) => byId[m.lg.id]).find((l) => l && !l.cup), places = {};
  list.forEach((m) => { const p = byId[m.lg.id]?.place || m.lg.place; places[p] = (places[p] || 0) + 1; });
  /* The big card: a live game first, then the next one, then the result with the most goals in the biggest league. */
  const pick = main.find(isLive) || main.find((m) => m.st === 'NS') || main.reduce((a, m) => (!a || (RANK[m.lg.id] === RANK[a.lg.id] && m.hs + m.as > a.hs + a.as) ? m : a), null);
  const [t, p, d] = await Promise.all([lg ? table(lg).catch(() => []) : [], lg ? players(lg).catch(() => null) : null, pick ? match(pick.id).catch(() => null) : null]);
  const soon = date === today && list.some((m) => isLive(m) || (!isDone(m) && Math.abs(Date.now() - new Date(m.ko)) < 9e5));
  return <>{soon && <Refresh every={30} />}<Day key={date} date={date} today={today} main={main} others={list.length - main.length} places={places} top={pick && (d ? { ...d, lg: pick.lg } : { ...pick, ev: [], xi: [], stats: [] })} side={lg && { name: lg.name, slug: lg.slug, rows: t[0]?.rows, players: p?.goals || [] }} /></>;
}
