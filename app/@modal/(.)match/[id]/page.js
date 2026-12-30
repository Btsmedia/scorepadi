import { MatchPop } from '@/components/client';
import { MatchDetails, getMatch } from '@/components/matchdata';
/* Tapping a match opens it as a pop-up. The same address opened directly shows the full page. */
export const revalidate = 30;
export default async function Page({ params }) {
  const m = await getMatch(params).catch((e) => { console.error(e.message); return null; });
  return <MatchPop>{m ? <MatchDetails m={m} /> : <p className="m" style={{ padding: '8px 20px 28px' }}>This match is not loading. Close this and try again in a minute.</p>}</MatchPop>;
}
