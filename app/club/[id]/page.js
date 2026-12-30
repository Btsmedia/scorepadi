import { notFound } from 'next/navigation';
import { Row, Star, Tabs } from '@/components/client';
import { Form, MiniMatch, Tiles } from '@/components/widgets';
import { Badge, Problem } from '@/components/ui';
import { clubGames, clubSeason, table } from '@/lib/feed';
import { byId } from '@/lib/leagues';
import { clubUrl, isDone } from '@/lib/match';
import { seasonName } from '@/lib/time';
export const revalidate = 1800;
export const generateStaticParams = () => [];
const ord = (n) => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const get = async (params) => { const id = parseInt((await params).id, 10); if (!(id > 0 && id < 1e8)) return null; const g = await clubGames(id), m = g.last[0] || g.next[0]; return m ? { ...g, club: m.h.id === id ? m.h : m.a } : null; };
export async function generateMetadata({ params }) { const x = await get(params).catch(() => null); return x ? { title: `${x.club.name} fixtures and results`, alternates: { canonical: clubUrl(x.club) } } : {}; }
export default async function Page({ params }) {
  let x; try { x = await get(params); } catch (e) { console.error(e.message); return <div className="C"><Problem>This club is not loading</Problem></div>; }
  if (!x) notFound();
  const lgs = [...new Set([...x.last, ...x.next].map((m) => m.lg.id))].map((i) => byId[i]).filter((l) => l && !l.cup);
  const rows = (await Promise.all(lgs.map(async (l) => { const r = (await table(l).catch(() => [])).flatMap((g) => g.rows).find((y) => y.club.id === x.club.id); return r && { l, r }; }))).filter(Boolean), home = rows.find((y) => !['Europe', 'Africa'].includes(y.l.place)) || rows[0], s = home && (await clubSeason(x.club.id, home.l).catch(() => null)), last = x.last.find(isDone);
  const items = s ? [[s.p, 'Games'], [s.goals, 'Goals'], [s.yellow, 'Yellow cards', 'y'], [s.red, 'Red cards', 'r']] : home && [[home.r.p, 'Games'], [home.r.w, 'Won'], [home.r.d, 'Drawn'], [home.r.l, 'Lost']];
  const List = ({ ms, none }) => ms.length ? <div className="g pad"><div className="grp in">{ms.map((m) => <Row key={m.id} m={m} date />)}</div></div> : <p className="g note">{none}</p>;
  return <div className="C"><section className="lgh"><Badge name={x.club.name} s={58} /><div><h1 className="lgt">{x.club.name}</h1>{rows.map(({ l, r }) => <p key={l.id} className="m">{ord(r.pos)} in {l.name}</p>)}</div><Star club={x.club} /></section>
    <Tabs names={['Overview', 'Fixtures', 'Results']}><div className="wgs">{x.next[0] && <MiniMatch title="Next match" m={x.next[0]} />}{last && <Form club={x.club} games={x.last} />}{items && <Tiles title={`${seasonName()} season`} sub={home.l.name} items={items} name={x.club.name} />}</div><List ms={x.next} none="No fixtures yet." /><List ms={x.last} none="No results yet." /></Tabs></div>;
}
