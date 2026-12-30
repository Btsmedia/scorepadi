export default {
  poweredByHeader: false,
  async redirects() { return [{ source: '/tables', destination: '/leagues', permanent: true }, { source: '/tables/:l', destination: '/league/:l/table', permanent: true }]; },
  async headers() {
    return [{ source: '/(.*)', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }] }];
  },
};
