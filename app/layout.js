import '@fontsource-variable/geist/index.css';
import './globals.css';
import Link from 'next/link';
import { Nav, Search } from '@/components/client';
import { LEAGUES } from '@/lib/leagues';
import { preview } from '@/lib/feed';
import { SITE } from '@/lib/site';

export const metadata = { metadataBase: new URL(SITE), title: { default: 'Scorepadi: live football scores in Nigerian time', template: '%s | Scorepadi' }, description: 'Live football scores, fixtures, line-ups and tables from every league, in Nigerian time.', openGraph: { siteName: 'Scorepadi', type: 'website', locale: 'en_NG' }, ...(preview && { robots: { index: false } }) };
export const viewport = { themeColor: '#14130f', colorScheme: 'dark' };

export default function Layout({ children, modal }) {
  const tables = LEAGUES.filter((l) => !l.cup).map(({ slug, name, place }) => ({ slug, name, place }));
  return <html lang="en"><body>
    <header className="top"><div className="wrap"><Link className="logo" href="/">scorepadi</Link><nav className="g" aria-label="Main"><Nav /></nav><div className="rt"><Search leagues={tables} /></div></div></header>
    <main className="wrap">{preview && <p className="g note">Preview: these scores stopped on 30 December 2026. Live scores start when the data feed is connected.</p>}{children}</main>
    <footer><div className="wrap"><Link className="logo" href="/">scorepadi</Link><ul>{tables.slice(0, 8).map((l) => <li key={l.slug}><Link href={`/tables/${l.slug}`} prefetch={false}>{l.name}</Link></li>)}</ul><p>All times are Nigerian time (WAT).</p><p>Scorepadi shows scores and tables only. It is not a betting site.</p><p><a href="https://wa.me/2347067902071">Website by Theonlybolu</a></p></div></footer>
    <nav className="bar g fz" aria-label="Main"><Nav s={22} /></nav>{modal}
  </body></html>;
}
