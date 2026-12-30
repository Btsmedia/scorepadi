import { DayPage } from '@/components/daypage';
import { preview } from '@/lib/feed';
import { lastDay } from '@/lib/snapfeed';
import { dayOf } from '@/lib/time';
export const revalidate = 20;
export const metadata = { alternates: { canonical: '/' } };
export default function Page() { return <DayPage date={preview ? lastDay() : dayOf()} />; }
