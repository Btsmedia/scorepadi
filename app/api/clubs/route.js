import { clubs } from '@/lib/feed';
export const revalidate = 86400;
export async function GET() { try { return Response.json(await clubs()); } catch (e) { console.error(e.message); return Response.json({ error: 'Clubs are not loading' }, { status: 503, headers: { 'Cache-Control': 'no-store' } }); } }
