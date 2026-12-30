const TZ = 'Africa/Lagos';
const f = (o, l = 'en-GB') => new Intl.DateTimeFormat(l, { timeZone: TZ, ...o });
const DAY = f({ year: 'numeric', month: '2-digit', day: '2-digit' }, 'en-CA');
export const dayOf = (d = new Date()) => DAY.format(new Date(d));
export const time = (d) => f({ hour: '2-digit', minute: '2-digit' }).format(new Date(d));
export const shift = (day, n) => { const d = new Date(day + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const dm = (day) => f({ day: 'numeric', month: 'short' }).format(new Date(day + 'T12:00:00Z'));
export const full = (day) => f({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(day + 'T12:00:00Z'));
export const weekday = (day, today) => (day === today ? 'Today' : f({ weekday: 'short' }).format(new Date(day + 'T12:00:00Z')));
export const isDay = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
/* European and Nigerian seasons are named after the year they start in. */
export const seasonName = (y = season()) => `${y}/${String(y + 1).slice(2)}`;
export const season = (day = dayOf()) => { const [y, m] = day.split('-').map(Number); return m >= 7 ? y : y - 1; };
