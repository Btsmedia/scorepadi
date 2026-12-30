import { MatchView, Refresh } from './client';
import { Table } from './ui';
import { clubGames, match, table } from '@/lib/feed';
import { byId } from '@/lib/leagues';
import { isDone, isLive } from '@/lib/match';
export const getMatch = async (params) => { const n = parseInt((await params).id, 10); return n > 0 && n < 1e8 ? match(n) : null; };
export async function MatchDetails({ m }) {
  const lg = byId[m.lg.id], groups = lg && !lg.cup ? await table(lg).catch(() => []) : [], g = groups.find((x) => x.rows.some((r) => r.club.id === m.h.id));
  const past = m.ev.length || m.xi.length ? [] : (await Promise.all([m.h, m.a].map(async (c) => ({ c, ms: (await clubGames(c.id).catch(() => ({ last: [] }))).last.filter((x) => x.ko < m.ko && isDone(x)).slice(0, 5) })))).filter((p) => p.ms.length);
  const near = !isDone(m) && Math.abs(Date.now() - new Date(m.ko)) < 36e5;
  return <>{(isLive(m) || near) && <Refresh every={30} />}<MatchView key={m.id} m={m} past={past} table={g && <Table rows={g.rows} max={6} me={[m.h.id, m.a.id]} />} /></>;
}
