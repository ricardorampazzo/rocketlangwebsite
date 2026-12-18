import type { NextConfig } from "next";

// Google Analytics / Tag Manager.
const analyticsHosts = [
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
];

// Google Ads conversion measurement (gtag.js with an AW- ID), including the cookieless
// pings sent under Consent Mode while consent is denied.
const adsScriptHosts = [
  "https://www.googleadservices.com",
  "https://googleads.g.doubleclick.net",
  "https://www.google.com",
];

// After consent, Google redirects the conversion ping to its domain for the visitor's country.
// CSP has no wildcard for that, so each country in the campaign needs its own entry here:
// google.com covers the US, google.ca Canada, and google.com.br is for testing from Brazil.
const adsCountryHosts = ["https://www.google.ca", "https://www.google.com.br"];

const adsConnectHosts = [
  ...adsScriptHosts,
  ...adsCountryHosts,
  "https://google.com",
  "https://td.doubleclick.net",
  "https://ad.doubleclick.net",
  "https://stats.g.doubleclick.net",
  "https://pagead2.googlesyndication.com",
  "https://*.google-analytics.com",
];

const adsFrameHosts = ["https://td.doubleclick.net", "https://www.googletagmanager.com"];

// `next dev` evaluates code with eval() for fast refresh. Production never gets this.
const devScriptSources = process.env.NODE_ENV === "production" ? [] : ["'unsafe-eval'"];

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${[...devScriptSources, ...analyticsHosts, ...adsScriptHosts].join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  // "https:" already covers the Google Ads conversion pixels (googleadservices.com,
  // googleads.g.doubleclick.net, www.google.com, pagead2.googlesyndication.com).
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  // Course tour videos are served from /public/videos.
  "media-src 'self'",
  `connect-src 'self' ${[...analyticsHosts, ...adsConnectHosts].join(" ")}`,
  `frame-src ${adsFrameHosts.join(" ")}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
].join("; ");

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

export default nextConfig;
