'use client';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link, { useLinkStatus } from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Badge, Duel, Flag, Icon, Shirt } from './ui';
import { Feature, Form, GoalMap, PlayerCard, SideTabs, TableCard, hasMoves, last, same } from './widgets';
import { clubUrl, hasScore, isDone, isLive, label, matchUrl } from '@/lib/match';
import { RANK, byId } from '@/lib/leagues';
import { dayOf, dm, shift, time, weekday } from '@/lib/time';

/* Followed clubs and matches live in this browser only. */
const NONE = [];
const store = (key, max) => {
  const subs = new Set(); let memo = NONE, raw = null;
  const read = () => { let s; try { s = localStorage.getItem(key); } catch { return memo; } if (s !== raw) { raw = s; try { memo = JSON.parse(s) || NONE; } catch { memo = NONE; } } return memo; };
  const use = () => useSyncExternalStore((f) => { subs.add(f); addEventListener('storage', f); return () => { subs.delete(f); removeEventListener('storage', f); }; }, read, () => NONE);
  const flip = (x) => { const l = read(), next = l.some((y) => y.id === x.id) ? l.filter((y) => y.id !== x.id) : [...l, x].slice(-max); try { localStorage.setItem(key, JSON.stringify(next)); } catch { memo = next; } subs.forEach((f) => f()); };
  return { use, flip };
};
const Clubs = store('scorepadi-clubs', 12), Games = store('scorepadi-games', 40), Lgs = store('scorepadi-leagues', 20);
export function LeagueStar({ lg, wide }) { const on = Lgs.use().some((x) => x.id === lg.id); return <button className={wide ? 'btn lit' : 'ib'} aria-pressed={on} aria-label={wide ? undefined : `Follow ${lg.name}`} title="Followed leagues come first on Scores" onClick={() => Lgs.flip({ id: lg.id })}><span style={{ color: on ? 'var(--b)' : undefined, display: 'flex' }}><Icon n="star" s={20} fill={on ? 'currentColor' : 'none'} /></span>{wide && (on ? 'Following' : 'Follow')}</button>; }
export function Star({ club }) { const on = Clubs.use().some((c) => c.id === club.id); return <button className="btn lit" aria-pressed={on} onClick={() => Clubs.flip({ id: club.id, name: club.name })}><span style={{ color: on ? 'var(--b)' : undefined, display: 'flex' }}><Icon n="star" s={20} fill={on ? 'currentColor' : 'none'} /></span>{on ? 'Following' : 'Follow'}</button>; }
const Fav = ({ m, className = 'fv' }) => { const on = Games.use().some((x) => x.id === m.id); return <button className={className} aria-pressed={on} aria-label={`Follow ${m.h.name} v ${m.a.name}`} onClick={() => Games.flip({ id: m.id })} style={on ? { color: 'var(--b)' } : undefined}><Icon n="star" s={20} fill={on ? 'currentColor' : 'none'} /></button>; };
export const FollowMatch = ({ m }) => { const on = Games.use().some((x) => x.id === m.id); return <button className="fol in" aria-pressed={on} onClick={() => Games.flip({ id: m.id })}><span className="ib lit" style={{ width: 40, height: 40 }}><Icon n="star" s={19} /></span><span>Follow this match<small>Pin it to the top of your scores</small></span><span className="tg" /></button>; };

/* Pulls fresh scores while the page is open and visible. */
export function Refresh({ every }) { const r = useRouter(); useEffect(() => { const go = () => { if (!document.hidden) r.refresh(); }, t = setInterval(go, every * 1000); document.addEventListener('visibilitychange', go); return () => { clearInterval(t); document.removeEventListener('visibilitychange', go); }; }, [every, r]); return null; }


const NAV = [['/', 'Scores', 'ball'], ['/live', 'Live', 'live'], ['/following', 'Following', 'star'], ['/leagues', 'Leagues', 'table']];
const here = (p, h) => (h === '/' ? p === '/' || p.startsWith('/scores') || p.startsWith('/match') : p.startsWith(h === '/leagues' ? '/league' : h));
export function Nav({ s = 20 }) { const p = usePathname(); return NAV.map(([h, n, i]) => <Link key={h} href={h} aria-current={here(p, h) ? 'page' : undefined}><Icon n={i} s={s} />{n}</Link>); }

/* Every pop-up uses this: glass panel, close button, Escape and a tap outside all close it. */
function Pop({ title, onClose, wide, className = '', head, children }) {
  const d = useRef(null);
  useEffect(() => { const el = d.current; if (!el.open) el.showModal(); const o = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; return () => { document.documentElement.style.overflow = o; }; }, []);
  return <dialog ref={d} className={`pop ${wide ? 'wide' : ''} ${className}`} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => e.target === d.current && onClose()}>
    <div className="ph"><button className="ib lit" style={{ width: 46, height: 46 }} onClick={onClose} aria-label="Close"><Icon n="x" /></button>{head || <h2>{title}</h2>}</div><div className="bd">{children}</div></dialog>;
}
export function MatchPop({ children }) { const r = useRouter(), p = usePathname(); return p.startsWith('/match/') ? <Pop title="Match details" wide onClose={() => r.back()}>{children}</Pop> : null; }

const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function Search({ leagues }) {
  const [open, setOpen] = useState(false), [q, setQ] = useState(''), [all, setAll] = useState(null), [bad, setBad] = useState(false), shut = () => setOpen(false);
  const show = () => { setQ(''); setOpen(true); if (!all) { setBad(false); fetch('/api/clubs').then((r) => (r.ok ? r.json() : Promise.reject())).then(setAll).catch(() => setBad(true)); } };
  const w = plain(q.trim()), lg = leagues.filter((l) => plain(l.name + ' ' + l.place).includes(w)), cl = w ? (all || []).filter((c) => plain(c.name).includes(w)).slice(0, 40) : [];
  return <><button className="ib g" style={{ borderRadius: 99 }} onClick={show} aria-label="Search clubs and leagues"><Icon n="search" /></button>
    {open && <Pop title="Search" className="find" onClose={shut} head={<input className="sbox" id="q" type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Club or league" aria-label="Club or league" autoComplete="off" />}>
      <div className="res">{cl.map((c) => <Link key={c.id} href={clubUrl(c)} onClick={shut} prefetch={false}><Badge name={c.name} s={26} />{c.name}<small>{c.lg}</small></Link>)}{lg.map((l) => <Link key={l.slug} href={`/league/${l.slug}`} onClick={shut} prefetch={false}><Flag of={l.place} />{l.name}<small>League</small></Link>)}
        {w && !cl.length && !lg.length && <p className="m" style={{ padding: '16px 20px' }}>{bad ? 'Club search is not loading. Close this and try again.' : all ? `No club or league called “${q.trim()}”. Check the spelling or try a shorter name.` : 'Looking…'}</p>}</div></Pop>}</>;
}

/* ---- match lists ---- */
const Side = ({ c, k, cls }) => <span className={`tm ${k} ${cls}`}><Badge name={c.name} s={24} /><span>{c.name}</span></span>;
function Line({ m, date }) {
  const { pending } = useLinkStatus(), on = hasScore(m), cls = (x, y) => (isDone(m) && x < y ? 'l' : '');
  return <span className={`mr in ${pending ? 'wait' : ''}`}><span className={`st ${isLive(m) ? 'on' : m.st === 'NS' ? 'k' : ''}`}>{date && <>{dm(dayOf(m.ko))}<br /></>}{label(m, time(m.ko))}</span>
    <span className="tms"><Side c={m.h} k="h" cls={cls(m.hs, m.as)} /><Side c={m.a} k="a" cls={cls(m.as, m.hs)} /></span><span className={`sc n ${isLive(m) ? 'on' : ''}`}>{on ? <><span>{m.hs}</span><i /><span>{m.as}</span></> : <i />}</span></span>;
}
export const Row = ({ m, date }) => <div className="rw"><Link href={matchUrl(m)} prefetch={false} scroll={false}><Line m={m} date={date} /></Link><Fav m={m} /></div>;
function Group({ ms }) { const [open, setOpen] = useState(true), l = byId[ms[0].lg.id], place = l?.place || ms[0].lg.place, name = l?.name || ms[0].lg.name, T = <><Flag of={place} s={22} /><span>{name}</span><small>{place}</small></>;
  return <section><h2 className="gh">{l ? <Link href={`/league/${l.slug}`} prefetch={false}>{T}</Link> : <span className="ght">{T}</span>}<button className="ib" aria-expanded={open} aria-label={`${open ? 'Hide' : 'Show'} ${name} matches`} onClick={() => setOpen(!open)}><Icon n="down" s={18} /></button></h2>{open && <div className="grp in">{ms.map((m) => <Row key={m.id} m={m} />)}</div>}</section>; }
export const Groups = ({ list }) => { const mine = Lgs.use(), g = new Map(), first = (id) => (mine.some((x) => x.id === id) ? 0 : 1); list.forEach((m) => g.set(m.lg.id, [...(g.get(m.lg.id) || []), m])); return [...g].sort((a, b) => first(a[0]) - first(b[0])).map(([id, ms]) => <Group key={id} ms={ms} />); };

/* The side card steps through live games, or the next ones when nothing is on. */
function Now({ list, skip }) {
  const [i, setI] = useState(0), rest = list.filter((m) => m.id !== skip), live = rest.filter(isLive), pool = live.length ? live : rest.filter((m) => m.st === 'NS').sort((a, b) => a.ko.localeCompare(b.ko)); if (!pool.length) return null;
  const at = ((i % pool.length) + pool.length) % pool.length, m = pool[at];
  return <section className="g wg"><div className="wh stk"><h2>{live.length ? 'Also on now' : 'Next up'}<small>{byId[m.lg.id]?.name || m.lg.name}</small></h2>{pool.length > 1 && <span className="arw"><button className="ib" aria-label="Previous match" onClick={() => setI(at - 1)}><Icon n="back" s={20} /></button><button className="ib" aria-label="Next match" onClick={() => setI(at + 1)}><Icon n="next" s={20} /></button></span>}</div>
    <Duel m={m} s={58} /><div style={{ display: 'flex', gap: 8, padding: '0 6px 6px' }}><Link className="btn lit" style={{ flex: 1 }} href={matchUrl(m)} prefetch={false} scroll={false}>Match details</Link><Fav m={m} className="btn lit" /></div></section>;
}
const TABS = [['All', () => true], ['Live', isLive], ['Upcoming', (m) => !isLive(m) && !isDone(m)], ['Finished', isDone]];
const LANDS = ['England', 'Spain', 'Italy', 'Germany', 'France'];
export function Day({ main, others, places, date, today, top, side }) {
  const r = useRouter(), [f, setF] = useState({ lg: 0, land: '' }), [tab, setTab] = useState(0), [more, setMore] = useState(null), [busy, setBusy] = useState(''), mine = Games.use();
  const load = () => { if (more || busy === 'Loading…') return; setBusy('Loading…'); fetch('/api/more/' + date).then((x) => (x.ok ? x.json() : Promise.reject())).then((x) => { setMore(x); setBusy(''); }).catch(() => setBusy('Not loading. Tap to try again')); };
  const ids = [...new Set(main.map((m) => m.lg.id))], lg = ids.includes(f.lg) ? f.lg : 0, pool = [...main, ...(more || [])], place = (m) => byId[m.lg.id]?.place || m.lg.place;
  const show = (f.land ? pool.filter((m) => place(m) === f.land) : lg ? main.filter((m) => m.lg.id === lg) : pool).filter(TABS[tab][1]), pins = !f.land && !lg && !tab ? pool.filter((m) => mine.some((x) => x.id === m.id)) : [];
  const all = !lg && !f.land;
  const setLand = (l) => { setF({ lg: 0, land: f.land === l ? '' : l }); if (others) load(); }, live = (id) => main.filter((m) => m.lg.id === id && isLive(m)).length, lands = [...LANDS, ...Object.keys(places).filter((p) => !LANDS.includes(p) && !['World', 'Europe', 'Africa'].includes(p)).sort((a, b) => places[b] - places[a])].filter((p) => places[p]).slice(0, 8);
  const rest = !lg && !f.land && others > 0 && !more, day = (n) => { const d = shift(date, n); return d === today ? '/' : '/scores/' + d; };
  return <div className="grid"><aside className="L g"><div className="hd"><h2 style={{ fontSize: 18 }}>Leagues</h2></div><button aria-pressed={!lg && !f.land} onClick={() => setF({ lg: 0, land: '' })}><Flag of="World" /><span>All leagues</span><small>{main.length + others}</small></button>{ids.map((i) => <button key={i} aria-pressed={lg === i} onClick={() => setF({ lg: i, land: '' })}><Flag of={byId[i].place} /><span>{byId[i].name}</span>{live(i) ? <small className="lv">{live(i)} live</small> : <small>{main.filter((m) => m.lg.id === i).length}</small>}</button>)}
      {lands.length > 0 && <><div className="hd ct"><h2 style={{ fontSize: 18 }}>Countries</h2></div>{lands.map((p) => <button key={p} aria-pressed={f.land === p} onClick={() => setLand(p)}><Flag of={p} /><span>{p}</span><small>{places[p]}</small></button>)}</>}</aside>
    <div><div className="chips scr" role="group" aria-label="Leagues"><button className="g" aria-pressed={!lg && !f.land} onClick={() => setF({ lg: 0, land: '' })}>All</button>{ids.map((i) => <button key={i} className="g" aria-pressed={lg === i} onClick={() => setF({ lg: i, land: '' })}>{byId[i].name}</button>)}</div>
      {all && top && <><div className="ws scr"><Feature m={top} />{hasMoves(top) && <GoalMap m={top} link />}{side?.players[0] && <PlayerCard p={side.players[0]} lg={side.name} href={`/league/${side.slug}/players`} />}{side?.rows && <TableCard rows={side.rows} lg={side.name} max={3} href={`/league/${side.slug}/table`} />}</div></>}
      {lg > 0 && <Link className="g lgo" href={`/league/${byId[lg].slug}`} prefetch={false}><Flag of={byId[lg].place} s={30} /><span>{byId[lg].name}<small>Table, top players and all matches</small></span><Icon n="next" s={18} /></Link>}
      <div className="when"><h1>Football matches</h1><div><Link className="g" href={day(-1)} aria-label="Day before" prefetch={false}><Icon n="back" s={18} /></Link><label className="g"><Icon n="date" s={18} />{date === today ? 'Today' : `${weekday(date, today)} ${dm(date)}`}<span className="vh">Pick a date</span><input type="date" value={date} onChange={(e) => e.target.value && r.push(e.target.value === today ? '/' : '/scores/' + e.target.value)} /></label><Link className="g" href={day(1)} aria-label="Day after" prefetch={false}><Icon n="next" s={18} /></Link></div></div>
      {pins.length > 0 && <section className="g pinned"><div className="hd"><h2 style={{ fontSize: 16 }}>Your matches</h2></div><div className="grp in">{pins.map((m) => <Row key={m.id} m={m} />)}</div></section>}
      <div className="g" style={{ paddingBottom: 4 }}><div className="tabs in" role="group" aria-label="Show">{TABS.map(([n], i) => <button key={n} aria-pressed={tab === i} onClick={() => setTab(i)}>{n}</button>)}</div>
        <Groups list={show} />{!show.length && <div style={{ padding: '14px 18px 20px' }}><h2 style={{ fontSize: 18, marginBottom: 4 }}>{busy === 'Loading…' ? 'Loading…' : tab === 1 ? 'No games on right now' : 'No games here'}</h2><p className="m">{tab ? 'Try another tab or pick another day.' : 'Pick another day or league.'}</p></div>}
        {rest && <button className="btn lit more" onClick={load}>{busy || `Show ${others} more matches`}</button>}</div></div>
    <aside className="R">{top && hasMoves(top) && <GoalMap m={top} link />}<Now list={main} skip={top?.id} />{side && <SideTabs rows={side.rows} scorers={side.players} lg={side.name} slug={side.slug} />}</aside></div>;
}

/* ---- match details ---- */
function Eleven({ team, x, ev }) {
  const scored = (p) => ev.some((e) => e.kind === 'g' && e.side === x.side && e.note !== 'Own goal' && same(e.who, p.name));
  if (!x.players.every((p) => p.grid)) return <div className="xl">{x.players.map((p) => <div key={p.name}>{p.n && <span className="n">{p.n}</span>}{p.name}</div>)}</div>;
  const rows = {}; x.players.forEach((p) => { const [r, c] = p.grid.split(':').map(Number); (rows[r] ||= []).push({ ...p, c }); });
  return <div className="xi">{Object.keys(rows).sort((p, q) => q - p).map((r) => <div key={r}>{rows[r].sort((p, q) => p.c - q.c).map((p) => <div key={p.name} className={`pl ${scored(p) ? 'hit' : ''}`}><Shirt club={team.name} n={p.n} />{scored(p) && <em><Icon n="ball" s={18} /><span className="vh">scored</span></em>}<span>{last(p.name)}</span></div>)}</div>)}</div>;
}
/* Used by the pop-up and by the full match page. One tab at a time, on every screen. */
export function MatchView({ m: raw, table, past }) {
  const m = { ...raw, stats: raw.stats.filter((v) => v.h || v.a) }, tabs = [m.ev.length > 0 && 'Summary', m.xi.length > 0 && 'Line-ups', m.stats.length > 0 && 'Stats', past?.length > 0 && 'Form', table && 'Table'].filter(Boolean), [t, setT] = useState(tabs[0]), [s, setS] = useState(0), x = m.xi[Math.min(s, m.xi.length - 1)], team = (k) => (k === 'h' ? m.h : m.a);
  let h = 0, a = 0; const ev = m.ev.map((e) => { if (e.kind === 'g') e.side === 'h' ? h++ : a++; return { ...e, now: e.kind === 'g' ? `${h}–${a}` : '' }; }).reverse();
  return <div className="mv"><p className="sub">{byId[m.lg.id] ? <Link href={`/league/${byId[m.lg.id].slug}`} prefetch={false}>{byId[m.lg.id].name}</Link> : m.lg.name}, {dm(dayOf(m.ko))}{m.venue && <><br />{m.venue}</>}</p><Duel m={m} links />
    {tabs.length > 1 && <div className="ut scr" role="group" aria-label="Show">{tabs.map((n) => <button key={n} aria-pressed={t === n} onClick={() => setT(n)}>{n}</button>)}</div>}
    {t === 'Summary' && <div className="two"><GoalMap m={m} /><section>{ev.map((e, i) => <div key={i} className="ev in"><span className="n">{e.min}&apos;</span>{e.kind === 'g' ? <Badge name={team(e.side).name} s={23} /> : <span className="ico">{e.kind === 'x' ? <Icon n="ball" s={19} /> : <span className={`cd ${e.kind === 'r' ? 'r' : ''}`} />}</span>}<span>{e.who}<small>{e.note}{e.kind !== 'g' && `, ${team(e.side).name}`}</small></span><span className="n">{e.now}</span></div>)}</section></div>}
    {t === 'Stats' && <div className="sts in">{m.stats.map((v) => <div key={v.name} className="sr"><span className="n">{v.h}{v.unit}</span><div>{v.name}<span><i style={{ flex: v.h || .02, background: 'var(--tom)' }} /><i style={{ flex: v.a || .02, background: '#d5c8f2' }} /></span></div><span className="n">{v.a}{v.unit}</span></div>)}</div>}
    {t === 'Line-ups' && <><div className="seg in" role="group" aria-label="Team">{m.xi.map((v, i) => <button key={v.side} aria-pressed={v === x} onClick={() => setS(i)}><Badge name={team(v.side).name} s={21} /><span>{team(v.side).name}</span>{v.shape && <small>{v.shape}</small>}</button>)}</div><div className={`xis s${s}`}>{m.xi.map((v) => <Eleven key={v.side} team={team(v.side)} x={v} ev={m.ev} />)}</div></>}
    {t === 'Form' && <div className="two">{past.map(({ c, ms }) => <Form key={c.id} club={c} games={ms} title={c.name} />)}</div>}
    {t === 'Table' && <div className="in" style={{ overflow: 'hidden' }}>{table}</div>}<FollowMatch m={m} /></div>;
}
/* Tabs for a club page. Every panel is in the page, so search engines can read all of them. */
export function Tabs({ names, children }) { const [t, setT] = useState(0); return <><div className="ut scr" role="group" aria-label="Show">{names.map((n, i) => <button key={n} aria-pressed={t === i} onClick={() => setT(i)}>{n}</button>)}</div>{children.map((c, i) => <div key={names[i]} hidden={t !== i}>{c}</div>)}</>; }
export function Following({ ideas }) {
  const mine = Clubs.use(), key = mine.map((c) => c.id).join(), [g, setG] = useState(null), [bad, setBad] = useState(false);
  useEffect(() => { if (!key) return; let on = true; fetch('/api/follow?ids=' + key).then((r) => (r.ok ? r.json() : Promise.reject())).then((x) => { if (on) { setG(x); setBad(false); } }).catch(() => on && setBad(true)); return () => { on = false; }; }, [key]);
  const left = ideas.filter((c) => !mine.some((x) => x.id === c.id)), has = mine.length > 0;
  return <>{has && <div className="pick" style={{ margin: '0 0 14px' }}>{mine.map((c) => <Link key={c.id} className="btn g" href={clubUrl(c)}><Badge name={c.name} s={24} />{c.name}</Link>)}</div>}
    {has && !g && <p className="g note">{bad ? 'Your clubs’ games are not loading. Refresh the page to try again.' : 'Loading your clubs’ games…'}</p>}
    {has && g?.next.length > 0 && <section className="g" style={{ paddingBottom: 8 }}><h2 className="hd">Coming up</h2><div className="grp in">{g.next.map((m) => <Row key={m.id} m={m} date />)}</div></section>}
    {has && g?.last.length > 0 && <section className="g" style={{ paddingBottom: 8 }}><h2 className="hd">Results</h2><div className="grp in">{g.last.map((m) => <Row key={m.id} m={m} date />)}</div></section>}
    <section className="g box"><h2>{has ? 'Add another club' : 'Pick your clubs'}</h2><p className="m">Their games show up here. Saved on this device. Use search to find any other club.</p><div className="pick">{left.map((c) => <button key={c.id} className="btn lit" onClick={() => Clubs.flip({ id: c.id, name: c.name })}><Badge name={c.name} s={24} />{c.name}</button>)}</div></section></>;
}
