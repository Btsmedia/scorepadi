import { unstable_cache } from 'next/cache';
import { call, preview } from '@/lib/feed';
import { season } from '@/lib/time';
/* Open /api/check after adding the key. It says in plain words whether the feed works. It never shows the key. */
const test = unstable_cache(async () => {
  const say = async (name, path, read) => { try { return `${name}: ${read(await call(path))}`; } catch (e) { return `${name}: not working. ${e.message}`; } };
  return [await say('Premier League table', `/standings?league=39&season=${season()}`, (r) => `working, ${r[0]?.league.standings[0].length ?? 0} clubs`),
    await say('Nigeria', '/leagues?id=399', (r) => `league 399 is ${r[0]?.league.name}, ${r[0]?.country.name}`), await say('Nigeria table', `/standings?league=399&season=${season()}`, (r) => `${r[0]?.league.standings[0].length ?? 0} clubs`), await say('Live now', '/fixtures?live=all', (r) => `${r.length} matches`)];
}, ['check-v1'], { revalidate: 300 });
export const dynamic = 'force-dynamic';
export async function GET() { return Response.json(preview ? { feed: 'Not connected. Add API_FOOTBALL_KEY in Vercel, then redeploy.' } : { feed: await test() }, { headers: { 'Cache-Control': 'no-store' } }); }
