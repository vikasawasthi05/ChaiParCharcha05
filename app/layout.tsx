import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-devanagari";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seo.homeTitle,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.seo.homeDescription,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.seo.keywords],
  authors: [{ name: siteConfig.organisation.name, url: siteConfig.organisation.url }],
  creator: siteConfig.organisation.name,
  publisher: siteConfig.organisation.name,
  category: "community",
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_IN",
    title: siteConfig.seo.homeTitle,
    description: siteConfig.seo.homeDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.homeTitle,
    description: siteConfig.seo.homeDescription,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  ...(siteConfig.seo.googleVerification
    ? { verification: { google: siteConfig.seo.googleVerification } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#fbf5e8",
  width: "device-width",
  initialScale: 1,
};

const linkedin = siteConfig.social.linkedin;
const instagram = siteConfig.social.instagram;

const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  alternateName: siteConfig.seo.alternateNames,
  slogan: siteConfig.tagline,
  description: siteConfig.description,
  url: siteConfig.url,
  logo: new URL("/images/brand/chai-par-charcha-logo.png", siteConfig.url).toString(),
  sameAs: [linkedin, instagram].filter(Boolean),
  parentOrganization: {
    "@type": "Organization",
    name: siteConfig.organisation.name,
    url: siteConfig.organisation.url,
  },
};

// Tells search engines the site's name and its alternate spellings.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  alternateName: siteConfig.seo.alternateNames,
  url: siteConfig.url,
  inLanguage: "en-IN",
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

const jsonLd = [organisationJsonLd, websiteJsonLd];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          // escape "<" so the JSON can never close the script tag
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
