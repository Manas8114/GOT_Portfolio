import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { NeuralBrainBackground } from "@/components/home/NeuralBrainBackground";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import { siteDescription, siteName, siteUrl, socialImage } from "@/lib/site";
import { LAB_THEME_INIT_SCRIPT } from "@/lib/lab-theme";

const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
  weight: ["400", "500", "600"],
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
        {/* Site-wide neural backdrop: fixed behind everything (z -10), so
            glass panels with backdrop-filter sample it while header and
            footer chrome stay crisp above it. */}
        <NeuralBrainBackground className="neural-brain pointer-events-none fixed -right-64 top-16 -z-10 w-[min(72rem,165vw)] opacity-[0.26] sm:-right-40 sm:opacity-30 lg:opacity-[0.34]" />
        <SiteHeader />
        <div id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
