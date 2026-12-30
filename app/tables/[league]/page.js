import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Key, Problem, Table } from '@/components/ui';
import { table } from '@/lib/feed';
import { LEAGUES, bySlug } from '@/lib/leagues';
export const revalidate = 1800;
export const generateStaticParams = () => [];
export async function generateMetadata({ params }) { const l = bySlug[(await params).league]; return l ? { title: `${l.name} table`, description: `The latest ${l.name} table: points, wins, draws and losses for every club.`, alternates: { canonical: `/tables/${l.slug}` } } : {}; }
export default async function Page({ params }) {
  const l = bySlug[(await params).league]; if (!l || l.cup) notFound();
  const g = await table(l).catch((e) => { console.error(e.message); return null; });
  return <div className="C"><h1 className="ttl">{l.name} table</h1><nav className="chips scr" aria-label="Leagues">{[l, ...LEAGUES.filter((x) => !x.cup && x !== l)].map((x) => <Link key={x.id} href={`/tables/${x.slug}`} prefetch={false} className="g" aria-current={x === l ? 'page' : undefined}>{x.name}</Link>)}</nav>
    {!g ? <Problem>This table is not loading</Problem> : !g.length ? <section className="g box"><h2>No {l.name} table yet</h2><p className="m">It appears here once the table is available.</p></section> : g.map((x, i) => <section key={i} className="g" style={{ overflow: 'hidden' }}>{g.length > 1 && <h2 className="hd">{x.name}</h2>}<Table rows={x.rows} /><Key rows={x.rows} /></section>)}</div>;
}
