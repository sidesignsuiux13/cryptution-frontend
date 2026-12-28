import { createFileRoute } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { LegalPage } from "@/components/landing/LegalPage";

function TermsPage() {
  return (
    <LegalPage eyebrow="08. Legal" title="Terms &" highlight="Conditions" updated="June 9, 2026">
      <p>These terms govern your use of CrypTution's website, products, and services. By creating an account or using our services, you agree to be bound by them.</p>
      <h2>Eligibility</h2>
      <p>You must be at least 18 years old to use CrypTution. By using the platform, you represent that you meet this requirement.</p>
      <h2>Account responsibility</h2>
      <p>You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.</p>
      <h2>Acceptable use</h2>
      <ul>
        <li>Do not misuse the platform or attempt to disrupt its operation.</li>
        <li>Do not reproduce, resell, or redistribute our content without written permission.</li>
        <li>Do not use the platform for unlawful activity.</li>
      </ul>
      <h2>Intellectual property</h2>
      <p>All content on CrypTution, including research, courses, AI outputs, and branding, is owned by CrypTution or its licensors and protected by applicable law.</p>
      <h2>Payments and refunds</h2>
      <p>Where applicable, fees are payable in advance. Refund eligibility depends on the specific product and is disclosed at purchase.</p>
      <h2>Limitation of liability</h2>
      <p>To the maximum extent permitted by law | CrypTution is not liable for indirect, incidental, or consequential damages arising from your use of the platform.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. Disputes are subject to the exclusive jurisdiction of the courts of Mumbai.</p>
      <h2>Contact</h2>
      <p>Questions? Email legal@cryptution.com.</p>
    </LegalPage>
  );
}

export const Route = createFileRoute("/legal/terms")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/legal/terms");
    return {
      meta: [
        { title: "Terms & Conditions | CrypTution" },
        { name: "description", content: "The terms that govern your use of CrypTution's website, products, and services." },
        { property: "og:title", content: "Terms & Conditions | CrypTution" },
        { property: "og:description", content: "The terms that govern your use of CrypTution's website, products, and services." },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: TermsPage,
});