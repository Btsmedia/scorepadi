import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MatchDetails, getMatch } from '@/components/matchdata';
import { Icon, Problem } from '@/components/ui';
import { hasScore, matchUrl } from '@/lib/match';
import { SITE } from '@/lib/site';
import { dayOf, full, time } from '@/lib/time';
export const revalidate = 30;
export const generateStaticParams = () => [];
export async function generateMetadata({ params }) {
  const m = await getMatch(params).catch(() => null); if (!m) return {};
  const v = `${m.h.name} v ${m.a.name}`;
  return { title: hasScore(m) ? `${m.h.name} ${m.hs}-${m.as} ${m.a.name}` : `${v}, ${time(m.ko)}`, description: `${v} in the ${m.lg.name}, ${full(dayOf(m.ko))}. Score, goals, line-ups and stats.`, alternates: { canonical: matchUrl(m) } };
}
export default async function Page({ params }) {
  let m; try { m = await getMatch(params); } catch (e) { console.error(e.message); return <div className="C"><Problem>This match is not loading</Problem></div>; }
  if (!m) notFound();
  const ld = { '@context': 'https://schema.org', '@type': 'SportsEvent', name: `${m.h.name} v ${m.a.name}`, startDate: m.ko, sport: 'Football', url: SITE + matchUrl(m), ...(m.venue && { location: { '@type': 'Place', name: m.venue } }), homeTeam: { '@type': 'SportsTeam', name: m.h.name }, awayTeam: { '@type': 'SportsTeam', name: m.a.name } };
  return <div className="C w"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} /><Link className="back" href={dayOf(m.ko) === dayOf() ? '/' : `/scores/${dayOf(m.ko)}`}><Icon n="back" />Scores</Link><h1 className="vh">{m.h.name} v {m.a.name}</h1><div className="g"><MatchDetails m={m} /></div></div>;
}
