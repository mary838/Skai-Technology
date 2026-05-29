import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Privacy Policy — SKAI Technology",
  description: "Privacy Policy for SKAI Technology. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <div style={{ background: "var(--off-white)", minHeight: "100vh", paddingTop: 80 }}>
        <div className="mx-auto px-8" style={{ maxWidth: 760, paddingTop: 48, paddingBottom: 80 }}>

          {/* Back to Home */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-semibold text-[18px] mb-8 hover:opacity-75 transition-opacity"
            style={{ color: "var(--accent)", textDecoration: "none" }}
          >
            <i className="fa-solid fa-arrow-left text-sm" />
            Back to Home
          </Link>

          {/* Title */}
          <h1 className="font-heading font-bold mb-2" style={{ fontSize: 48, color: "var(--prussian)", letterSpacing: -1, lineHeight: 1.1 }}>
            Privacy Policy
          </h1>
          <p className="mb-10" style={{ color: "#6b7280", fontSize: 18 }}>Last updated: April 6, 2026</p>

          {/* Sections */}
          <div className="privacy-body">

            <Section number="1" title="Introduction">
              <p>SKAI Technology ("we," "us," or "our") is a technology and design agency based in Phnom Penh, Cambodia. We are committed to protecting the privacy and security of the personal information we collect from visitors to our website and clients worldwide, including those in the European Union. This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website or engage with our services.</p>
            </Section>

            <Section number="2" title="Information We Collect">
              <p>We collect the following personal information when you submit our contact form:</p>
              <ul>
                <li>Full name</li>
                <li>Email address</li>
                <li>Company name (if provided)</li>
                <li>Message content and any project details you share</li>
              </ul>
              <p>We do not collect sensitive personal data such as financial information, health data, or government-issued identifiers through our website.</p>
            </Section>

            <Section number="3" title="How We Use Your Information">
              <p>The personal information we collect is used exclusively to:</p>
              <ul>
                <li>Respond to your inquiries and contact form submissions</li>
                <li>Provide information about our services</li>
                <li>Prepare project proposals and estimates</li>
                <li>Communicate with you regarding ongoing or potential projects</li>
                <li>Improve our website and services</li>
              </ul>
              <p>We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
            </Section>

            <Section number="4" title="Cookies and Tracking">
              <p>Our website uses only essential cookies required for the site to function properly. These include cookies set by Cloudflare, our content delivery and security provider, which are necessary for performance optimization and protection against malicious traffic.</p>
              <p>We do not currently use analytics tracking tools, advertising cookies, or any non-essential tracking technologies on our website.</p>
            </Section>

            <Section number="5" title="Third-Party Services">
              <p>We use the following third-party service in connection with our website:</p>
              <ul>
                <li><strong>EmailJS</strong> — Our contact form submissions are processed through EmailJS, which transmits your form data (name, email, company, and message) to our email inbox. EmailJS acts as a data processor on our behalf.</li>
                <li><strong>Cloudflare</strong> — Our website is served through Cloudflare, which may process limited technical data (such as IP addresses) for security and performance purposes.</li>
              </ul>
            </Section>

            <Section number="6" title="Data Retention">
              <p>We retain personal information collected through our contact form for as long as necessary to fulfill the purpose for which it was collected, typically no longer than 24 months after our last interaction with you. If you become a client, your information may be retained for the duration of our business relationship and for a reasonable period thereafter to comply with legal obligations.</p>
              <p>You may request deletion of your personal data at any time by contacting us at the email address listed below.</p>
            </Section>

            <Section number="7" title="Your Rights">
              <p>If you are located in the European Union or European Economic Area, you have the following rights under the General Data Protection Regulation (GDPR):</p>
              <ul>
                <li><strong>Right of Access</strong> — You may request a copy of the personal data we hold about you.</li>
                <li><strong>Right to Rectification</strong> — You may request that we correct any inaccurate or incomplete personal data.</li>
                <li><strong>Right to Erasure</strong> — You may request that we delete your personal data, subject to applicable legal requirements.</li>
                <li><strong>Right to Data Portability</strong> — You may request a copy of your data in a structured, commonly used, machine-readable format.</li>
                <li><strong>Right to Object</strong> — You may object to the processing of your personal data in certain circumstances.</li>
                <li><strong>Right to Restrict Processing</strong> — You may request that we limit the processing of your personal data.</li>
              </ul>
              <p>To exercise any of these rights, please contact us at <a href="mailto:contact@skaitechnology.com">contact@skaitechnology.com</a>. We will respond to your request within 30 days.</p>
            </Section>

            <Section number="8" title="International Data Transfers">
              <p>SKAI Technology is based in Phnom Penh, Cambodia. If you are accessing our website from the European Union, the United States, or any other jurisdiction with data protection laws, please be aware that your information may be transferred to, stored, and processed in Cambodia.</p>
              <p>We take reasonable steps to ensure that your data is treated securely and in accordance with this Privacy Policy, regardless of where it is processed.</p>
            </Section>

            <Section number="9" title="Children's Privacy">
              <p>Our website and services are not directed at individuals under the age of 16. We do not knowingly collect personal information from children. If we become aware that we have inadvertently collected data from a child under 16, we will take steps to delete that information promptly.</p>
            </Section>

            <Section number="10" title="Changes to This Policy">
              <p>We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. Any updates will be posted on this page with a revised "Last updated" date. We encourage you to review this page periodically.</p>
            </Section>

            <Section number="11" title="Contact Us">
              <p>If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:</p>
              <ul>
                <li><strong>Email:</strong> <a href="mailto:contact@skaitechnology.com">contact@skaitechnology.com</a></li>
                <li><strong>Company:</strong> SKAI Technology</li>
                <li><strong>Location:</strong> Phnom Penh, Kingdom of Cambodia</li>
              </ul>
            </Section>
          </div>
        </div>
      </div>
    </>
  );
}

function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <div className="privacy-section">
      <h2 className="privacy-section-title">
        <span className="privacy-section-num">{number}.</span> {title}
      </h2>
      <div className="privacy-section-body">{children}</div>
    </div>
  );
}
