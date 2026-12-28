// app/privacy/page.tsx

import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — LeadsPilotAI",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-page-container">
      <div className="container">
        <h1>Privacy Policy for LeadsPilotAI</h1>
        <p className="last-updated">Last Updated: November 9, 2026</p>

        <p>
          LeadsPilotAI (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
          provides an AI chat assistant, &quot;Clyde,&quot; that businesses
          (&quot;Clients&quot;) embed on their websites to talk with their
          visitors (&quot;End-Users&quot;). This Privacy Policy explains what
          personal information we collect, how we use and disclose it, and the
          choices and rights you have. It covers our website
          (leadspilotai.com), our admin dashboard, and the Clyde chat widget
          (together, the &quot;Service&quot;).
        </p>

        <h2>1. Our Role</h2>
        <ul>
          <li>
            <strong>For End-User chats on a Client&apos;s website</strong>, we
            act as a <strong>service provider</strong> (sometimes called a
            &quot;processor&quot;) to that Client. We process End-User
            information only on the Client&apos;s behalf and under our{" "}
            <Link href="/dpa">Data Processing Addendum</Link>. The Client
            decides how that information is used, and the Client&apos;s own
            privacy policy also applies.
          </li>
          <li>
            <strong>For our own website visitors, prospects, and Clients</strong>{" "}
            (including people who chat with Clyde on leadspilotai.com), we are
            the business responsible for the information.
          </li>
        </ul>

        <h2>2. Chats Are Recorded</h2>
        <p>
          Before a chat starts, the Clyde widget tells you that you are talking
          with an AI assistant, not a person, and that the conversation will be
          recorded. It asks for your agreement before any message is sent. If
          you agree, we record and store the full conversation and send your
          messages to our AI provider (OpenAI) to generate replies. The business
          whose website you are on can review the conversation and any contact
          details you share. If you do not agree, simply close the chat window.
          No conversation is recorded.
        </p>

        <h2>3. Information We Collect</h2>
        <h3>A. From End-Users (on behalf of our Clients)</h3>
        <ul>
          <li>
            <strong>Chat content:</strong> the messages you send and Clyde&apos;s
            replies, with timestamps.
          </li>
          <li>
            <strong>Contact and booking details:</strong> name, email address,
            phone number, appointment time, and any notes you provide when
            booking or sharing your details in chat.
          </li>
          <li>
            <strong>Technical information:</strong> a random chat session ID,
            your browser&apos;s user-agent string, and the website the chat came
            from.
          </li>
          <li>
            <strong>Consent record:</strong> the version of the chat notice you
            agreed to and when you agreed.
          </li>
        </ul>
        <h3>B. From Clients</h3>
        <ul>
          <li>
            <strong>Account information:</strong> name, email address, company
            name, and password (stored in hashed form).
          </li>
          <li>
            <strong>Configuration data:</strong> website content, Q&amp;A pairs,
            services, pricing, and business details you provide to set up
            Clyde.
          </li>
          <li>
            <strong>Calendar connection:</strong> if you connect Google
            Calendar, we store the access tokens needed to show your
            availability and create bookings.
          </li>
          <li>
            <strong>Billing information:</strong> handled by our payment
            processor. We do not store full card numbers.
          </li>
        </ul>
        <h3>C. From Visitors to leadspilotai.com</h3>
        <ul>
          <li>
            <strong>Contact form:</strong> name, email address, and message.
          </li>
          <li>
            <strong>Chats with Clyde on our site:</strong> the same information
            listed in section 3.A.
          </li>
        </ul>
        <p>
          We do not use advertising cookies, cross-site tracking pixels, or
          session-replay tools. The chat widget uses your browser&apos;s local
          storage only to remember that you accepted the chat notice. Our
          dashboard uses local storage to keep Clients signed in.
        </p>

        <h2>4. How We Use Information</h2>
        <ul>
          <li>To run the chat, answer questions, and book appointments.</li>
          <li>
            To deliver leads, transcripts, and analytics to the Client whose
            website the chat took place on.
          </li>
          <li>
            To maintain, secure, debug, and improve the Service, including
            telling bots apart from real visitors and finding questions Clyde
            could not answer.
          </li>
          <li>To communicate with Clients and respond to inquiries.</li>
          <li>To comply with law and enforce our terms.</li>
        </ul>
        <p>
          We do not use one Client&apos;s End-User information to serve, train,
          or improve another Client&apos;s assistant. We do not build profiles
          of End-Users for anyone else. We do not use sensitive personal
          information to infer characteristics about you.
        </p>

        <h2>5. How We Disclose Information</h2>
        <p>
          <strong>
            We do not sell personal information, and we do not share it for
            cross-context behavioral advertising.
          </strong>{" "}
          We have not done so in the past 12 months. We disclose personal
          information only:
        </p>
        <ul>
          <li>
            <strong>To the Client</strong> whose website you chatted on.
          </li>
          <li>
            <strong>To service providers</strong> that help us run the Service,
            under contracts that limit their use of the data:
            <ul>
              <li>OpenAI: generating chat replies and search embeddings</li>
              <li>MongoDB Atlas: database storage</li>
              <li>Railway: backend hosting</li>
              <li>Vercel: website hosting</li>
              <li>Google: calendar bookings and email delivery</li>
              <li>Stripe: payment processing (Clients only)</li>
            </ul>
          </li>
          <li>
            <strong>For legal reasons</strong>, such as complying with a valid
            legal process or protecting rights and safety.
          </li>
          <li>
            <strong>In a business transfer</strong>, such as a merger or
            acquisition, subject to this policy.
          </li>
        </ul>

        <h2>6. How Long We Keep Information</h2>
        <ul>
          <li>
            <strong>Chat transcripts and End-User details:</strong> for as long
            as the Client&apos;s account is active, unless the Client deletes
            them sooner. We delete them within 90 days after the Client&apos;s
            account ends.
          </li>
          <li>
            <strong>Client account and configuration data:</strong> for as long
            as the account is active, and up to 90 days afterward, unless we
            must keep it longer for legal, tax, or accounting reasons.
          </li>
          <li>
            <strong>Contact form messages:</strong> for as long as needed to
            respond and follow up, and no longer than 2 years.
          </li>
        </ul>

        <h2>7. Your California Privacy Rights</h2>
        <p>
          If you are a California resident, you have the right to:
        </p>
        <ul>
          <li>
            <strong>Know</strong> what personal information we collect, use,
            and disclose, and get a copy of it.
          </li>
          <li>
            <strong>Delete</strong> personal information we collected from you.
          </li>
          <li>
            <strong>Correct</strong> inaccurate personal information.
          </li>
          <li>
            <strong>Opt out</strong> of the sale or sharing of personal
            information. We do not sell or share it.
          </li>
          <li>
            <strong>Limit</strong> the use of sensitive personal information.
            We do not use it beyond what is needed to provide the Service.
          </li>
          <li>
            <strong>Not be discriminated against</strong> for using these
            rights.
          </li>
        </ul>
        <p>
          <strong>How to make a request:</strong> email{" "}
          <a href="mailto:hello@leadspilotai.com">hello@leadspilotai.com</a>{" "}
          with the subject &quot;Privacy Request.&quot; We will verify your
          request by matching information you give us, such as the email
          address you used, with information we hold. You may use an authorized
          agent, who must provide proof that you authorized them. We respond
          within 45 days. If we need more time, we will tell you, as the law
          allows.
        </p>
        <p>
          <strong>If you chatted with Clyde on another business&apos;s
          website</strong>, that business controls your information. Please send
          your request to them. If you contact us instead, we will forward it to
          the business and help them respond.
        </p>

        <h2>8. Children</h2>
        <p>
          The Service is not directed to children under 16, and we do not
          knowingly collect their personal information. If you believe a child
          has given us personal information, contact us and we will delete it.
        </p>

        <h2>9. Data Security</h2>
        <p>
          We use administrative, technical, and physical safeguards, including
          encryption in transit and access controls, to protect personal
          information. No security measure is perfect, so we cannot guarantee
          absolute security.
        </p>

        <h2>10. Changes to This Policy</h2>
        <p>
          We will update this policy when our practices change, and at least
          once every 12 months. The &quot;Last Updated&quot; date shows when it
          last changed.
        </p>

        <h2>11. Contact Us</h2>
        <p>
          Questions about this policy or our privacy practices? Email{" "}
          <a href="mailto:hello@leadspilotai.com">hello@leadspilotai.com</a>.
        </p>
      </div>
    </main>
  );
}
