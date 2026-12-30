import { Following } from '@/components/client';
import { clubs } from '@/lib/feed';
export const revalidate = 86400;
export const metadata = { title: 'Your clubs', robots: { index: false } };
const IDEAS = ['Arsenal', 'Chelsea', 'Manchester United', 'Man United', 'Liverpool', 'Real Madrid', 'Barcelona', 'Enyimba', 'Enugu Rangers', 'Kano Pillars', 'Rivers United'];
export default async function Page() { const all = await clubs().catch(() => []); return <div className="C"><h1 className="ttl">Following</h1><Following ideas={IDEAS.map((n) => all.find((c) => c.name === n)).filter(Boolean)} /></div>; }
