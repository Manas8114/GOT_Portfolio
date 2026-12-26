import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { InstrumentGridBackground } from "@/components/home/InstrumentGridBackground";
import { ScrollRuler } from "@/components/layout/ScrollRuler";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import { siteDescription, siteName, siteUrl, socialImage } from "@/lib/site";
import { LAB_THEME_INIT_SCRIPT } from "@/lib/lab-theme";

const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  // Headings render at 400/500 (font-medium); 600/700 were downloaded but never used.
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const bodyFont = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const codeFont = IBM_Plex_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  // Mono renders at 400/500 only; the 600 file was unused.
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Research Portfolio`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  alternates: { canonical: "/" },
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
    locale: "en_IE",
    url: "/",
    title: `${siteName} — Research Portfolio`,
    description: siteDescription,
    siteName,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Research Portfolio`,
    description: siteDescription,
    images: [socialImage],
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#101114",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IE"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${codeFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LAB_THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {/* Site-wide instrument backdrop: fixed behind everything (z -10), so
            glass panels with backdrop-filter sample it while header and
            footer chrome stay crisp above it. */}
        <InstrumentGridBackground />
        <div aria-hidden="true" className="paper-grain pointer-events-none fixed inset-0 -z-[9]" />
        <ScrollRuler />
        <SiteHeader />
        <div id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
