import { SNAP } from './snapshot';
/* Badge colours. Known clubs use their own; any other club gets a steady colour and letters made from its name. */
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\b(fc|cf|afc|ac|as|ssc|sc|cd|ud|rc|club|de|united|city)\b/g, (w) => (w === 'united' || w === 'city' ? w : '')).replace(/[^a-z]/g, '');
const KNOWN = {};
for (const [code, [name, a, b, t]] of Object.entries(SNAP.clubs)) KNOWN[norm(name)] = [code, a, b, t];
/* Names the feed uses that differ from ours. */
const ALSO = { 'Manchester United': 'MUN', 'Manchester City': 'MCI', 'Nottingham Forest': 'NFO', 'Borussia Dortmund': 'BVB', 'Paris Saint Germain': 'PSG', 'Bayern München': 'BAY', Leeds: 'LEE', 'Leeds United': 'LEE', 'Newcastle United': 'NEW', 'Tottenham Hotspur': 'TOT', 'Leicester City': '', 'Coventry City': 'COV', 'Ipswich Town': 'IPS', 'Hull': 'HUL', 'Athletic Club': 'ATH', 'AC Milan': 'MIL', 'Slavia Praha': 'SLA', 'VfB Stuttgart': 'STU', 'PSV Eindhoven': 'PSV', 'Bodo/Glimt': 'BOD', 'Lask Linz': 'LSK', 'Celta Vigo': 'CEL', 'Deportivo La Coruna': 'DEP', 'Rangers International': 'RAN', 'Rangers': '', 'Insurance': 'BEN', 'AEK Athens FC': 'AEK', 'Club Brugge KV': 'CLB' };
for (const [n, c] of Object.entries(ALSO)) if (c) KNOWN[norm(n)] = [c, ...SNAP.clubs[c].slice(1)];
const PAL = [['#1a55b5', '#f7f0e4'], ['#a3182c', '#f7f0e4'], ['#0f7a45', '#f7f0e4'], ['#5a2d91', '#f0c04a'], ['#24211d', '#f7f0e4'], ['#1f6f70', '#f0c04a'], ['#8a4a12', '#f7f0e4'], ['#16306b', '#f0c04a']];
export const look = (name) => {
  const hit = KNOWN[norm(name)]; if (hit) return hit;
  let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const w = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z ]/g, '').split(' ').filter((x) => x.length > 2 || /^[A-Z]{2}$/.test(x) === false && x.length > 1), p = PAL[h % PAL.length];
  return [(w.sort((x, y) => (y.length > 3) - (x.length > 3))[0] || name).slice(0, 3).toUpperCase(), p[0], p[1], '#ffffff'];
};
export const glow = (name) => { const [, a, b] = look(name); return ['#f4f1ea', '#24211d'].includes(a) ? b : a; };
