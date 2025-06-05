import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Haziq - Learn how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>

        <p className="text-sm text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
            <p>
              Welcome to Haziq (&quot;we,&quot; &quot;our,&quot; or
              &quot;us&quot;). We are committed to protecting your privacy and
              ensuring the security of your personal information. This Privacy
              Policy explains how we collect, use, disclose, and safeguard your
              information when you use our AI chatbot service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              Information We Collect
            </h2>

            <h3 className="text-xl font-medium mb-3">
              Information You Provide
            </h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Account information (email address, username, password)</li>
              <li>Profile information you choose to provide</li>
              <li>Chat messages and conversations with our AI chatbot</li>
              <li>Feedback and support requests</li>
              <li>
                Payment information (processed securely through third-party
                providers)
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 mt-6">
              Information We Collect Automatically
            </h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Device information (IP address, browser type, operating system)
              </li>
              <li>Usage data (pages visited, time spent, features used)</li>
              <li>Cookies and similar tracking technologies</li>
              <li>Performance and analytics data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide, operate, and maintain our chatbot services</li>
              <li>Improve and personalize your user experience</li>
              <li>Process your transactions and manage your account</li>
              <li>
                Respond to your comments, questions, and customer service
                requests
              </li>
              <li>
                Send you technical notices, updates, security alerts, and
                support messages
              </li>
              <li>Analyze usage patterns to improve our services</li>
              <li>
                Detect, prevent, and address technical issues and security
                threats
              </li>
              <li>Comply with legal obligations and enforce our terms</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              Information Sharing and Disclosure
            </h2>
            <p>
              We do not sell, trade, or otherwise transfer your personal
              information to third parties except in the following
              circumstances:
            </p>

            <h3 className="text-xl font-medium mb-3 mt-4">Service Providers</h3>
            <p>
              We may share information with trusted third-party service
              providers who assist us in operating our service, such as:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Cloud hosting and infrastructure providers</li>
              <li>Payment processing services</li>
              <li>Analytics and monitoring services</li>
              <li>Customer support platforms</li>
            </ul>

            <h3 className="text-xl font-medium mb-3 mt-4">
              Legal Requirements
            </h3>
            <p>
              We may disclose your information when required by law or in good
              faith belief that such disclosure is necessary to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Comply with legal obligations or court orders</li>
              <li>Protect and defend our rights or property</li>
              <li>Prevent or investigate possible wrongdoing</li>
              <li>Protect the personal safety of users or the public</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to
              protect your personal information against unauthorized access,
              alteration, disclosure, or destruction. These measures include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security assessments and updates</li>
              <li>Access controls and authentication measures</li>
              <li>Employee training on data protection practices</li>
            </ul>
            <p className="mt-4">
              However, please note that no method of transmission over the
              internet or electronic storage is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Data Retention</h2>
            <p>
              We retain your personal information only for as long as necessary
              to fulfill the purposes outlined in this Privacy Policy, unless a
              longer retention period is required or permitted by law. Chat
              conversations may be retained to improve our AI models and service
              quality, but we implement measures to protect your privacy during
              this process.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              Your Rights and Choices
            </h2>
            <p>
              Depending on your location, you may have the following rights
              regarding your personal information:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Access:</strong> Request access to your personal
                information
              </li>
              <li>
                <strong>Correction:</strong> Request correction of inaccurate or
                incomplete data
              </li>
              <li>
                <strong>Deletion:</strong> Request deletion of your personal
                information
              </li>
              <li>
                <strong>Portability:</strong> Request a copy of your data in a
                structured format
              </li>
              <li>
                <strong>Restriction:</strong> Request restriction of processing
                in certain circumstances
              </li>
              <li>
                <strong>Objection:</strong> Object to certain types of
                processing
              </li>
            </ul>
            <p className="mt-4">
              To exercise these rights, please contact us using the information
              provided below.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              Cookies and Tracking Technologies
            </h2>
            <p>
              We use cookies and similar technologies to enhance your
              experience, analyze usage patterns, and improve our services. You
              can control cookie preferences through your browser settings,
              though this may affect some functionality of our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              International Data Transfers
            </h2>
            <p>
              Your information may be transferred to and processed in countries
              other than your own. We ensure appropriate safeguards are in place
              to protect your data in accordance with applicable data protection
              laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              Children&apos;s Privacy
            </h2>
            <p>
              Our service is not intended for children under 13 years of age. We
              do not knowingly collect personal information from children under
              13. If you are a parent or guardian and believe your child has
              provided us with personal information, please contact us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will
              notify you of any changes by posting the new Privacy Policy on
              this page and updating the &quot;Last updated&quot; date. We
              encourage you to review this Privacy Policy periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our privacy
              practices, please contact us at:
            </p>
            <div className="bg-muted p-4 rounded-lg mt-4">
              <p>
                <strong>Email:</strong> help@haziq.app
              </p>
              <p>
                <strong>Subject:</strong> Privacy Policy Inquiry
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
