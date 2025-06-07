import { Metadata } from "next";
import { Plans } from "./plans";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for AI-powered conversations and assistance. Choose from flexible plans starting free.",
  keywords: [
    "AI pricing",
    "chat assistant cost",
    "subscription plans",
    "AI tools",
  ],
  openGraph: {
    title: "Haziq Pricing - Choose Your Plan",
    description:
      "Simple, transparent pricing for AI-powered conversations and assistance. Choose from flexible plans starting free.",
    url: "https://haziq.app/pricing",
    type: "website",
  },
  twitter: {
    title: "Haziq Pricing - Choose Your Plan",
    description:
      "Simple, transparent pricing for AI-powered conversations and assistance. Choose from flexible plans starting free.",
  },
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  return <Plans />;
}
