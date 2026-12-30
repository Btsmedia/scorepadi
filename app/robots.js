import { preview } from '@/lib/feed';
import { SITE } from '@/lib/site';
export default function robots() { return preview ? { rules: { userAgent: '*', disallow: '/' } } : { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: SITE + '/sitemap.xml' }; }
