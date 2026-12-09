import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Favoured Pearls School",
  description:
    "How Favoured Pearls Schools Ltd collects, uses and protects personal information.",
};

const LAST_UPDATED = "9 December 2026";
const CONTACT_EMAIL = "favouredpearlschool@gmail.com";
const ADDRESS = "20, Ashafa Tijani, Ifako, Gbagada, Lagos State, Nigeria";

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-gray-800">
      <h1 className="mb-2 text-3xl font-bold">Privacy Policy</h1>
      <p className="mb-10 text-sm text-gray-500">Last updated: {LAST_UPDATED}</p>

      <Section title="1. Who we are">
        <p>
          This policy explains how Favoured Pearls Schools Ltd (RC 9263949)
          (&quot;Favoured Pearls School&quot;, &quot;we&quot;, &quot;us&quot;)
          collects, uses and protects personal information when you use our
          website, our WhatsApp line (including &quot;Favoured Pearls School
          Bursar&quot;) and our other communication channels.
        </p>
      </Section>

      <Section title="2. Information we collect">
        <ul className="list-disc space-y-1 pl-6">
          <li>
            Parent or guardian details: name, phone number, WhatsApp profile
            name and email address.
          </li>
          <li>
            Pupil details needed for school administration: name, class and
            admission information.
          </li>
          <li>
            Fee and payment information: amounts due, amounts paid, payment
            references and receipts. We do not store full card details.
            Card payments are handled by our payment provider.
          </li>
          <li>
            The content of messages you send us on WhatsApp or through our
            website.
          </li>
        </ul>
      </Section>

      <Section title="3. How we use your information">
        <ul className="list-disc space-y-1 pl-6">
          <li>To answer your enquiries about admissions, fees and payments.</li>
          <li>
            To send fee reminders, payment confirmations, receipts and other
            school notices you have agreed to receive.
          </li>
          <li>To keep accurate school and financial records.</li>
          <li>To meet our legal and regulatory obligations.</li>
        </ul>
        <p className="mt-3">
          Some replies on our WhatsApp line may be handled by an automated
          assistant. A member of staff reviews payments and can take over any
          conversation on request.
        </p>
      </Section>

      <Section title="4. Who we share it with">
        <p>
          We do not sell your personal information. We share it only with
          service providers who help us run the school, such as WhatsApp
          (Meta Platforms) for messaging, our payment provider for processing
          payments, and our hosting provider, or where the law requires us
          to.
        </p>
      </Section>

      <Section title="5. How long we keep it">
        <p>
          We keep personal information for as long as your child is enrolled
          and afterwards only for as long as needed for school records,
          accounting and legal requirements.
        </p>
      </Section>

      <Section title="6. Your rights">
        <p>
          Under the Nigeria Data Protection Act 2023, you may ask to access,
          correct or delete your personal information, or object to how we
          use it. You can stop WhatsApp messages from us at any time by
          replying &quot;STOP&quot; or by contacting us.
        </p>
      </Section>

      <Section title="7. Deleting your data">
        <p>
          To request deletion of your information, including your WhatsApp
          conversation history with us, email{" "}
          <a className="text-purple-700 underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>{" "}
          with the subject &quot;Data deletion request&quot; and the phone
          number you used to contact us. We will respond within 30 days.
          Records we must keep by law will be retained only for as long as
          required.
        </p>
      </Section>

      <Section title="8. Security">
        <p>
          We use reasonable technical and organisational measures to protect
          your information from loss, misuse and unauthorised access.
        </p>
      </Section>

      <Section title="9. Contact us">
        <p>Favoured Pearls Schools Ltd</p>
        <p>{ADDRESS}</p>
        <p>
          Email:{" "}
          <a className="text-purple-700 underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </Section>

      <Section title="10. Changes to this policy">
        <p>
          We may update this policy from time to time. The latest version
          will always be on this page with its date.
        </p>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      <div className="space-y-2 leading-relaxed">{children}</div>
    </section>
  );
}
