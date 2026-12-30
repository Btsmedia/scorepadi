import { LeagueStar } from '@/components/client';
import { LeagueTabs } from '@/components/league';
import { Flag } from '@/components/ui';
import { bySlug } from '@/lib/leagues';
import { seasonName } from '@/lib/time';
export default async function Layout({ children, params }) {
  const l = bySlug[(await params).slug]; if (!l) return children;
  return <div className="C"><header className="lgh"><Flag of={l.place} s={46} /><div><p className="lgt">{l.name}</p><p className="m">{l.place}{!l.cup && `, ${seasonName()}`}</p></div><LeagueStar lg={{ id: l.id, name: l.name }} wide /></header><LeagueTabs slug={l.slug} cup={l.cup} />{children}</div>;
}
