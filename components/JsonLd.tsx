import { churchInfo } from "@/data/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: churchInfo.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: churchInfo.address.street,
      addressLocality: churchInfo.address.city,
      addressRegion: churchInfo.address.state,
      postalCode: churchInfo.address.zip,
      addressCountry: "US",
    },
    telephone: churchInfo.phone,
    email: churchInfo.email,
    slogan: churchInfo.tagline,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
