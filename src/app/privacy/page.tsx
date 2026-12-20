import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Authentic Self Holistic Psychotherapy',
  description: 'Privacy policy for Authentic Self Holistic Psychotherapy. Learn how we protect your personal and health information in compliance with HIPAA and Michigan state laws.',
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#e7dec4' }}>
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-serif font-bold text-sage-800 mb-8 text-center">
          Privacy Policy
        </h1>
        
        <div className="prose prose-lg max-w-none bg-white p-8 rounded-lg shadow-lg">
          <p className="mb-6">
            <strong>Authentic Self</strong> (&ldquo;Authentic Self,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy and the confidentiality of your personal and health information. This Privacy Policy applies to anyone who visits, accesses, or uses our website, client portal, mobile applications, blogs, or any other digital platforms now or created in the future (collectively referred to as the &ldquo;Site&rdquo;).
          </p>
          
          <p className="mb-8">
            We comply with all applicable federal and state privacy laws, including the Health Insurance Portability and Accountability Act of 1996 (HIPAA) and all relevant Michigan state laws governing the protection of personal and health information.
          </p>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Information We Collect</h2>
          <p className="mb-6">
            We collect personally identifiable information only when you voluntarily provide it through:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Our website</li>
            <li>Secure client portal</li>
            <li>Email communication</li>
            <li>Phone calls or voicemail</li>
            <li>Intake and consent forms</li>
            <li>Appointment scheduling</li>
            <li>Other direct interactions with our practice</li>
          </ul>
          <p className="mb-8">
            Our website servers may also automatically collect limited non-identifying information such as IP address, browser type, device type, and general geographic location for security, analytics, and performance purposes. This information is not linked to personally identifiable data unless required for security or legal purposes.
          </p>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Types of Information We May Collect</h2>
          <p className="mb-4">
            We may collect and securely store the following types of information:
          </p>
          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Mailing address</li>
            <li>Emergency contact information</li>
            <li>Payment and billing information</li>
            <li>Insurance information (if applicable)</li>
            <li>Demographic or general location data</li>
            <li>Protected health information required for treatment, payment, or healthcare operations under HIPAA</li>
            <li>Any other information you voluntarily provide</li>
          </ul>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Purpose of Information Collection</h2>
          <p className="mb-4">
            We collect personal and health information for the purpose of:
          </p>
          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li>Providing counseling and therapeutic services</li>
            <li>Scheduling and managing appointments</li>
            <li>Communicating with you regarding services, policies, and administrative matters</li>
            <li>Maintaining clinical and administrative records</li>
            <li>Processing payments and insurance claims</li>
            <li>Improving client experience and services</li>
            <li>Complying with ethical, professional, and legal obligations</li>
          </ul>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Consent to Collection & Use</h2>
          <p className="mb-8">
            By submitting information through our Site or communicating with Authentic Self PLLC, you consent to the collection and use of your information as described in this policy. You may revoke consent at any time, subject to legal and professional requirements for record retention.
          </p>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Recordkeeping & Retention</h2>
          <p className="mb-8">
            Client records are retained in accordance with HIPAA and Michigan state law. Adult records are typically retained for a minimum of seven (7) years, and records for minors may be retained longer as required by law. All records are securely stored using HIPAA-compliant systems.
          </p>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Security of Your Information</h2>
          <p className="mb-4">
            We use appropriate administrative, technical, and physical safeguards to protect your information from unauthorized access, disclosure, alteration, or misuse. This includes compliance with:
          </p>
          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li>HIPAA Security Rule</li>
            <li>Michigan Identity Theft Protection Act</li>
            <li>Industry-standard data protection practices</li>
          </ul>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Disclosure of Information</h2>
          <p className="mb-4">
            Authentic Self does not sell, rent, or trade your personal information. Information may be disclosed only under the following circumstances:
          </p>
          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li>With your written authorization</li>
            <li>As required by law (court orders, subpoenas, mandatory reporting)</li>
            <li>To emergency personnel to protect your safety or the safety of others</li>
            <li>To trusted third-party service providers (such as billing platforms or secure client portals) who are contractually bound by confidentiality and HIPAA compliance</li>
          </ul>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Legal Disclosure</h2>
          <p className="mb-8">
            We may disclose personal information when required by law or when we believe in good faith that such disclosure is necessary to:
          </p>
          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li>Comply with legal obligations</li>
            <li>Protect the rights, safety, or wellbeing of clients or others</li>
            <li>Respond to legal claims or investigations</li>
          </ul>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Your Rights Under HIPAA</h2>
          <p className="mb-4">
            You have the right to:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Access your health records</li>
            <li>Request amendments to your records</li>
            <li>Receive an accounting of disclosures</li>
          </ul>
          <p className="mb-8">
            All requests must be submitted in writing and may be subject to a reasonable administrative fee as permitted by law.
          </p>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Third-Party Links</h2>
          <p className="mb-8">
            Our Site may contain links to third-party websites. Authentic Self PLLC is not responsible for the privacy practices or content of external sites. We encourage you to review their privacy policies before submitting personal information.
          </p>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">User-Generated Content</h2>
          <p className="mb-8">
            Any content you choose to share publicly (including testimonials, reviews, or social media interactions) becomes public information. Please use discretion when sharing personal or health-related information in public forums.
          </p>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Children&rsquo;s Privacy</h2>
          <p className="mb-8">
            Our services and website are not directed to children under the age of 13. We do not knowingly collect information from children without verified parental consent. If such information is identified, it will be promptly deleted.
          </p>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Cookies & Website Analytics</h2>
          <p className="mb-8">
            Our Site may use cookies and similar technologies to improve website performance, enhance user experience, and analyze site usage. You may control or disable cookies through your browser settings.
          </p>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">SMS Consent</h2>
          <p className="mb-8">
            SMS consent is not shared with third parties or affiliates for marketing purposes. Text messaging is used solely for practice-related communication such as appointment reminders and administrative notices.
          </p>

          <h2 className="text-2xl font-semibold text-sage-800 mt-8 mb-4">Changes to This Policy</h2>
          <p className="mb-8">
            Authentic Self reserves the right to update this Privacy Policy at any time. Updates will be posted on this page with the revised effective date. Continued use of the Site constitutes acceptance of the updated policy.
          </p>

          <div className="mt-12 pt-8 border-t border-sage-200">
            <p className="text-gray-600">
              <strong>Last Updated:</strong> November 26, 2023
            </p>
            <p className="text-gray-600 mt-2">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <p className="text-sage-700 mt-2">
              Authentic Self Holistic Psychotherapy<br />
              Email: Therapy@denisepotter.com<br />
              Phone: (616) 951-1852
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
