import Link from 'next/link';
import { look } from '@/lib/badge';
import { clubUrl, hasScore, isLive, label } from '@/lib/match';
import { dayOf, dm, time } from '@/lib/time';

const P = {
  ball: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4.500 4.300 3.100-1.600 5H9.300l-1.600-5zM12 7.500V3m4.300 7.600 4.300-1.400m-5.900 6.400 2.600 3.700m-8-3.700-2.600 3.700m1-8.700L3.400 9.200',
  live: 'M12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5M7.500 7.500a6.400 6.400 0 0 0 0 9m9-9a6.400 6.400 0 0 1 0 9m-12-12a10.600 10.600 0 0 0 0 15m15-15a10.600 10.600 0 0 1 0 15',
  star: 'm12 3.300 2.700 5.500 6 .9-4.300 4.200 1 6L12 17l-5.400 2.900 1-6L3.300 9.700l6-.9z', table: 'M4 6h3m3 0h10M4 12h3m3 0h7M4 18h3m3 0h4',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14m9 16-3.600-3.600', back: 'm15 5-7 7 7 7', date: 'M4 6.500h16V20H4zM4 11h16M9 3.500v5m6-5v5',
  x: 'M6 6l12 12M18 6 6 18', down: 'm6 9 6 6 6-6', next: 'm9 5 7 7-7 7',
};
export const Icon = ({ n, s = 22, fill = 'none' }) => <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>;
const SHIELD = 'M20 1.500 37 6v17.500C37 34 29.500 40 20 44.500 10.500 40 3 34 3 23.500V6Z';
/* The feed also has official crests. Showing them can need the clubs' permission, so Scorepadi draws its own. */
export const Badge = ({ name, s = 24, className = '' }) => { const [code, a, b, t] = look(name);
  return <svg className={`bdg ${className}`} width={s} height={Math.round(s * 1.15)} viewBox="0 0 40 46" aria-hidden="true"><path d={SHIELD} fill={a} /><path d="M4.500 30.500h31C32.500 37 27 41.200 20 44.500 13 41.200 7.500 37 4.500 30.500Z" fill={b} /><path d={SHIELD} fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.500" /><text x="20" y="23.800" textAnchor="middle" fill={t} className="n" style={{ fontSize: 13.5 }}>{code}</text></svg>; };

const SHIRT = 'M15 4 5 9 1 21l8 3 1-3v25h28V21l1 3 8-3-4-12-10-5c-2 4-14 4-18 0Z';
export const Shirt = ({ club, n, s = 42 }) => { const [, a, b, t] = look(club), pale = a === '#f4f1ea'; return <svg className="shirt" width={s} height={s} viewBox="0 0 48 48" aria-hidden="true"><path d={SHIRT} fill={a} stroke={pale ? b : '#fff'} strokeWidth="1.400" /><path d="M11 6 5 9 1 21l8 3 2-5ZM37 6l6 3 4 12-8 3-2-5Z" fill={pale ? a : '#f7f0e4'} />{n != null && <text x="24" y="33" textAnchor="middle" className="n" style={{ fontSize: 18 }} fill={t}>{n}</text>}</svg>; };

/* Small round flags, drawn so they look the same on every phone and computer. */
const V = (a, b, c) => [[0, 0, 8, 24, a], [8, 0, 8, 24, b], [16, 0, 8, 24, c]], H = (a, b, c, h = 8) => [[0, 0, 24, h, a], [0, h, 24, 24 - 2 * h, b], [0, 24 - h, 24, h, c]];
const FLAGS = { Nigeria: V('#0a8f4f', '#fff', '#0a8f4f'), Italy: V('#168a45', '#fff', '#cd2b37'), France: V('#1f3f98', '#fff', '#e2333f'), Belgium: V('#1c1a17', '#f6d02f', '#d92f3a'), Germany: H('#1c1a17', '#d8222c', '#f6c51d'), Netherlands: H('#b0202f', '#fff', '#23468f'), Spain: H('#c8202f', '#f6c51d', '#c8202f', 6), Ghana: H('#cf2433', '#f6d02f', '#116c42'), Egypt: H('#cf2433', '#fff', '#1c1a17'), Portugal: [[0, 0, 9, 24, '#116c42'], [9, 0, 15, 24, '#d42a33']], England: [[0, 0, 24, 24, '#fff'], [10, 0, 4, 24, '#cd2230'], [0, 10, 24, 4, '#cd2230']], Europe: [[0, 0, 24, 24, '#1a3f9c']], Africa: [[0, 0, 24, 24, '#0d7a4a'], [0, 12, 24, 12, '#f0b429']] };
export const Flag = ({ of, s = 24 }) => { const f = FLAGS[of], id = 'f' + of.replace(/\W/g, '') + s; return <svg className="flag" width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><clipPath id={id}><circle cx="12" cy="12" r="12" /></clipPath><g clipPath={`url(#${id})`}>{(f || [[0, 0, 24, 24, '#3a6ea8']]).map((r, i) => <rect key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} fill={r[4]} />)}{of === 'Europe' && [...Array(12)].map((_, i) => <circle key={i} cx={(12 + 7 * Math.sin(i * .5236)).toFixed(1)} cy={(12 - 7 * Math.cos(i * .5236)).toFixed(1)} r="1.100" fill="#f6d02f" />)}{!f && <path d="M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20" fill="none" stroke="#fff" strokeWidth="1.500" strokeOpacity=".8" />}</g></svg>; };

export const Pill = ({ m }) => <span className={`pill ${isLive(m) ? 'on' : ''}`}>{isLive(m) && <span className="dot" />}{label(m, dm(dayOf(m.ko)))}</span>;
export const Duel = ({ m, s = 72, links }) => { const N = ({ c }) => <div className="sd"><Badge name={c.name} s={s} />{links ? <Link href={clubUrl(c)} prefetch={false}>{c.name}</Link> : c.name}</div>;
  return <div className="duel"><N c={m.h} /><div className="md">{hasScore(m) ? <span className="n">{m.hs} – {m.as}</span> : <span className="n t">{time(m.ko)}</span>}<Pill m={m} /></div><N c={m.a} /></div>; };

export function Table({ rows, max, me = [], mini }) {
  const top = max ? rows.filter((r) => r.pos <= max || me.includes(r.club.id)) : rows, gd = !mini && rows[0]?.gd !== undefined, H = ({ t, c, children }) => <th className={c}><abbr title={t}>{children}</abbr></th>;
  return <table className={mini ? '' : `full ${gd ? 'gd' : ''}`}><thead><tr><th><span aria-label="Position">#</span></th><th className="tn">Club</th><H t="Played">P</H>{!mini && <><H t="Won" c="wdl">W</H><H t="Drawn" c="wdl">D</H><H t="Lost" c="wdl">L</H></>}{gd && <H t="Goal difference" c="gdc">GD</H>}<th className="p">Pts</th></tr></thead>
    <tbody>{top.map((r) => <tr key={r.club.id} className={me.includes(r.club.id) ? 'me' : ''}><td className="n" data-z={r.z || undefined}>{r.pos}</td><td className="tn"><Link href={clubUrl(r.club)} prefetch={false}><Badge name={r.club.name} s={24} /><span>{r.club.name}</span></Link></td><td>{r.p}</td>{!mini && <><td className="wdl">{r.w}</td><td className="wdl">{r.d}</td><td className="wdl">{r.l}</td></>}{gd && <td>{r.gd > 0 ? '+' : ''}{r.gd}</td>}<td className="p n">{r.pts}</td></tr>)}</tbody></table>;
}
export const Key = ({ rows }) => { const k = new Map(); rows.forEach((r) => { if (r.z && r.why && !k.has(r.why)) k.set(r.why, r.z); }); return k.size > 0 && <div className="key">{[...k].map(([w, z]) => <span key={w} data-z={z}>{w}</span>)}</div>; };
export const Problem = ({ children }) => <section className="g box"><h2>{children || 'Scores are not loading'}</h2><p className="m">The score service did not answer. Wait a minute, then refresh the page.</p></section>;
