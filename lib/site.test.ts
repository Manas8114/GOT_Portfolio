import { describe, expect, it } from "vitest";
import { routeMetadata, socialImageFor, siteUrl } from "./site";

function firstImage(images: unknown) {
  return Array.isArray(images) ? images[0] : images;
}

describe("site metadata helpers", () => {
  it("builds a canonical URL from a relative path", () => {
    const meta = routeMetadata({ title: "Notes", description: "d", path: "/notes" });
    expect(meta.alternates?.canonical).toBe(new URL("/notes", siteUrl + "/").toString());
  });

  it("suffixes the site name and sets og/twitter images", () => {
    const meta = routeMetadata({ title: "Notes", description: "d", path: "notes" });
    expect(meta.openGraph?.title).toContain("Manas Sharma");
    expect(firstImage(meta.openGraph?.images)).toMatchObject({ width: 1200, height: 630 });
    expect(firstImage(meta.twitter?.images)).toMatchObject({ width: 1200, height: 630 });
  });

  it("builds per-page social image URLs", () => {
    const image = socialImageFor({ title: "Hello World", subtitle: "sub" });
    expect(image.url).toContain("/og?title=Hello+World");
    expect(image.alt).toContain("Hello World");
  });
});
