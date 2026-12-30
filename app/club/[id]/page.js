import { notFound } from 'next/navigation';
import { Row, Star } from '@/components/client';
import { Badge, Problem } from '@/components/ui';
import { clubGames, table } from '@/lib/feed';
import { byId } from '@/lib/leagues';
import { clubUrl } from '@/lib/match';
export const revalidate = 1800;
export const generateStaticParams = () => [];
const ord = (n) => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const get = async (params) => { const id = parseInt((await params).id, 10); if (!(id > 0 && id < 1e8)) return null; const g = await clubGames(id), m = g.last[0] || g.next[0]; return m ? { ...g, club: m.h.id === id ? m.h : m.a } : null; };
export async function generateMetadata({ params }) { const x = await get(params).catch(() => null); return x ? { title: `${x.club.name} fixtures and results`, alternates: { canonical: clubUrl(x.club) } } : {}; }
export default async function Page({ params }) {
  let x; try { x = await get(params); } catch (e) { console.error(e.message); return <div className="C"><Problem>This club is not loading</Problem></div>; }
  if (!x) notFound();
  const lgs = [...new Set([...x.last, ...x.next].map((m) => m.lg.id))].map((i) => byId[i]).filter((l) => l && !l.cup);
  const at = (await Promise.all(lgs.map(async (l) => { const r = (await table(l).catch(() => [])).flatMap((g) => g.rows).find((y) => y.club.id === x.club.id); return r && `${ord(r.pos)} in ${l.name}`; }))).filter(Boolean);
  return <div className="C"><section className="g club"><Badge name={x.club.name} s={76} /><div><h1>{x.club.name}</h1>{at.map((t) => <p key={t} className="m">{t}</p>)}</div><Star club={x.club} /></section>
    {x.next.length > 0 && <section className="g" style={{ paddingBottom: 4 }}><h2 className="hd">Next</h2>{x.next.map((m) => <Row key={m.id} m={m} date />)}</section>}{x.last.length > 0 && <section className="g" style={{ paddingBottom: 4 }}><h2 className="hd">Results</h2>{x.last.map((m) => <Row key={m.id} m={m} date />)}</section>}</div>;
}
