import { Groups, Refresh, Row } from '@/components/client';
import { Problem } from '@/components/ui';
import { day, liveNow, preview } from '@/lib/feed';
import { lastDay } from '@/lib/snapfeed';
import { RANK } from '@/lib/leagues';
import { dayOf } from '@/lib/time';
export const revalidate = 20;
export const metadata = { title: 'Live football scores', alternates: { canonical: '/live' } };
export default async function Page() {
  const now = await liveNow().catch((e) => { console.error(e.message); return null; });
  const next = now && !now.length ? (await day(preview ? lastDay() : dayOf()).catch(() => [])).filter((m) => m.st === 'NS' && m.lg.id in RANK).sort((a, b) => a.ko.localeCompare(b.ko)).slice(0, 12) : [];
  return <div className="C"><Refresh every={30} /><h1 className="ttl">Live</h1>{!now ? <Problem /> : now.length ? <><p className="m">{now.length} {now.length === 1 ? 'match' : 'matches'} on now</p><div className="g" style={{ paddingBottom: 4, marginTop: 12 }}><Groups list={now} /></div></> : <><section className="g box"><h2>No games on right now</h2><p className="m">This page fills up at kick-off and updates by itself.</p></section>{next.length > 0 && <section className="g" style={{ paddingBottom: 4 }}><h2 className="hd">Coming up</h2><div className="grp in">{next.map((m) => <Row key={m.id} m={m} />)}</div></section>}</>}</div>;
}
