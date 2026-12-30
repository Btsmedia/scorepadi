import { notFound } from 'next/navigation';
import { DayPage } from '@/components/daypage';
import { dayOf, full, isDay } from '@/lib/time';
export const revalidate = 60;
export const generateStaticParams = () => [];
/* A year either way, so nobody can make the server ask the feed for endless dates. */
const ok = (d) => isDay(d) && Math.abs(new Date(d) - new Date(dayOf())) < 366 * 864e5;
export async function generateMetadata({ params }) { const { date } = await params; return ok(date) ? { title: `Football scores, ${full(date)}`, alternates: { canonical: `/scores/${date}` } } : {}; }
export default async function Page({ params }) { const { date } = await params; if (!ok(date)) notFound(); return <DayPage date={date} />; }
