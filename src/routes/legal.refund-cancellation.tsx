import { createFileRoute } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { LegalPage } from "@/components/landing/LegalPage";

function RefundCancellationPage() {
  return (
    <LegalPage
      eyebrow="08. Legal"
      title="Refund & Cancellation"
      highlight="Policy"
      updated="August 5, 2026"
    >
      <h2>1. Introduction</h2>
      <p>
        This Refund &amp; Cancellation Policy (&quot;Policy&quot;) sets out the terms governing the
        payment, cancellation and refund of fees paid for Programmes, subscriptions, certifications
        and other Services made available through the Cryptution platform (&quot;Platform&quot;).
        This Policy forms an integral part of the Terms of Use and should be read together with the
        Privacy Policy and such other policies as may be made available on the Platform.
      </p>

      <h2>2. Payment Collection</h2>
      <p>
        Certain Programmes or Services available through the Platform may be offered or delivered in
        collaboration with Strategic Partners. Accordingly, payments for such Programmes or Services
        may be collected either by the Company or by an authorised Strategic Partner or Payment
        Partner, as disclosed at the time of enrolment or purchase. The commercial arrangement
        between the Company and its Strategic Partners shall not affect the rights available to
        Users under this Policy.
      </p>

      <h2>3. Payment Confirmation</h2>
      <p>
        Access to any paid Programme, certification, subscription or Service shall be granted only
        upon successful confirmation of payment. The Company reserves the right to suspend or
        withhold access where payment is unsuccessful, reversed, disputed or otherwise not received.
      </p>

      <h2>4. Cancellation by the User</h2>
      <p>
        Unless expressly stated otherwise for a particular Programme, purchases made through the
        Platform shall be final. A User may cancel a purchase only where:
      </p>
      <ol>
        <li>cancellation is expressly permitted under the applicable Programme terms;</li>
        <li>the Programme has not yet commenced or been accessed; or</li>
        <li>Applicable Law requires cancellation rights to be provided.</li>
      </ol>

      <h2>5. Refund Eligibility</h2>
      <p>Refunds shall be considered only in the following circumstances:</p>
      <ol>
        <li>duplicate or erroneous payments;</li>
        <li>
          payment successfully processed but Programme access could not be provided due to a
          technical failure attributable to the Company;
        </li>
        <li>cancellation of a Programme by the Company or the relevant Strategic Partner;</li>
        <li>refunds expressly provided under the applicable Programme terms; or</li>
        <li>
          such other circumstances as the Company may determine in its sole discretion or where
          required under Applicable Law.
        </li>
      </ol>

      <h2>6. Non-Refundable Payments</h2>
      <p>
        Unless otherwise required under Applicable Law, no refund shall ordinarily be available
        where:
      </p>
      <ol>
        <li>the User has accessed or commenced the Programme;</li>
        <li>any certification examination has been attempted;</li>
        <li>digital educational content has been accessed or downloaded;</li>
        <li>a subscription period has commenced;</li>
        <li>the User is suspended or terminated for breach of the Terms of Use; or</li>
        <li>
          the refund request arises from a change in personal preference or circumstances.
        </li>
      </ol>

      <h2>7. Refund Process</h2>
      <p>
        Eligible refund requests shall be submitted through the Platform or such other channel as
        may be notified by the Company. Refunds shall ordinarily be processed by the entity that
        collected the applicable payment unless otherwise communicated to the User. Where payments
        have been collected by a Strategic Partner or Payment Partner, the Company shall use
        reasonable efforts to facilitate the processing of eligible refunds in accordance with this
        Policy.
      </p>

      <h2>8. Refund Timeline</h2>
      <p>
        Where a refund is approved, it shall ordinarily be processed within 15 Business Days,
        subject to the payment method, banking channels and the policies of the relevant payment
        service provider. The Company shall not be responsible for delays attributable to banks,
        payment gateways or other third-party financial institutions.
      </p>

      <h2>9. Promotional Benefits</h2>
      <p>
        Any promotional credits, scholarships, vouchers, discounts, trading fee benefits or other
        incentives provided in connection with a Programme shall be governed by the applicable
        promotional terms. Unless expressly stated otherwise:
      </p>
      <ol>
        <li>such benefits shall have no cash value;</li>
        <li>shall not be transferable;</li>
        <li>shall not be refundable; and</li>
        <li>
          may be modified, withdrawn or cancelled in accordance with the applicable promotional
          terms.
        </li>
      </ol>
      <p>
        Where a refund is processed, the Company reserves the right to withdraw or reverse any
        associated promotional benefit.
      </p>

      <h2>10. Chargebacks</h2>
      <p>
        Users shall not initiate a chargeback or payment dispute without first contacting the
        Company to seek resolution. Where a chargeback is initiated in relation to a valid payment,
        the Company reserves the right to suspend access to the relevant Programme, subscription or
        Account pending resolution of the dispute.
      </p>

      <h2>11. Modification of This Policy</h2>
      <p>
        The Company reserves the right to amend or update this Policy from time to time. Any revised
        Policy shall become effective from the date specified on the Platform.
      </p>

      <h2>12. Contact Us</h2>
      <p>
        For any queries relating to cancellations or refunds, Users may contact:
      </p>
      <p>
        <strong>Support Team</strong>
        <br />
        <strong>Email:</strong> support@cryptution.com
      </p>

      <h2>13. Certifications and Educational Records</h2>
      <p>
        Refund of any Programme fee shall not affect the validity, suspension, withdrawal or
        cancellation of any certification, badge, assessment result or educational record, which
        shall continue to be governed by the Terms of Use, Certification Policy and other applicable
        policies of the Platform. Similarly, cancellation of a certification or educational record
        shall not automatically entitle a User to any refund unless expressly provided under this
        Policy or required under Applicable Law.
      </p>
    </LegalPage>
  );
}

export const Route = createFileRoute("/legal/refund-cancellation")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/legal/refund-cancellation");
    return {
      meta: [
        { title: "Refund & Cancellation Policy | CrypTution" },
        {
          name: "description",
          content:
            "Terms governing payment, cancellation, and refunds for Cryptution programmes, subscriptions, and certifications.",
        },
        { property: "og:title", content: "Refund & Cancellation Policy | CrypTution" },
        {
          property: "og:description",
          content:
            "Terms governing payment, cancellation, and refunds for Cryptution programmes, subscriptions, and certifications.",
        },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: RefundCancellationPage,
});
