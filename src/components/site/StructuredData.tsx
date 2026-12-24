import { concernItems, faqItems } from "@/data/clinic-content";
import { clinic } from "@/lib/clinic";

/**
 * Invisible JSON-LD structured data for Google Search & local rich results:
 * MedicalClinic, Physician, and FAQPage — zero visual UI changes.
 */
export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${clinic.siteUrl}/#clinic`,
        name: clinic.name,
        url: clinic.siteUrl,
        telephone: "+919919722227",
        image: `${clinic.siteUrl}/images/dr-upadhyay-clinic.jpg`,
        logo: `${clinic.siteUrl}/images/clinic-logo-mark.png`,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Buddha Vihar, near Vardayani Hospital, Buddh Vihar Part A, Taramandal",
          addressLocality: "Gorakhpur",
          addressRegion: "Uttar Pradesh",
          postalCode: "273016",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.7363748,
          longitude: 83.3773521,
        },
        hasMap: clinic.mapsHref,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "19:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: clinic.rating,
          reviewCount: clinic.reviewCount,
          bestRating: "5",
        },
        medicalSpecialty: "Dermatology",
        availableService: concernItems.map((item) => ({
          "@type": "MedicalTherapy",
          name: item.title,
          description: item.text,
        })),
        sameAs: [
          clinic.socials.instagram,
          clinic.socials.facebook,
          clinic.socials.youtube,
          clinic.mapsHref,
        ],
      },
      {
        "@type": "Physician",
        "@id": `${clinic.siteUrl}/#doctor`,
        name: "Dr. Vaibhaw Upadhyay",
        medicalSpecialty: "Dermatology",
        image: `${clinic.siteUrl}/images/dr-upadhyay-clinic.jpg`,
        telephone: "+919919722227",
        worksFor: { "@id": `${clinic.siteUrl}/#clinic` },
      },
      {
        "@type": "FAQPage",
        "@id": `${clinic.siteUrl}/#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
