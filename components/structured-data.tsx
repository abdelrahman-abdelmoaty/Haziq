import Script from "next/script";

interface StructuredDataProps {
  type?: "organization" | "website" | "software" | "product";
  name?: string;
  description?: string;
  url?: string;
  image?: string;
  author?: string;
  offers?: {
    price: string;
    currency: string;
    availability: string;
  }[];
}

export default function StructuredData({
  type = "website",
  name = "Haziq - AI-Powered Chat Assistant",
  description = "AI-powered chat application with advanced conversation capabilities, document analysis, and intelligent assistance for all your needs.",
  url = "https://haziq.app",
  image = "https://haziq.app/logo-dark.png",
  author = "Haziq",
  offers,
}: StructuredDataProps) {
  const generateStructuredData = () => {
    const baseData = {
      "@context": "https://schema.org",
      "@type":
        type === "organization"
          ? "Organization"
          : type === "software"
          ? "SoftwareApplication"
          : type === "product"
          ? "Product"
          : "WebSite",
      name,
      description,
      url,
      image,
      author: {
        "@type": "Organization",
        name: author,
      },
    };

    if (type === "software") {
      return {
        ...baseData,
        "@type": "SoftwareApplication",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: offers?.map(offer => ({
          "@type": "Offer",
          price: offer.price,
          priceCurrency: offer.currency,
          availability: offer.availability,
        })),
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          ratingCount: "150",
        },
      };
    }

    if (type === "organization") {
      return {
        ...baseData,
        "@type": "Organization",
        logo: image,
        sameAs: ["https://twitter.com/haziqai"],
      };
    }

    if (type === "website") {
      return {
        ...baseData,
        "@type": "WebSite",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${url}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      };
    }

    return baseData;
  };

  return (
    <Script
      id="structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(generateStructuredData()),
      }}
    />
  );
}
