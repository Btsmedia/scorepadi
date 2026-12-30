import { LeagueFinder } from '@/components/league';
import { LEAGUES } from '@/lib/leagues';
export const metadata = { title: 'Football leagues', description: 'Pick a league for its matches, table and top players.', alternates: { canonical: '/leagues' } };
export default function Page() { return <div className="C"><h1 className="ttl">Leagues</h1><LeagueFinder leagues={LEAGUES.map(({ id, slug, name, place }) => ({ id, slug, name, place }))} /></div>; }
