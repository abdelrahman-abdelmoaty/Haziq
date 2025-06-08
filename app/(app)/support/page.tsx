import { SupportForm } from "./support-form";
import { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Get help with your AI-powered conversations and features. Find answers to common questions and contact support.",
  keywords: [
    "AI support",
    "help center",
    "FAQ",
    "customer service",
    "technical support",
  ],
  openGraph: {
    title: "Haziq Support - Get Help",
    description:
      "Get help with your AI-powered conversations and features. Find answers to common questions and contact support.",
    url: "https://haziq.app/support",
    type: "website",
  },
  twitter: {
    title: "Haziq Support - Get Help",
    description:
      "Get help with your AI-powered conversations and features. Find answers to common questions and contact support.",
  },
  alternates: {
    canonical: "/support",
  },
};

export default function SupportPage() {
  return (
    <div className="max-w-2xl mx-auto py-10 space-y-10 container">
      <div>
        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>What makes Haziq special?</AccordionTrigger>
            <AccordionContent>
              Haziq combines advanced AI technology with intuitive design to
              provide intelligent conversations, document analysis, and
              comprehensive assistance. Our platform adapts to your needs while
              maintaining privacy and security.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>What features does Haziq offer?</AccordionTrigger>
            <AccordionContent>
              Haziq offers intelligent text conversations, document analysis,
              image understanding, file uploads, conversation history, and more.
              We continuously add new features to enhance your AI experience.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>How do I get started?</AccordionTrigger>
            <AccordionContent>
              Sign up for an account and choose a subscription plan that suits
              your needs. Once subscribed, you can immediately start using all
              available features and having conversations with Haziq.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>
              What payment methods do you accept?
            </AccordionTrigger>
            <AccordionContent>
              We accept all major credit cards through our secure payment
              processor, Stripe.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5">
            <AccordionTrigger>Can I cancel my subscription?</AccordionTrigger>
            <AccordionContent>
              Yes, you can cancel your subscription at any time from your
              account settings. You&apos;ll continue to have access until the
              end of your billing period.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <SupportForm />
    </div>
  );
}
