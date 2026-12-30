import Link from 'next/link';
export const metadata = { title: 'Page not found' };
export default function NotFound() { return <div className="C"><section className="g box"><h1 style={{ fontSize: 24, marginBottom: 6 }}>We can&apos;t find that page</h1><p className="m">The match or club may have moved.</p><div className="pick"><Link className="btn t" href="/">Go to today&apos;s scores</Link></div></section></div>; }
