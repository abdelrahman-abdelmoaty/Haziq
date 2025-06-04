import { Metadata } from "next";
import { Plans } from "./plans";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, affordable pricing for text-only AI chat. Pay for thinking, not extras.",
};

export default function PricingPage() {
  return <Plans />;
}
