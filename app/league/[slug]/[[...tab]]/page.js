import { notFound } from 'next/navigation';
import Link from 'next/link';
import { LeagueMatches, LeaguePlayers, LeagueTable } from '@/components/league';
import { Refresh, Row } from '@/components/client';
import { Problem } from '@/components/ui';
import { MiniMatch, PlayerCard, TableCard } from '@/components/widgets';
import { leagueGames, players, preview, table } from '@/lib/feed';
import { bySlug } from '@/lib/leagues';
import { isDone, isLive } from '@/lib/match';
import { dayOf, dm } from '@/lib/time';
export const revalidate = 60;
export const generateStaticParams = () => [];
const TABS = { '': 'scores, table and top players', matches: 'fixtures and results', table: 'table', players: 'top scorers and assists' };
const read = async (params) => { const { slug, tab = [] } = await params, l = bySlug[slug], t = tab.join('/'); return l && t in TABS && !(l.cup && t === 'table') ? { l, t } : null; };
export async function generateMetadata({ params }) { const x = await read(params); return x ? { title: `${x.l.name} ${TABS[x.t]}`, description: `${x.l.name} ${TABS[x.t]}, in Nigerian time.`, alternates: { canonical: `/league/${x.l.slug}${x.t && '/' + x.t}` } } : {}; }
const Empty = ({ t, children }) => <section className="g box"><h2>{t}</h2><p className="m">{children}</p></section>;
export default async function Page({ params }) {
  const x = await read(params); if (!x) notFound();
  const { l, t } = x, at = `/league/${l.slug}`, bad = (e) => { console.error(e.message); return null; }, h1 = <h1 className="vh">{l.name} {TABS[t]}</h1>;
  if (t === 'table') { const g = await table(l).catch(bad); return <>{h1}{!g ? <Problem>This table is not loading</Problem> : g.length ? <LeagueTable groups={g} /> : <Empty t={`No ${l.name} table yet`}>{preview ? 'It appears here once the live data is connected.' : 'It appears here once the season starts.'}</Empty>}</>; }
  if (t === 'players') { const p = await players(l).catch(bad); return <>{h1}{!p ? <Problem>Top players are not loading</Problem> : p.goals.length ? <LeaguePlayers {...p} /> : <Empty t="No top players yet">{preview ? 'They appear here once the live data is connected.' : 'They appear here after the first goals.'}</Empty>}</>; }
  const ms = await leagueGames(l).catch(bad); if (!ms) return <>{h1}<Problem>These matches are not loading</Problem></>;
  const live = ms.some(isLive) && <Refresh every={30} />;
  if (t === 'matches') { if (!ms.length) return <>{h1}<Empty t="No matches yet">{preview ? 'They appear here once the live data is connected.' : 'They appear here once the fixtures are out.'}</Empty></>;
    const clubs = [...new Map(ms.flatMap((m) => [[m.h.id, m.h], [m.a.id, m.a]])).values()], n = new Map(clubs.map((c, i) => [c.id, i])), rounds = [...new Set(ms.map((m) => m.round))];
    return <>{h1}{live}<LeagueMatches clubs={clubs} rounds={rounds} lg={ms[0].lg} games={ms.map((m) => [m.id, m.ko, m.st, n.get(m.h.id), n.get(m.a.id), m.hs, m.as, m.min, rounds.indexOf(m.round)])} /></>; }
  const [g, p] = await Promise.all([l.cup ? [] : table(l).catch(() => []), players(l).catch(() => ({ goals: [] }))]), next = ms.find(isLive) || ms.find((m) => m.st === 'NS'), done = ms.filter(isDone).slice(-4).reverse(), soon = ms.filter((m) => m.st === 'NS' && m !== next).slice(0, 4);
  const a = new Date(ms[0]?.ko), z = new Date(ms[ms.length - 1]?.ko), pc = Math.round(Math.min(1, Math.max(0, (Date.now() - a) / (z - a))) * 100);
  if (!ms.length && !g.length) return <>{h1}<Empty t={`${l.name} is not on yet`}>{preview ? 'Matches, table and top players appear here once the live data is connected.' : 'Matches appear here once the fixtures are out.'}</Empty></>;
  return <>{h1}{live}<div className="wgs">{next && <MiniMatch title={isLive(next) ? 'On now' : 'Next match'} m={next} />}{p.goals[0] && <PlayerCard p={p.goals[0]} lg={l.name} href={at + '/players'} />}{g[0] && <TableCard rows={g[0].rows} lg={g.length > 1 ? g[0].name : ''} href={at + '/table'} />}
      {(done.length > 0 || soon.length > 0) && <section className="g wg"><div className="wh"><h2>{done.length ? 'Latest results' : 'Coming up'}</h2></div><div className="grp in">{(done.length ? done : soon).map((m) => <Row key={m.id} m={m} date />)}</div><Link className="btn lit wb" href={at + '/matches'} prefetch={false}>All matches</Link></section>}</div>
    {!preview && ms.length > 1 && <section className="g pad sea"><p><b>Season</b><span className="m">{pc}% gone</span></p><div className="in"><i style={{ width: pc + '%' }} /></div><p className="m"><span>{dm(dayOf(a))}</span><span>{dm(dayOf(z))}</span></p></section>}</>;
}
