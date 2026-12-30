/* What a status code from the feed means. */
const LIVE = ['1H', 'HT', '2H', 'ET', 'BT', 'P', 'LIVE', 'INT', 'SUSP'], DONE = ['FT', 'AET', 'PEN', 'AWD', 'WO'];
const OFF = { PST: 'Postponed', CANC: 'Cancelled', ABD: 'Abandoned', TBD: 'Time TBC' };
export const isLive = (m) => LIVE.includes(m.st);
export const isDone = (m) => DONE.includes(m.st);
export const hasScore = (m) => m.hs !== null && m.hs !== undefined && (isLive(m) || isDone(m));
export const label = (m, time) => isLive(m)
  ? { HT: 'Half-time', BT: 'Break', P: 'Penalties', INT: 'Paused', SUSP: 'Paused' }[m.st] || (m.min ? `${m.min}${m.ex ? '+' + m.ex : ''}'` : 'Live')
  : { FT: 'Full time', AET: 'After extra time', PEN: 'After pens', AWD: 'Awarded', WO: 'Walkover' }[m.st] || OFF[m.st] || time;
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const matchUrl = (m) => `/match/${m.id}-${slug(m.h.name)}-v-${slug(m.a.name)}`;
export const clubUrl = (c) => `/club/${c.id}-${slug(c.name)}`;
