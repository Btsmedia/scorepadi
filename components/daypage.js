import Link from 'next/link';
import { Day, Refresh } from './client';
import { Problem, Table } from './ui';
import { day, table } from '@/lib/feed';
import { RANK, byId } from '@/lib/leagues';
import { isDone, isLive } from '@/lib/match';
import { dayOf, full } from '@/lib/time';
export async function DayPage({ date }) {
  const today = dayOf(), list = await day(date).catch((e) => { console.error(e.message); return null; });
  if (!list) return <div className="C"><h1 className="ttl">Football scores, {full(date)}</h1><Problem /></div>;
  const main = list.filter((m) => m.lg.id in RANK), lg = main.map((m) => byId[m.lg.id]).find((l) => l && !l.cup), t = lg && (await table(lg).catch(() => []))[0], places = {};
  list.forEach((m) => { const p = byId[m.lg.id]?.place || m.lg.place; places[p] = (places[p] || 0) + 1; });
  const soon = date === today && list.some((m) => isLive(m) || (!isDone(m) && Math.abs(Date.now() - new Date(m.ko)) < 9e5));
  return <>{soon && <Refresh every={30} />}<Day key={date} date={date} today={today} main={main} others={list.length - main.length} places={places}>{t && <section className="g" style={{ paddingBottom: 14 }}><h2 className="hd">{lg.name} table</h2><Table rows={t.rows} max={7} mini /><div style={{ padding: '10px 14px 0' }}><Link className="btn lit" style={{ width: '100%' }} href={`/tables/${lg.slug}`}>Full table</Link></div></section>}</Day></>;
}
