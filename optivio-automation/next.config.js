/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  redirects: async () => [
    {
      source: '/powerrush',
      destination: 'https://play.google.com/store/apps/details?id=com.brickrush',
      permanent: false,
    },
    {
      source: '/captaincrate',
      destination: 'https://play.google.com/store/apps/details?id=com.optivioautomation.captaincrate',
      permanent: false,
    },
    {
      source: '/captain-crate',
      destination: 'https://play.google.com/store/apps/details?id=com.optivioautomation.captaincrate',
      permanent: false,
    },
    // DareClock install links: Play hands `referrer` to the app, so the admin dashboard shows the source.
    {
      source: '/dareclock',
      has: [{ type: 'query', key: 's', value: 'yt' }],
      destination: 'https://play.google.com/store/apps/details?id=com.dareclock&referrer=utm_source%3Dyoutube%26utm_medium%3Dchannel',
      permanent: false,
    },
    // Instagram's bio and YouTube's channel share /dareclock, so the source comes from the visitor:
    // Instagram's in-app browser names itself in the User-Agent, YouTube links pass through youtube.com.
    {
      source: '/dareclock',
      has: [{ type: 'header', key: 'user-agent', value: '.*Instagram.*' }],
      destination: 'https://play.google.com/store/apps/details?id=com.dareclock&referrer=utm_source%3Dinstagram%26utm_medium%3Dbio',
      permanent: false,
    },
    {
      source: '/dareclock',
      has: [{ type: 'header', key: 'referer', value: '.*youtube\\.com.*' }],
      destination: 'https://play.google.com/store/apps/details?id=com.dareclock&referrer=utm_source%3Dyoutube%26utm_medium%3Dchannel',
      permanent: false,
    },
    {
      source: '/dareclock',
      destination: 'https://play.google.com/store/apps/details?id=com.dareclock&referrer=utm_source%3Dlink%26utm_medium%3Dbio',
      permanent: false,
    },
  ],
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
    {
      source: '/(.*)\\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    },
  ],
}

module.exports = nextConfig
