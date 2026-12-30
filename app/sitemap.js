import { LEAGUES } from '@/lib/leagues';
import { SITE } from '@/lib/site';
import { dayOf, shift } from '@/lib/time';
export const revalidate = 3600;
export default function sitemap() { const t = dayOf(); return ['/', '/live', ...LEAGUES.filter((l) => !l.cup).map((l) => `/tables/${l.slug}`), ...[-2, -1, 1, 2, 3].map((n) => `/scores/${shift(t, n)}`)].map((p) => ({ url: SITE + p })); }
