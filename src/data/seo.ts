import { site } from "./site";

export const SITE_URL = "https://essencea.in";

export const defaultSeo = {
  siteName: "Essencea Unisex Salon",
  defaultTitle: "Best Unisex Salon in Patna | Hair, Skin & Makeup | Essencea",
  titleTemplate: "%s | Essencea Unisex Salon Patna",
  defaultDescription:
    "Experience luxury haircuts, HD airbrush bridal makeup, skin facials & nail art at Essencea Unisex Salon on Dak Bungalow Road, Patna. Book appointment today.",
  keywords: [
    "Best salon in Patna",
    "Unisex salon Patna",
    "Bridal makeup Patna",
    "Hair salon Patna",
    "Nail studio Patna",
    "Skin treatment Patna",
    "Makeup artist Patna",
    "Hair styling Patna",
    "Balayage hair color Patna",
    "Keratin treatment Patna",
    "Airbrush bridal makeup Patna",
    "Gel nail extensions Patna",
    "Salon on Dak Bungalow Road Patna",
    "Essencea salon Patna",
  ],
  ogImage: `${SITE_URL}/services/bridal-airbrush-1.jpg`,
};

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "HairSalon", "LocalBusiness"],
    "@id": `${SITE_URL}/#salon`,
    name: "Essencea Unisex Salon",
    alternateName: [
      "Essencea Salon Patna",
      "Essencea Hair & Beauty Studio",
      "Essencea",
    ],
    description:
      "Essencea Unisex Salon on Dak Bungalow Road, Patna provides premium hair styling, balayage, keratin smoothing, HD airbrush bridal makeup, custom nail art extensions, and revitalising skin facials.",
    url: SITE_URL,
    telephone: ["+91-9264431944", "+91-9934000003"],
    email: site.email,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, Debit Card, UPI, Google Pay, PhonePe, Paytm",
    logo: `${SITE_URL}/essencea_logo_in_light_colour.png`,
    image: [
      `${SITE_URL}/services/bridal-airbrush-1.jpg`,
      `${SITE_URL}/services/hair-updo-1.jpg`,
      `${SITE_URL}/services/nail-art-1.jpg`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Grand Apartment, Dak Bungalow Road",
      addressLocality: "Patna",
      addressRegion: "Bihar",
      postalCode: "800001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 25.6093,
      longitude: 85.1376,
    },
    hasMap: "https://maps.google.com/?q=Grand+Apartment+Dak+Bungalow+Road+Patna",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "11:00",
        closes: "20:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "20:30",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Patna" },
      { "@type": "AdministrativeArea", name: "Dak Bungalow Road" },
      { "@type": "AdministrativeArea", name: "Boring Road" },
      { "@type": "AdministrativeArea", name: "Kankarbagh" },
      { "@type": "AdministrativeArea", name: "Bailey Road" },
      { "@type": "AdministrativeArea", name: "Raja Bazar" },
      { "@type": "AdministrativeArea", name: "Patna City" },
      { "@type": "AdministrativeArea", name: "Fraser Road" },
      { "@type": "AdministrativeArea", name: "Exhibition Road" },
    ],
    sameAs: [
      site.social.instagram,
      site.social.facebook,
      site.social.youtube,
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "184",
      bestRating: "5",
      worstRating: "1",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Essencea Salon Services",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Hair Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Precision Haircuts & Styling",
                description: "Custom haircuts, blow-dry and creative styling for men and women.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Global Hair Color & Balayage",
                description: "Premium ammonia-free hair color, balayage highlights and root touch-ups.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Keratin & Hair Smoothening",
                description: "Deep nourishing keratin treatment, hair botox, and frizz control.",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Bridal & Makeup",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "HD Airbrush Bridal Makeup",
                description: "Long-lasting HD airbrush bridal makeup, lashes, draping and jewelry setting.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Engagement & Party Makeup",
                description: "Flawless party glam, cocktail looks, and occasion makeup.",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Nail Studio",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Gel Nail Extensions & Nail Art",
                description: "Custom hand-painted nail art, chrome overlays, ombre and stone detailing.",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Skin & Spa",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Hydra Glow Facials & Skin Therapy",
                description: "Deep pore cleansing, fruit de-tan, and anti-aging collagen facials.",
              },
            },
          ],
        },
      ],
    },
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Essencea Unisex Salon",
    description: "Official website of Essencea Unisex Salon in Patna.",
    publisher: {
      "@id": `${SITE_URL}/#salon`,
    },
    inLanguage: "en-IN",
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function getFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getReviewSchema(reviews: Array<{ name: string; text: string; service: string; rating?: number }>) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    mainEntity: {
      "@type": "BeautySalon",
      name: "Essencea Unisex Salon",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "184",
        bestRating: "5",
        worstRating: "1",
      },
      review: reviews.map((r) => ({
        "@type": "Review",
        author: {
          "@type": "Person",
          name: r.name,
        },
        reviewBody: r.text,
        reviewRating: {
          "@type": "Rating",
          ratingValue: r.rating || 5,
          bestRating: "5",
          worstRating: "1",
        },
        itemReviewed: {
          "@type": "BeautySalon",
          name: "Essencea Unisex Salon",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Grand Apartment, Dak Bungalow Road",
            addressLocality: "Patna",
            addressRegion: "Bihar",
            postalCode: "800001",
            addressCountry: "IN",
          },
        },
      })),
    },
  };
}
