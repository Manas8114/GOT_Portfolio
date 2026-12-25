import type { Metadata } from "next";

export const siteName = "Manas Sharma";

export const siteDescription =
  "Research portfolio of Manas Sharma: reinforcement learning, Bayesian machine learning, and deployed AI systems, based in Dublin at University College Dublin (UCD).";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const isProduction = process.env.NODE_ENV === "production";
  const allowLocal = process.env.ALLOW_LOCAL_SITE_URL === "1";

  if (!configured) {
    if (isProduction && !allowLocal) {
      throw new Error(
        "NEXT_PUBLIC_SITE_URL must be set to the production site origin before building for production. " +
          "Set ALLOW_LOCAL_SITE_URL=1 only for a local production build.",
      );
    }
    return "http://localhost:3000";
  }

  let url: URL;
  try {
    url = new URL(configured);
  } catch {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL is not a valid URL: ${configured}. Set it to the production site origin, e.g. https://example.com.`,
    );
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL must use http or https, got: ${configured}.`,
    );
  }

  // WHATWG URL serializes IPv6 hostnames with brackets, e.g. "[::1]".
  const hostname = url.hostname
    .replace(/^\[(.*)\]$/, "$1")
    .replace(/\.$/, "");
  const isLocalhost =
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname === "::1" ||
    /^127(?:\.\d{1,3}){3}$/.test(hostname);

  if (isProduction && isLocalhost && !allowLocal) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL points at localhost in a production build. " +
        "Set it to the production site origin, or set ALLOW_LOCAL_SITE_URL=1 for a local production build.",
    );
  }

  return url.origin;
}

export const siteUrl = resolveSiteUrl();

/**
 * Social card image served by the non-convention route app/og/route.tsx.
 * Referenced explicitly here (not via app/opengraph-image.tsx) so Next.js
 * does not re-attach it to the root not-found segment.
 */
export const socialImage = {
  url: new URL("/og", `${siteUrl}/`).toString(),
  width: 1200,
  height: 630,
  alt: "Manas Sharma — MSc Data and Computational Science at UCD, Dublin",
  type: "image/png",
};

export interface SocialImageOptions {
  title: string;
  subtitle?: string;
  kicker?: string;
}

/** Social card for a specific page, rendered on demand by app/og/route.tsx. */
export function socialImageFor({ title, subtitle, kicker }: SocialImageOptions) {
  const params = new URLSearchParams({ title });
  if (subtitle) params.set("subtitle", subtitle);
  if (kicker) params.set("kicker", kicker);
  return {
    url: new URL(`/og?${params.toString()}`, `${siteUrl}/`).toString(),
    width: 1200,
    height: 630,
    alt: `${title} — ${siteName}`,
    type: "image/png",
  };
}

export interface RouteMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Optional page-specific social card; defaults to the site card. */
  social?: SocialImageOptions;
}

/** Metadata for a route, with canonical and Open Graph URLs resolved against siteUrl. */
export function routeMetadata({
  title,
  description,
  path,
  keywords,
  social,
}: RouteMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonical = new URL(normalizedPath, `${siteUrl}/`).toString();
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;
  const image = social ? socialImageFor(social) : socialImage;

  return {
    title,
    description,
    keywords,
    alternates: { canonical, languages: { 'en-IE': canonical } },
    openGraph: {
      type: "website",
      locale: "en_IE",
      url: canonical,
      title: fullTitle,
      description,
      siteName,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
