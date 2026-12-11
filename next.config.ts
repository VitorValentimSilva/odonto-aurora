import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// * The Vercel feedback bar (vercel.live) only appears on preview deployments.
const isVercelPreview = process.env.VERCEL_ENV === "preview";
const vercelLive = isVercelPreview ? " https://vercel.live" : "";
// * The toolbar also loads styles, fonts and images from vercel.live and opens a Pusher websocket.
const vercelLiveSocket = isVercelPreview ? " wss://ws-us3.pusher.com" : "";

// * Content Security Policy without a nonce (keeps the page static).
// * Scripts, fonts, and images all come from the site's own domain.
// * The only third-party content is the Google Maps iframe (frame-src).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${vercelLive}`,
  `style-src 'self' 'unsafe-inline'${vercelLive}`,
  `img-src 'self' blob: data:${vercelLive}`,
  `font-src 'self'${vercelLive}`,
  `connect-src 'self'${vercelLive}${vercelLiveSocket}`,
  `frame-src 'self' https://maps.google.com https://www.google.com${vercelLive}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: csp,
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  // * Disabled: with this setting, the first visit to a non-existent URL (e.g., /tratamentos/xyz)
  // * would return a 200 status code along with a "not found" page (a "soft 404"), because the
  // * shell was sent before the `notFound()` function was triggered.
  partialPrefetching: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
