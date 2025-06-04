import { SupportForm } from "./support-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata = {
  title: "Support",
  description: "Get help with your text-only AI chat experience.",
};

export default function SupportPage() {
  return (
    <div className="max-w-2xl mx-auto py-10 space-y-10">
      <div>
        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>Why is Haziq text-only?</AccordionTrigger>
            <AccordionContent>
              Haziq focuses on pure text conversations to provide the most
              affordable AI chat experience. By removing image, voice, and other
              features, we can offer lower costs while maintaining high-quality
              thinking and reasoning capabilities.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>
              How is Haziq more affordable than other AI apps?
            </AccordionTrigger>
            <AccordionContent>
              Other AI apps charge premium prices for multimodal features
              (images, voice, etc.) that many users don&apos;t need. Haziq
              strips away the extras and focuses on what matters most -
              intelligent text conversations at a fraction of the cost.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>How do I get started?</AccordionTrigger>
            <AccordionContent>
              Sign up for an account and choose a subscription plan that suits
              your needs. Once subscribed, you can immediately start having
              text-only conversations focused on thinking and reasoning.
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
