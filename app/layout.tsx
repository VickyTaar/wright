import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const GTM_ID = "GTM-KRNMLW6C";
const GA4_ID = "G-273Q8CJ278";
const baseUrl = "https://barbon.tech";

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Barbon Insurance Technologies — Cyber Risk Intelligence & Underwriting Infrastructure for Africa",
    template: "%s | Barbon Insurance Technologies",
  },
  description:
    "Barbon Insurance Technologies builds cyber risk intelligence and underwriting infrastructure for Africa. Enabling insurers, reinsurers, brokers, and industry stakeholders to underwrite cyber and AI risk with confidence.",
  keywords: [
    "cyber risk intelligence",
    "underwriting infrastructure Africa",
    "cyber insurance",
    "AI risk assurance",
    "cyber risk monitoring",
    "underwriting intelligence",
    "cyber risk scoring",
    "insurtech",
    "cybersecurity insurance",
    "AI governance",
    "vendor assurance",
    "Barbon",
    "Barbon CIA",
    "Barbon Insurance Technologies",
  ],
  authors: [{ name: "Barbon Insurance Technologies" }],
  creator: "Barbon Insurance Technologies",
  publisher: "Barbon Insurance Technologies",
  category: "Cyber Insurance Technology",
  alternates: {
    canonical: baseUrl,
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "Barbon Insurance Technologies",
    title: "Barbon Insurance Technologies — Cyber Risk Intelligence for Africa",
    description:
      "Cyber risk intelligence and underwriting infrastructure for insurers, reinsurers, brokers, and industry stakeholders across Africa.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Barbon Insurance Technologies — Cyber Risk Intelligence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barbon Insurance Technologies — Cyber Risk Intelligence for Africa",
    description:
      "Cyber risk intelligence and underwriting infrastructure for insurers, reinsurers, brokers, and industry stakeholders across Africa.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "https://barbon.tech/logo.png",
    shortcut: "https://barbon.tech/logo.png",
    apple: "https://barbon.tech/logo.png",
  },
  other: {
    "color-scheme": "light only",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${jetbrainsMono.variable}`}
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light only" />
        {/* Organization schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Barbon Insurance Technologies",
              alternateName: "Barbon",
              url: baseUrl,
              logo: "https://barbon.tech/logo.png",
              sameAs: [
                "https://linkedin.com/company/barbon-insurance-technologies",
              ],
              description:
                "Barbon Insurance Technologies builds cyber risk intelligence and underwriting infrastructure for Africa, enabling insurers, reinsurers, brokers, and insurance stakeholders to underwrite cyber and AI risks with confidence.",
              contactPoint: {
                "@type": "ContactPoint",
                email: "victor@barbon.tech",
                telephone: "+254706906363",
                contactType: "customer service",
                availableLanguage: "English",
              },
              areaServed: "Africa",
              knowsAbout: [
                "Cyber Insurance",
                "AI Risk Assessment",
                "Technology Risk Intelligence",
                "Cyber Risk Underwriting",
                "Continuous Security Monitoring",
              ],
            }),
          }}
        />
        {/* WebSite schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Barbon Insurance Technologies",
              url: baseUrl,
              description:
                "Cyber risk intelligence and underwriting infrastructure for Africa.",
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-white text-[#0A0A0A] selection:bg-[#0047FF] selection:text-white">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#0047FF] focus:text-white focus:text-[14px] focus:font-semibold focus:rounded-[6px] focus:outline-none"
        >
          Skip to main content
        </a>

        {children}

        <Script
          id="gtm-loader"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />

        <Script
          id="ga4-loader"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        />
        <Script
          id="ga4-config"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA4_ID}');`,
          }}
        />
      </body>
    </html>
  );
}
