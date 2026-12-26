import { instituteData } from "@/data/institute";

/**
 * Outputs EducationalOrganization / LocalBusiness JSON-LD strictly from the
 * single data file, and switches it off completely when demo mode is active.
 */
export function StructuredData() {
  if (instituteData.isDemoMode) {
    return null;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    name: instituteData.name,
    description: instituteData.tagline,
    url: instituteData.siteUrl,
    telephone: instituteData.contact.phoneHref.replace("tel:", ""),
    email: instituteData.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: instituteData.contact.addressLines[0],
      addressLocality: instituteData.contact.city,
      addressRegion: instituteData.contact.state,
      postalCode: instituteData.contact.postalCode,
      addressCountry: instituteData.contact.country,
    },
    areaServed: instituteData.contact.city,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Coaching Programs",
      itemListElement: instituteData.categories.map((cat) => ({
        "@type": "OfferCatalog",
        name: cat.title,
        url: `${instituteData.siteUrl.replace(/\/$/, "")}/courses/${cat.slug}`,
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
