import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CampaignCapture } from "@/components/CampaignCapture";
import { CookieConsent } from "@/components/CookieConsent";
import { siteConfig } from "@/config/site";
import { affiliateConfig, trackingConfigured } from "@/config/affiliate";
import { absoluteUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.defaultDescription,
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    images: [{ url: absoluteUrl(siteConfig.shareImage), width: siteConfig.shareImageWidth, height: siteConfig.shareImageHeight }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: [absoluteUrl(siteConfig.shareImage)],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <CampaignCapture />
        {trackingConfigured() ? (
          <CookieConsent
            gaId={affiliateConfig.gaId}
            gtmId={affiliateConfig.gtmId}
            adsId={affiliateConfig.googleAdsId}
          />
        ) : null}
      </body>
    </html>
  );
}
