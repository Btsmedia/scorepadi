import { Row, MatchView, Refresh } from './client';
import { Table } from './ui';
import { clubGames, match, table } from '@/lib/feed';
import { byId } from '@/lib/leagues';
import { isDone, isLive } from '@/lib/match';
export const getMatch = async (params) => { const n = parseInt((await params).id, 10); return n > 0 && n < 1e8 ? match(n) : null; };
export async function MatchDetails({ m }) {
  const lg = byId[m.lg.id], groups = lg && !lg.cup ? await table(lg).catch(() => []) : [], g = groups.find((x) => x.rows.some((r) => r.club.id === m.h.id));
  const full = m.ev.length || m.xi.length, past = full ? [] : await Promise.all([m.h, m.a].map(async (c) => ({ c, ms: (await clubGames(c.id).catch(() => ({ last: [] }))).last.filter((x) => x.ko < m.ko).slice(0, 3) })));
  const near = !isDone(m) && Math.abs(Date.now() - new Date(m.ko)) < 36e5, some = past.some((p) => p.ms.length);
  return <>{(isLive(m) || near) && <Refresh every={30} />}<MatchView key={m.id} m={m} table={g && <section style={{ marginBottom: 12 }}><h3 className="hd">{lg.name} table</h3><div className="in" style={{ overflow: 'hidden' }}><Table rows={g.rows} max={4} me={[m.h.id, m.a.id]} /></div></section>}
    recent={some && past.map(({ c, ms }) => ms.length > 0 && <section key={c.id}><h3 className="hd">{c.name}, last results</h3><div style={{ margin: '0 -8px' }}>{ms.map((x) => <Row key={x.id} m={x} date />)}</div></section>)} /></>;
}
