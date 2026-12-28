// app/dpa/page.tsx

import Link from "next/link";

export const metadata = {
  title: "Data Processing Addendum — LeadsPilotAI",
};

export default function DataProcessingAddendumPage() {
  return (
    <main className="legal-page-container">
      <div className="container">
        <h1>Data Processing Addendum</h1>
        <p className="last-updated">Last Updated: November 9, 2026</p>

        <p>
          This Data Processing Addendum (&quot;DPA&quot;) is part of the{" "}
          <Link href="/terms">Terms of Service</Link> between LeadsPilotAI
          (&quot;we&quot; or &quot;Service Provider&quot;) and the Client using
          the Service (&quot;you&quot; or &quot;Client&quot;). It applies to
          personal information about your website visitors (&quot;End-User
          Data&quot;) that we process for you through the Service. Terms such
          as &quot;personal information,&quot; &quot;sell,&quot;
          &quot;share,&quot; &quot;business purpose,&quot; and &quot;service
          provider&quot; have the meanings given in the California Consumer
          Privacy Act, as amended, and its regulations (the &quot;CCPA&quot;).
        </p>

        <h2>1. Roles</h2>
        <p>
          You are the business that decides why and how End-User Data is
          processed. We are your service provider. You disclose End-User Data
          to us, and we collect it on your behalf, only for the business
          purposes in section 2.
        </p>

        <h2>2. Business Purposes</h2>
        <p>We process End-User Data only to:</p>
        <ul>
          <li>
            run the Clyde chat assistant on your website, including answering
            questions, qualifying leads, and booking appointments;
          </li>
          <li>
            store transcripts, leads, and bookings and make them available to
            you, including through analytics and notifications;
          </li>
          <li>
            maintain, secure, debug, and improve the quality of the Service
            provided to you; and
          </li>
          <li>comply with law.</li>
        </ul>

        <h2>3. Our Commitments</h2>
        <p>We will not:</p>
        <ul>
          <li>sell or share End-User Data;</li>
          <li>
            retain, use, or disclose End-User Data for any purpose other than
            the business purposes in section 2, or outside our direct business
            relationship with you;
          </li>
          <li>
            combine End-User Data with personal information we receive from
            other clients or sources, except as the CCPA permits; or
          </li>
          <li>
            use End-User Data to build profiles, or to train or improve another
            client&apos;s assistant.
          </li>
        </ul>
        <p>We will:</p>
        <ul>
          <li>
            comply with the CCPA and give End-User Data the same level of
            privacy protection the CCPA requires of you;
          </li>
          <li>
            tell you if we determine we can no longer meet our obligations under
            the CCPA;
          </li>
          <li>
            let you take reasonable and appropriate steps to make sure we use
            End-User Data consistently with your CCPA obligations. If we use it
            in a way that is not authorized, you may require us to stop and fix
            the problem;
          </li>
          <li>
            use reasonable security measures appropriate to the nature of the
            data; and
          </li>
          <li>
            notify you without undue delay after we learn of a security breach
            affecting End-User Data.
          </li>
        </ul>

        <h2>4. Subprocessors</h2>
        <p>
          You authorize us to use the following subprocessors to provide the
          Service. Each is bound by a written contract with data protection
          obligations at least as protective as this DPA:
        </p>
        <ul>
          <li>OpenAI: AI chat responses and embeddings</li>
          <li>MongoDB Atlas: database storage</li>
          <li>Railway: backend hosting</li>
          <li>Vercel: website and widget hosting</li>
          <li>Google: calendar bookings and email delivery</li>
        </ul>
        <p>
          We will update this list before adding or replacing a subprocessor.
          If you object on reasonable data-protection grounds, you may end the
          affected Service.
        </p>

        <h2>5. Consumer Requests</h2>
        <p>
          We will help you respond to verifiable consumer requests to know,
          delete, or correct End-User Data, using appropriate technical and
          organizational measures. If we receive a request directly, we will
          tell the consumer to contact you and will forward the request to you.
        </p>

        <h2>6. Your Responsibilities</h2>
        <p>
          You are responsible for having a lawful basis to collect End-User
          Data through the Service. This includes the notice and consent
          obligations described in section 3 of the{" "}
          <Link href="/terms">Terms of Service</Link>.
        </p>

        <h2>7. Deletion</h2>
        <p>
          You may ask us to delete End-User Data at any time. When your account
          ends, we will delete End-User Data within 90 days, unless the law
          requires us to keep it.
        </p>

        <h2>8. Contact</h2>
        <p>
          Questions about this DPA? Email{" "}
          <a href="mailto:hello@leadspilotai.com">hello@leadspilotai.com</a>.
        </p>
      </div>
    </main>
  );
}
