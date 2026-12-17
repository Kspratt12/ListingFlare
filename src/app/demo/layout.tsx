import type { Metadata } from "next";
import { serializeJsonLd } from "@/lib/jsonLd";

// The demo page is a client component, so its metadata lives in this layout.
// Without it, /demo inherited the homepage title and description.
export const metadata: Metadata = {
  title: "Live Real Estate Software Demo",
  description:
    "Try the ListingFlare demo: a live single-property website with photo gallery, AI chat assistant, showing scheduler, and lead capture, built for listing agents.",
  alternates: {
    canonical: "https://www.listingflare.com/demo",
  },
  openGraph: {
    type: "website",
    siteName: "ListingFlare",
    locale: "en_US",
    title: "Live Real Estate Software Demo | ListingFlare",
    description:
      "Try the ListingFlare demo: a live single-property website with photo gallery, AI chat assistant, showing scheduler, and lead capture, built for listing agents.",
    url: "https://www.listingflare.com/demo",
    images: [{ url: "https://www.listingflare.com/opengraph-image", width: 1200, height: 630, alt: "ListingFlare" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Live Real Estate Software Demo | ListingFlare",
    description:
      "Try the ListingFlare demo: a live single-property website with photo gallery, AI chat assistant, showing scheduler, and lead capture, built for listing agents.",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.listingflare.com" },
    { "@type": "ListItem", position: 2, name: "Live Demo", item: "https://www.listingflare.com/demo" },
  ],
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }} />
      {children}
    </>
  );
}
