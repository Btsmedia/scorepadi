'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LeagueStar, Row } from './client';
import { Flag, Icon, Key, Table } from './ui';
import { PlayerList } from './widgets';
import { isDone } from '@/lib/match';
import { dayOf, dm, weekday } from '@/lib/time';

export function LeagueTabs({ slug, cup }) {
  const p = usePathname(), at = `/league/${slug}`;
  return <nav className="ut scr" aria-label="League pages">{[['', 'Overview'], ['/matches', 'Matches'], ...(cup ? [] : [['/table', 'Table']]), ['/players', 'Top players']].map(([h, n]) => <Link key={h} href={at + h} scroll={false} aria-current={p === at + h ? 'page' : undefined}>{n}</Link>)}</nav>;
}
const Chips = ({ list, at, set, label }) => <div className="sg" role="group" aria-label={label}>{list.map((n) => <button key={n} aria-pressed={at === n} onClick={() => set(n)}>{n}</button>)}</div>;

/* The whole season arrives in a compact form and is opened up here. */
export function LeagueMatches({ clubs, games, lg, rounds }) {
  const all = games.map(([id, ko, st, h, a, hs, as, min, r]) => ({ id, ko, st, min, ex: null, lg, h: clubs[h], a: clubs[a], hs, as, round: rounds[r] || '' })), days = [...new Set(all.map((m) => dayOf(m.ko)))].sort();
  const next = all.find((m) => !isDone(m)) || all[all.length - 1], cur = days.indexOf(dayOf(next.ko)), rs = rounds.filter(Boolean), ways = ['By date', ...(rs.length ? ['By round'] : []), 'By team'];
  const [way, setWay] = useState('By date'), [span, setSpan] = useState([Math.max(0, cur - 1), cur + 4]), [r, setR] = useState(Math.max(0, rs.indexOf(next.round))), [team, setTeam] = useState(clubs[0].id), sorted = [...clubs].sort((a, b) => a.name.localeCompare(b.name));
  const Block = ({ t, ms, date }) => <section><h2 className="rd"><span>{t}</span></h2><div className="grp in">{ms.map((m) => <Row key={m.id} m={m} date={date} />)}</div></section>;
  return <div className="g pad"><Chips list={ways} at={way} set={setWay} label="Arrange matches" />
    {way === 'By date' && <>{span[0] > 0 && <button className="btn lit wb" onClick={() => setSpan([Math.max(0, span[0] - 5), span[1]])}>Earlier matches</button>}{days.slice(...span).map((d) => <Block key={d} t={`${weekday(d)} ${dm(d)}`} ms={all.filter((m) => dayOf(m.ko) === d)} />)}{span[1] < days.length && <button className="btn lit wb" onClick={() => setSpan([span[0], span[1] + 5])}>Later matches</button>}</>}
    {way === 'By round' && <><div className="stp"><button className="ib lit" disabled={!r} onClick={() => setR(r - 1)} aria-label="Previous round"><Icon n="back" s={20} /></button><b>{rs[r]}</b><button className="ib lit" disabled={r === rs.length - 1} onClick={() => setR(r + 1)} aria-label="Next round"><Icon n="next" s={20} /></button></div><div className="grp in">{all.filter((m) => m.round === rs[r]).map((m) => <Row key={m.id} m={m} date />)}</div></>}
    {way === 'By team' && <><label className="sel in"><span className="vh">Club</span><select value={team} onChange={(e) => setTeam(+e.target.value)}>{sorted.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select><Icon n="down" s={18} /></label><div className="grp in">{all.filter((m) => m.h.id === team || m.a.id === team).map((m) => <Row key={m.id} m={m} date />)}</div></>}</div>;
}

export function LeagueTable({ groups }) {
  const [at, setAt] = useState('All'), split = groups[0].rows[0]?.home, k = at.toLowerCase();
  const view = (rows) => (at === 'All' ? rows : rows.map((r) => ({ club: r.club, ...r[k] })).sort((a, b) => b.pts - a.pts || b.gd - a.gd || a.club.name.localeCompare(b.club.name)).map((r, i) => ({ ...r, pos: i + 1 })));
  return <>{split && <div className="g pad" style={{ paddingBottom: 12 }}><Chips list={['All', 'Home', 'Away']} at={at} set={setAt} label="Games counted" /></div>}{groups.map((g, i) => <section key={i} className="g" style={{ overflow: 'hidden' }}>{groups.length > 1 && <h2 className="hd">{g.name}</h2>}<Table rows={view(g.rows)} />{at === 'All' && <Key rows={g.rows} />}</section>)}</>;
}

export function LeaguePlayers({ goals, assists }) {
  const names = [goals.length && 'Goals', assists.length && 'Assists'].filter(Boolean), [t, setT] = useState(names[0]);
  return <div className="g pad"><Chips list={names} at={t} set={setT} label="Show" /><div className="in" style={{ padding: '2px 0' }}><PlayerList key={t} list={t === 'Goals' ? goals : assists} unit={t.toLowerCase()} /></div></div>;
}

const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function LeagueFinder({ leagues }) {
  const [q, setQ] = useState(''), [land, setLand] = useState(''), w = plain(q.trim()), lands = [...new Set(leagues.map((l) => l.place))], show = leagues.filter((l) => (!land || l.place === land) && plain(l.name + ' ' + l.place).includes(w));
  return <><input className="sbox g wide" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search leagues" aria-label="Search leagues" autoComplete="off" /><label className="sel g"><span className="vh">Country</span>{land && <Flag of={land} s={22} />}<select value={land} onChange={(e) => setLand(e.target.value)}><option value="">All countries</option>{lands.map((l) => <option key={l}>{l}</option>)}</select><Icon n="down" s={18} /></label>
    <ul className="lgl">{show.map((l) => <li key={l.slug} className="g"><Link href={`/league/${l.slug}`} prefetch={false}><Flag of={l.place} s={28} /><span>{l.name}<small>{l.place}</small></span></Link><LeagueStar lg={l} /></li>)}</ul>{!show.length && <p className="g note">No league called “{q.trim()}”{land && ` in ${land}`}. Try a shorter name.</p>}</>;
}
