import { clubGames } from '@/lib/feed';
export async function GET(req) {
  const ids = [...new Set((new URL(req.url).searchParams.get('ids') || '').split(',').map(Number).filter((n) => Number.isInteger(n) && n > 0 && n < 1e8))].slice(0, 12);
  const all = await Promise.all(ids.map((i) => clubGames(i).catch(() => null)));
  if (ids.length && all.every((x) => !x)) return Response.json({ error: 'Not loading' }, { status: 503 });
  const pick = (k) => [...new Map(all.filter(Boolean).flatMap((x) => x[k]).map((m) => [m.id, m])).values()];
  return Response.json({ next: pick('next').sort((a, b) => a.ko.localeCompare(b.ko)).slice(0, 12), last: pick('last').sort((a, b) => b.ko.localeCompare(a.ko)).slice(0, 12) }, { headers: { 'Cache-Control': 'public, s-maxage=300' } });
}
