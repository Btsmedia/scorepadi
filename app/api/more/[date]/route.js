import { day } from '@/lib/feed';
import { RANK } from '@/lib/leagues';
import { dayOf, isDay } from '@/lib/time';
/* Matches outside the main leagues, loaded only when a visitor asks. */
export async function GET(_, { params }) {
  const { date } = await params; if (!isDay(date) || Math.abs(new Date(date) - new Date(dayOf())) > 366 * 864e5) return Response.json({ error: 'Bad date' }, { status: 400 });
  try { return Response.json((await day(date)).filter((m) => !(m.lg.id in RANK)), { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' } }); } catch (e) { console.error(e.message); return Response.json({ error: 'Not loading' }, { status: 503 }); }
}
