import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdSenseLoader from './components/AdSenseLoader';
import CookieConsentBanner from './components/CookieConsentBanner';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Match Villains Online - Free Browser Game",
    template: "%s | Match Villains",
  },
  description:
    "Play Match Villains online for free. Enjoy pattern-focused match-3 decisions and quick puzzle rounds directly in your browser.",
  keywords: [
    "Match Villains",
    "Match Villains online",
    "Match Villains free",
    "free online game",
    "browser game",
    "casual game",
  ],
  authors: [{ name: "Match Villains Team" }],
  creator: "Match Villains",
  publisher: "Match Villains",
  metadataBase: new URL("https://matchvillains.org"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Match Villains",
    title: "Match Villains Online - Free Browser Game",
    description:
    "Play Match Villains in your browser with no app install or account gate.",
    url: "https://matchvillains.org",
  },
  twitter: {
    card: "summary_large_image",
    title: "Match Villains Online - Free Browser Game",
    description:
    "Play Match Villains online with simple controls and quick puzzle sessions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function getPublisherId() {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;
  if (!raw) return '';
  return raw.startsWith('ca-pub-') ? raw : `ca-pub-${raw}`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publisherId = getPublisherId();

  return (
    <html lang="en">
        <head>
        <AdSenseLoader publisherId={publisherId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Match Villains",
              url: "https://matchvillains.org",
              description:
    "Play Match Villains online with simple controls and quick puzzle sessions.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://matchvillains.org/blog?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Match Villains",
              url: "https://matchvillains.org",
              logo: {
                "@type": "ImageObject",
                url: "https://matchvillains.org/og-image.png",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url: "https://matchvillains.org/contact",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
