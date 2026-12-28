// app/terms/page.tsx

import Link from "next/link";

export default function TermsOfServicePage() {
  return (
    <main className="legal-page-container">
      <div className="container">
        <h1>Terms of Service for LeadsPilotAI</h1>
        <p className="last-updated">Last Updated: November 9, 2026</p>

        <p>
          Please read these Terms of Service (&quot;Terms&quot;) carefully
          before using the LeadsPilotAI website and services (the
          &quot;Service&quot;) operated by LeadsPilotAI (&quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;). Your access to and use of the
          Service is conditioned upon your acceptance of and compliance with
          these Terms.
        </p>

        <h2>1. Accounts</h2>
        <p>
          When you create an account with us, you guarantee that you are above
          the age of 18 and that the information you provide is accurate,
          complete, and current. You are responsible for safeguarding your
          password.
        </p>

        <h2>2. The Service</h2>
        <p>
          LeadsPilotAI provides an AI-powered chatbot assistant
          (&quot;Clyde&quot;) that can be embedded on your website. You are
          solely responsible for the content you provide for the AI&apos;s
          training and for your interactions with your website visitors
          (&quot;End-Users&quot;). You agree to comply with all applicable laws
          regarding the data you collect from your End-Users.
        </p>
        <p>
          Clyde identifies itself to End-Users as an AI assistant, not a
          person. Before a chat begins, it shows End-Users a notice that the
          conversation is recorded and processed by AI providers, and asks for
          their consent.
        </p>

        <h2>3. Your Responsibilities for End-User Data</h2>
        <p>As a condition of using the Service, you agree to:</p>
        <ul>
          <li>
            <strong>Keep the chat notice in place.</strong> You will not remove,
            hide, change, or bypass Clyde&apos;s AI disclosure or chat-recording
            consent notice, or instruct Clyde to say it is a person.
          </li>
          <li>
            <strong>Maintain a privacy policy.</strong> Your website must have a
            privacy policy that discloses that you use a third-party AI chat
            assistant, that chats are recorded and stored, and how you use that
            information. You will give us its URL so the widget can link to it.
          </li>
          <li>
            <strong>Comply with the law.</strong> You are responsible for
            complying with privacy, wiretapping, consumer-protection, and
            marketing laws that apply to your use of the Service. Examples
            include the California Consumer Privacy Act, the California
            Invasion of Privacy Act, and the Telephone Consumer Protection Act,
            including any consent needed before you call or text leads.
          </li>
          <li>
            <strong>Avoid sensitive data.</strong> You will not configure Clyde
            to ask for sensitive information, such as health, financial account,
            government ID, or precise location information, unless we agree in
            writing.
          </li>
        </ul>

        <h2>4. Data Processing</h2>
        <p>
          We process End-User personal information as your service provider,
          only on your behalf and as described in our{" "}
          <Link href="/dpa">Data Processing Addendum</Link>, which is part of
          these Terms. We do not sell or share End-User information. We do not
          use one client&apos;s End-User information for any other client. Our{" "}
          <Link href="/privacy">Privacy Policy</Link> describes how we handle
          personal information.
        </p>

        <h2>5. Subscriptions and Payment</h2>
        <p>
          Some parts of the Service are billed on a subscription basis. You will
          be billed in advance on a recurring basis (e.g., monthly).
          Subscriptions automatically renew unless canceled. We use a
          third-party payment processor (Stripe) to handle all payments.
        </p>

        <h2>6. Lifetime Charter Offer</h2>
        <p>
          Our &quot;Lifetime Charter&quot; plan is a one-time fee for lifetime
          access to the features defined in the &quot;Pro&quot; plan at the
          time of purchase. This offer is subject to a recurring monthly
          maintenance and API fee to cover ongoing operational costs.
          &quot;Lifetime&quot; refers to the lifetime of the LeadsPilotAI
          product.
        </p>

        <h2>7. Indemnification</h2>
        <p>
          You will defend, indemnify, and hold harmless LeadsPilotAI and its
          directors and employees from any claims, damages, losses, and expenses
          (including reasonable attorneys&apos; fees) that arise from (a) your
          breach of Section 3, (b) the content or instructions you provide for
          Clyde, or (c) your use of End-User information, other than our own
          breach of the Data Processing Addendum.
        </p>

        <h2>8. Limitation of Liability</h2>
        <p>
          In no event shall LeadsPilotAI, nor its directors or employees, be
          liable for any indirect, incidental, special, consequential, or
          punitive damages, including loss of profits or data, resulting from
          your use of the Service.
        </p>

        <h2>9. Changes to Terms</h2>
        <p>
          We reserve the right to modify or replace these Terms at any time. We
          will provide at least 30 days&apos; notice prior to any new terms
          taking effect.
        </p>

        <h2>10. Contact Us</h2>
        <p>
          If you have any questions about these Terms, please contact us at:{" "}
          <strong>hello@leadspilotai.com</strong>
        </p>
      </div>
    </main>
  );
}
