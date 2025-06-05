import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions for Haziq - Review the terms of service for using our AI chatbot platform.",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <h1 className="text-3xl font-bold mb-8">Terms & Conditions</h1>

        <p className="text-sm text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">
              1. Agreement to Terms
            </h2>
            <p>
              By accessing and using Haziq (&quot;the Service&quot;), you accept
              and agree to be bound by the terms and provision of this
              agreement. If you do not agree to abide by the above, please do
              not use this service.
            </p>
            <p className="mt-4">
              These Terms & Conditions (&quot;Terms&quot;) govern your use of
              our AI chatbot service operated by Haziq (&quot;us&quot;,
              &quot;we&quot;, or &quot;our&quot;).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              2. Description of Service
            </h2>
            <p>
              Haziq is a text-only AI chat service focused on thinking and
              reasoning conversations. Our service provides an affordable
              alternative to multimodal AI apps by concentrating exclusively on
              intelligent text-based interactions without images, voice, or
              other features.
            </p>
            <p className="mt-4">
              The Service may include various features such as:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Text-only chat conversations focused on thinking and reasoning
              </li>
              <li>Affordable pricing compared to multimodal AI services</li>
              <li>Personalized responses based on conversation history</li>
              <li>Account management and settings</li>
              <li>Premium text-only features and subscriptions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. User Accounts</h2>
            <p>
              To access certain features of the Service, you may be required to
              create an account. When you create an account, you must provide
              information that is accurate, complete, and current at all times.
            </p>
            <p className="mt-4">You are responsible for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Safeguarding your password and account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized use</li>
              <li>Ensuring your contact information remains current</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Acceptable Use</h2>
            <p>
              You agree to use the Service only for lawful purposes and in
              accordance with these Terms. You agree not to use the Service:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                To violate any applicable local, state, national, or
                international law
              </li>
              <li>
                To transmit or share harmful, threatening, abusive, or
                defamatory content
              </li>
              <li>To attempt to gain unauthorized access to our systems</li>
              <li>
                To interfere with or disrupt the integrity or performance of the
                Service
              </li>
              <li>To create false identities or impersonate others</li>
              <li>
                To collect or harvest personal information about other users
              </li>
              <li>To use automated scripts or bots to access the Service</li>
              <li>To upload or transmit viruses or malicious code</li>
              <li>
                For any commercial purposes without our express written consent
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              5. Content and Intellectual Property
            </h2>

            <h3 className="text-xl font-medium mb-3">Your Content</h3>
            <p>
              You retain ownership of any content you submit to the Service
              (&quot;User Content&quot;). However, by submitting User Content,
              you grant us a non-exclusive, worldwide, royalty-free license to
              use, modify, and display such content for the purpose of providing
              and improving the Service.
            </p>

            <h3 className="text-xl font-medium mb-3 mt-6">Our Content</h3>
            <p>
              The Service and its original content, features, and functionality
              are and will remain the exclusive property of Haziq and its
              licensors. The Service is protected by copyright, trademark, and
              other laws.
            </p>

            <h3 className="text-xl font-medium mb-3 mt-6">
              AI-Generated Content
            </h3>
            <p>
              Content generated by our AI chatbot is provided for informational
              purposes only. While we strive for accuracy, we cannot guarantee
              the correctness, completeness, or reliability of AI-generated
              responses.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              6. Privacy and Data Protection
            </h2>
            <p>
              Your privacy is important to us. Our Privacy Policy explains how
              we collect, use, and protect your information when you use the
              Service. By using the Service, you agree to the collection and use
              of information in accordance with our Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              7. Subscription and Payment Terms
            </h2>
            <p>
              Some features of the Service may require a paid subscription. By
              purchasing a subscription, you agree to the following:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Subscription fees are billed in advance on a recurring basis
              </li>
              <li>All fees are non-refundable unless otherwise stated</li>
              <li>We may change subscription prices with prior notice</li>
              <li>
                You can cancel your subscription at any time through your
                account settings
              </li>
              <li>
                Upon cancellation, you will retain access until the end of your
                billing period
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              8. Service Availability
            </h2>
            <p>
              We strive to maintain high service availability but cannot
              guarantee uninterrupted access to the Service. The Service may be
              temporarily unavailable due to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Scheduled maintenance</li>
              <li>Technical difficulties</li>
              <li>Circumstances beyond our control</li>
              <li>Security incidents</li>
            </ul>
            <p className="mt-4">
              We will make reasonable efforts to provide advance notice of
              planned downtime when possible.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              9. Disclaimers and Limitations
            </h2>

            <h3 className="text-xl font-medium mb-3">Service Disclaimer</h3>
            <p>
              The Service is provided on an &quot;AS IS&quot; and &quot;AS
              AVAILABLE&quot; basis. We expressly disclaim all warranties of any
              kind, whether express or implied, including but not limited to the
              implied warranties of merchantability, fitness for a particular
              purpose, and non-infringement.
            </p>

            <h3 className="text-xl font-medium mb-3 mt-6">AI Limitations</h3>
            <p>Our AI chatbot may:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide inaccurate or incomplete information</li>
              <li>Misunderstand your queries or context</li>
              <li>Generate inappropriate or biased responses</li>
              <li>Be unable to handle certain types of requests</li>
            </ul>
            <p className="mt-4">
              You should not rely solely on AI-generated content for critical
              decisions.
            </p>

            <h3 className="text-xl font-medium mb-3 mt-6">
              Limitation of Liability
            </h3>
            <p>
              In no event shall Haziq, its directors, employees, or agents be
              liable for any indirect, incidental, special, consequential, or
              punitive damages, including without limitation, loss of profits,
              data, use, goodwill, or other intangible losses.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Indemnification</h2>
            <p>
              You agree to defend, indemnify, and hold harmless Haziq and its
              licensee and licensors, and their employees, contractors, agents,
              officers and directors, from and against any and all claims,
              damages, obligations, losses, liabilities, costs or debt, and
              expenses (including but not limited to attorney&apos;s fees).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">11. Termination</h2>
            <p>
              We may terminate or suspend your account immediately, without
              prior notice or liability, for any reason whatsoever, including
              without limitation if you breach the Terms.
            </p>
            <p className="mt-4">Upon termination:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Your right to use the Service will cease immediately</li>
              <li>We may delete your account and data</li>
              <li>You remain liable for any accrued charges</li>
              <li>
                Provisions that should survive termination will remain in effect
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">12. Governing Law</h2>
            <p>
              These Terms shall be interpreted and governed by the laws of the
              jurisdiction in which our company is established, without regard
              to its conflict of law provisions. Our failure to enforce any
              right or provision of these Terms will not be considered a waiver
              of those rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              13. Changes to Terms
            </h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace
              these Terms at any time. If a revision is material, we will try to
              provide at least 30 days&apos; notice prior to any new terms
              taking effect.
            </p>
            <p className="mt-4">
              By continuing to access or use our Service after those revisions
              become effective, you agree to be bound by the revised terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">14. Severability</h2>
            <p>
              If any provision of these Terms is held to be unenforceable or
              invalid, such provision will be changed and interpreted to
              accomplish the objectives of such provision to the greatest extent
              possible under applicable law, and the remaining provisions will
              continue in full force and effect.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              15. Contact Information
            </h2>
            <p>
              If you have any questions about these Terms & Conditions, please
              contact us at:
            </p>
            <div className="bg-muted p-4 rounded-lg mt-4">
              <p>
                <strong>Email:</strong> help@haziq.app
              </p>
              <p>
                <strong>Subject:</strong> Terms & Conditions Inquiry
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">16. Acknowledgment</h2>
            <p>
              By using the Service, you acknowledge that you have read these
              Terms & Conditions and agree to be bound by them. If you do not
              agree to these Terms, please do not use our Service.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
