import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PageShell } from "@/components/site/Layout";

const BASE_URL = "https://radhvanorigins.com";
const TITLE = "Privacy Policy | Radhvan Origins";
const DESC =
  "How Radhvan Origins collects, uses and protects your personal information when you visit radhvanorigins.com, send an inquiry or contact us.";
const EFFECTIVE_DATE = "15 December 2026";
const CONTACT_EMAIL = "info@radhvanorigins.com";

export const Route = createFileRoute("/privacy-policy")({
  component: PrivacyPolicyPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}/privacy-policy` },
      { property: "og:image", content: `${BASE_URL}/og-image.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Radhvan Origins" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: `${BASE_URL}/og-image.png` },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/privacy-policy` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              name: TITLE,
              description: DESC,
              url: `${BASE_URL}/privacy-policy`,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Privacy Policy",
                  item: `${BASE_URL}/privacy-policy`,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl text-bark lg:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6 marker:text-ember">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function PrivacyPolicyPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-6 py-20 lg:py-28">
        <p className="text-[0.68rem] font-bold tracking-[0.18em] text-ember uppercase">
          Legal
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-bark lg:text-5xl">
          Privacy <span className="italic text-ember">Policy</span>
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Effective date: {EFFECTIVE_DATE}
        </p>

        <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            Radhvan Origins (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is based in
            Jaipur, Rajasthan, India. This policy explains what personal information we collect
            through radhvanorigins.com, why we collect it, and the choices you have. By using
            this website you agree to the practices described here.
          </p>
        </div>

        <Section title="1. Information we collect">
          <p>
            <strong className="text-bark">Information you give us.</strong> When you fill in an
            inquiry or training form, subscribe to our newsletter, or contact us, we may collect:
          </p>
          <List
            items={[
              "your name",
              "your mobile / WhatsApp number",
              "your email address (where you provide it)",
              "your city or state",
              "details about your requirement, such as area of interest, budget, timeline and your message",
            ]}
          />
          <p>
            If you email or message us on WhatsApp directly, we receive the details you choose to
            share in that conversation, including your phone number or email address.
          </p>
          <p>
            <strong className="text-bark">Information collected automatically.</strong> When you
            browse the site, we and our analytics providers may collect technical information such
            as your IP address, browser and device type, pages visited, time spent, referring page
            and approximate location.
          </p>
        </Section>

        <Section title="2. How we use your information">
          <List
            items={[
              "to respond to your inquiries about training, setup guidance, research collaboration and products",
              "to contact you about the training batch or service you asked about",
              "to send our newsletter, if you subscribed to it",
              "to understand how the site is used and improve its content and performance",
              "to measure the effectiveness of our outreach and advertising",
              "to keep the site secure and comply with applicable law",
            ]}
          />
          <p>
            We do not sell your personal information. We do not use it for any purpose that is
            unrelated to the above without asking for your consent first.
          </p>
        </Section>

        <Section title="3. Cookies, analytics and advertising tools">
          <p>This website uses the following third-party tools, which may set cookies or similar identifiers:</p>
          <List
            items={[
              "Google Tag Manager, which loads and manages our measurement tags",
              "Google Analytics 4, which reports on how visitors use the site",
              "Meta Pixel, which helps us measure the results of our Meta (Facebook / Instagram) campaigns",
            ]}
          />
          <p>
            These providers process data under their own privacy policies. You can block or delete
            cookies in your browser settings, use your browser&rsquo;s privacy controls, or install
            Google&rsquo;s Analytics opt-out browser add-on. Blocking cookies may affect how parts
            of the site work.
          </p>
        </Section>

        <Section title="4. Who we share information with">
          <p>We share information only where needed to run the website and respond to you:</p>
          <List
            items={[
              "Google (Google Sheets and Google Apps Script), where inquiry form submissions are stored for our team to follow up",
              "Google and Meta, for the analytics and advertising tools described above",
              "our website hosting and infrastructure providers",
              "WhatsApp (Meta), if you choose to contact us on WhatsApp",
              "authorities or courts, where we are legally required to do so",
            ]}
          />
          <p>
            These providers may process data on servers outside India. We choose reputable
            providers, but we do not control their systems.
          </p>
        </Section>

        <Section title="5. How long we keep your information">
          <p>
            We keep inquiry details for as long as needed to handle your request and any follow-up
            about training or services, and afterwards only for as long as there is a genuine
            business or legal reason. Newsletter details are kept until you unsubscribe. You can
            ask us to delete your information at any time (see section 7).
          </p>
        </Section>

        <Section title="6. Security">
          <p>
            We take reasonable steps to protect your information, including limiting access to our
            inquiry records to authorised team members. No method of transmission over the internet
            or electronic storage is completely secure, so we cannot guarantee absolute security.
          </p>
        </Section>

        <Section title="7. Your rights and choices">
          <p>Under applicable Indian law, including the Digital Personal Data Protection Act, 2023, you may:</p>
          <List
            items={[
              "ask what personal information we hold about you",
              "ask us to correct or update inaccurate information",
              "ask us to delete your information",
              "withdraw your consent to our use of your information",
              "unsubscribe from our newsletter using the link in any email",
            ]}
          />
          <p>
            To make a request or raise a concern, write to us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-ember underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
            . We will respond within a reasonable time.
          </p>
        </Section>

        <Section title="8. Children">
          <p>
            This website is not directed at children under 18, and we do not knowingly collect
            personal information from them. If you believe a child has given us their information,
            please contact us and we will delete it.
          </p>
        </Section>

        <Section title="9. Links to other websites">
          <p>
            The site may link to third-party websites, such as WhatsApp or research publications.
            We are not responsible for their content or privacy practices, so please read their
            policies before sharing information with them.
          </p>
        </Section>

        <Section title="10. Educational content">
          <p>
            Content on this website is for education only and is not medical advice. Please do not
            send us confidential medical information through our forms or messages.
          </p>
        </Section>

        <Section title="11. Changes to this policy">
          <p>
            We may update this policy from time to time. The effective date at the top of this page
            shows when it was last revised. Continued use of the website after a change means you
            accept the updated policy.
          </p>
        </Section>

        <Section title="12. Contact us">
          <p>
            Radhvan Origins, Jaipur, Rajasthan, India
            <br />
            Email:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-ember underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
          </p>
          <p>
            You can also reach us from our{" "}
            <Link to="/contact" className="text-ember underline underline-offset-4">
              contact page
            </Link>
            .
          </p>
        </Section>
      </article>
    </PageShell>
  );
}
