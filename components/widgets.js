'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Badge, Icon, Shirt, Table } from './ui';
import { look } from '@/lib/badge';
import { byId } from '@/lib/leagues';
import { clubUrl, hasScore, isDone, isLive, label, matchUrl } from '@/lib/match';
import { dayOf, dm, time, weekday } from '@/lib/time';

/* Small cards that answer one question each. All of them use the same glass panel as the rest of the site. */
const lgName = (m) => byId[m.lg.id]?.name || m.lg.name;
export const last = (n) => n.split(' ').pop();
export const same = (a, b) => a === b || last(a) === last(b);
export const Head = ({ title, sub, children }) => <div className="wh"><h2>{title}{sub && <small>{sub}</small>}</h2>{children}</div>;

/* ---- goal map ---- */
/* The feed says who scored and who passed, not where. So the dots stand at each player's place in the line-up. */
const spot = (m, side, name) => {
  const x = m.xi.find((v) => v.side === side), all = (x?.players || []).filter((p) => p.grid), p = all.find((q) => q.name === name) || all.find((q) => same(q.name, name)); if (!p) return null;
  return place(all, p, side);
};
const place = (all, p, side) => { const at = (q) => q.grid.split(':').map(Number), rows = Math.max(...all.map((q) => at(q)[0])), [r, c] = at(p), n = all.filter((q) => at(q)[0] === r).length, X = 34 + ((r - 1) / Math.max(rows - 1, 1)) * 200, Y = 14 + (c / (n + 1)) * 162; return side === 'h' ? { X, Y } : { X: 300 - X, Y: 190 - Y }; };
const moves = (m) => { let h = 0, a = 0; return m.ev.filter((e) => e.kind === 'g').map((e) => { if (e.side === 'h') h++; else a++; return { ...e, h, a }; }).flatMap((e) => {
  if (e.note === 'Own goal') return []; const to = { X: e.side === 'h' ? 291 : 9, Y: 95 }, pen = e.note === 'Penalty', from = pen ? { X: e.side === 'h' ? 262 : 38, Y: 95 } : spot(m, e.side, e.who), by = /^Assist /.test(e.note) ? e.note.slice(7) : '';
  return from ? [{ ...e, to, from, by, pen, mate: by && spot(m, e.side, by) }] : []; }); };
const Arrow = ({ a, b, gap = 9 }) => { const d = Math.hypot(b.X - a.X, b.Y - a.Y) || 1, u = (b.X - a.X) / d, v = (b.Y - a.Y) / d, x = b.X - u * gap, y = b.Y - v * gap; return d < gap * 2 + 6 ? null : <g className="ar"><path d={`M${a.X + u * gap} ${a.Y + v * gap}L${x} ${y}`} /><path d={`M${x - u * 7 - v * 5} ${y - v * 7 + u * 5}L${x} ${y}L${x - u * 7 + v * 5} ${y - v * 7 - u * 5}`} /></g>; };
export const hasMoves = (m) => m && moves(m).length > 0;
export function GoalMap({ m, link }) {
  const all = moves(m), [i, setI] = useState(-1); if (!all.length) return null;
  const at = i < 0 ? all.length - 1 : Math.min(i, all.length - 1), g = all[at], team = m.xi.find((v) => v.side === g.side), rest = (team?.players || []).filter((p) => p.grid), go = (n) => setI((at + n + all.length) % all.length);
  return <section className="g wg gm" aria-label="How the goals came"><Head title={link ? lgName(m) : 'Goal map'} sub={link ? '' : `${at + 1} of ${all.length}`}><b className="hot n">{g.min}&apos;</b></Head>
    <div className="gmb"><span className="gs"><Badge name={m.h.name} s={46} /><b className="n">{g.h}</b></span>
      <svg viewBox="0 0 300 190" className="pit" role="img" aria-label={`${g.who} scored for ${(g.side === 'h' ? m.h : m.a).name}${g.by ? `, assisted by ${g.by}` : ''}`}>
        <g className="ln"><rect x="2" y="2" width="296" height="186" rx="12" /><path d="M150 2v186M2 45h40a6 6 0 0 1 6 6v88a6 6 0 0 1-6 6H2M298 45h-40a6 6 0 0 0-6 6v88a6 6 0 0 0 6 6h40M2 72h11a4 4 0 0 1 4 4v38a4 4 0 0 1-4 4H2M298 72h-11a4 4 0 0 0-4 4v38a4 4 0 0 0 4 4h11" /><circle cx="150" cy="95" r="25" /></g>
        {!g.pen && rest.map((p) => { const q = place(rest, p, g.side); return <circle key={p.name} cx={q.X} cy={q.Y} r="4" className="mt" />; })}
        <g key={at} className="mv1">{g.mate && <><Arrow a={g.mate} b={g.from} /><circle cx={g.mate.X} cy={g.mate.Y} r="6.500" fill="#f9f4ea" /></>}<Arrow a={g.from} b={g.to} gap={8} /><circle cx={g.from.X} cy={g.from.Y} r="7.500" fill="#f0594c" stroke="#fff" strokeWidth="1.500" /></g></svg>
      <span className="gs"><Badge name={m.a.name} s={46} /><b className="n">{g.a}</b></span></div>
    <div className="gmf"><button className="ib" onClick={() => go(-1)} aria-label="Previous goal"><Icon n="back" s={20} /></button><p aria-live="polite"><b>{g.who}</b><small>{g.pen ? 'Penalty' : g.by ? `Assist ${g.by}` : 'Goal'}</small></p><button className="ib" onClick={() => go(1)} aria-label="Next goal"><Icon n="next" s={20} /></button></div>
    {!link && <p className="fine">Dots show line-up positions, not the exact move.</p>}</section>;
}

/* ---- the big match card: score on one side, goals on the other ---- */
export function Feature({ m }) {
  const by = (side) => { const l = new Map(); (m.ev || []).filter((e) => (e.kind === 'g' || e.kind === 'r') && e.side === side).forEach((e) => { const k = e.who + e.kind; l.set(k, { who: last(e.who), red: e.kind === 'r', t: [...(l.get(k)?.t || []), `${e.min}'${e.note === 'Penalty' ? ' pen' : e.note === 'Own goal' ? ' og' : ''}`] }); }); return [...l.values()]; };
  const h0 = by('h'), a0 = by('a'), n = h0.length + a0.length, h = n > 5 ? h0.slice(0, a0.length > 1 ? 2 : 3) : h0, a = n > 5 ? a0.slice(0, 4 - h.length) : a0, on = hasScore(m), codes = [look(m.h.name)[0], look(m.a.name)[0]], day = dayOf(m.ko), Side = ({ l, c }) => l.map((e, i) => <li key={i} className={c}>{e.red && <i className="cd r" />}<b>{e.who}</b> <span>{e.t.join(', ')}</span></li>);
  return <Link className="ft" href={matchUrl(m)} prefetch={false} scroll={false}><span className="fl"><span className="fk">{lgName(m)}</span><span className="fd"><Badge name={m.h.name} s={96} /><span className={`n ${on ? '' : 'ko'}`}>{on ? <>{m.hs}<i />{m.as}</> : time(m.ko)}</span><Badge name={m.a.name} s={96} /></span><span className="fn"><b>{m.h.name}</b><b>{m.a.name}</b></span></span>
    <span className="fr"><span className="fh"><b>{codes[0]}</b><span className={isLive(m) ? 'hot' : 'm'}>{isLive(m) && <i className="dot" />}{on ? (isDone(m) ? 'FT' : label(m)) : 'v'}</span><b>{codes[1]}</b></span>
      {h.length + a.length > 0 ? <ul><Side l={h} c="" /><Side l={a} c="aw" />{n > h.length + a.length && <li><span>+{n - h.length - a.length} more</span></li>}</ul> : <span className="fe">{on ? 'No goals yet' : <>{day === dayOf() ? 'Today' : `${weekday(day)} ${dm(day)}`}<br />Kick-off {time(m.ko)}</>}{m.venue && <><br />{m.venue}</>}</span>}<span className="fm">Details<Icon n="next" s={16} /></span></span></Link>;
}

/* ---- one match, small ---- */
export const MiniMatch = ({ title, m }) => <Link className="g wg mm" href={matchUrl(m)} prefetch={false} scroll={false}><Head title={title} sub={lgName(m)} /><span className="mmb"><span><Badge name={m.h.name} s={52} /><b>{m.h.name}</b></span><span className="mmc">{hasScore(m) ? <><span className="n">{m.hs} – {m.as}</span><small>{isLive(m) ? label(m) : dm(dayOf(m.ko))}</small></> : <><span className="n t">{time(m.ko)}</span><small>{dm(dayOf(m.ko))}</small></>}</span><span><Badge name={m.a.name} s={52} /><b>{m.a.name}</b></span></span></Link>;

/* ---- last five games ---- */
const WORD = { W: 'Won', D: 'Drew', L: 'Lost' };
const result = (m, id) => { const [x, y] = m.h.id === id ? [m.hs, m.as] : [m.as, m.hs]; return x > y ? 'W' : x < y ? 'L' : 'D'; };
export function Form({ club, games, title }) {
  const l = games.filter((m) => isDone(m) && m.hs !== null).slice(0, 5).reverse(), [i, setI] = useState(-1); if (!l.length) return null;
  const at = i < 0 ? l.length - 1 : i, m = l[at], r = result(m, club.id);
  return <section className={`g wg fo r${r}`}><Head title={title || (l.length === 5 ? 'Last five' : 'Recent games')} sub={l.length > 1 ? 'Newest on the right' : ''} /><div className="fos" role="group" aria-label="Pick a game">{l.map((x, k) => { const y = result(x, club.id); return <button key={x.id} className={'r' + y} aria-pressed={k === at} aria-label={`${WORD[y]}, ${x.h.name} ${x.hs}-${x.as} ${x.a.name}`} onClick={() => setI(k)}><span>{y}</span></button>; })}</div>
    <Link className="mmb" href={matchUrl(m)} prefetch={false} scroll={false}><span><Badge name={m.h.name} s={48} /><b>{m.h.name}</b></span><span className="mmc"><span className="n">{m.hs} – {m.as}</span><small>{dm(dayOf(m.ko))}</small></span><span><Badge name={m.a.name} s={48} /><b>{m.a.name}</b></span></Link></section>;
}

/* ---- top player ---- */
export const PlayerCard = ({ p, lg, href, title = 'Top scorer' }) => <Link className="g wg pc" href={href} prefetch={false} style={{ '--k': look(p.club.name)[1] }}><small className="pcl"><Badge name={p.club.name} s={20} />{p.club.name}</small><b className="pcn">{p.name}</b><span className="pcs"><span><b className="n">{p.goals ?? p.n}</b> goals</span>{p.assists !== undefined && <span><b className="n">{p.assists}</b> assists</span>}{p.apps > 0 && <span><b className="n">{p.apps}</b> games</span>}</span><small className="m">{title}, {lg}</small><Shirt club={p.club.name} s={128} /></Link>;

/* ---- season numbers ---- */
export const Tiles = ({ title, sub, items, name }) => <section className="g wg ti"><Head title={title} sub={sub} /><div className="tib"><Badge name={name} s={74} /><div>{items.map(([n, l, k]) => <span key={l} className="in">{k && <i className={`cd ${k}`} />}<b className="n">{n}</b><small>{l}</small></span>)}</div></div></section>;

export const TableCard = ({ rows, lg, max = 5, href }) => <section className="g wg tc"><Head title="Table" sub={lg} /><Table rows={rows} max={max} mini /><Link className="btn lit wb" href={href} prefetch={false}>Full table</Link></section>;
export const PlayerList = ({ list, unit, max = 20 }) => <ol className="pll">{list.slice(0, max).map((p, i) => <li key={p.name + i}><span className="n m">{list.findIndex((x) => x.n === p.n) + 1}</span><Shirt club={p.club.name} s={36} /><Link href={clubUrl(p.club)} prefetch={false}><b>{p.name}</b><small>{p.club.name}</small></Link><b className="n">{p.n}<span className="vh"> {unit}</span></b></li>)}</ol>;

/* One card, two tabs: keeps the side of the page short. */
export function SideTabs({ rows, scorers, lg, slug }) {
  const names = [rows?.length && 'Table', scorers?.length && 'Top scorers'].filter(Boolean), [t, setT] = useState(names[0]); if (!names.length) return null;
  return <section className="g wg tc"><Head title={lg} />{names.length > 1 && <div className="tabs in" role="group" aria-label="Show">{names.map((n) => <button key={n} aria-pressed={t === n} onClick={() => setT(n)}>{n}</button>)}</div>}{t === 'Table' ? <Table rows={rows} max={7} mini /> : <PlayerList list={scorers} unit="goals" max={6} />}<Link className="btn lit wb" href={`/league/${slug}/${t === 'Table' ? 'table' : 'players'}`} prefetch={false}>{t === 'Table' ? 'Full table' : 'All top players'}</Link></section>;
}
