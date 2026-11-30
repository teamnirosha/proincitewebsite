import Link from "next/link";
import { PageHeader } from "@/components/layout/PageShell";
import { Container, Notice } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";
import { CONTACT } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Notice and Personal Data Handling",
  description:
    "What the Proincite Consulting website collects through its enquiry form, how those details are stored and used, and what the full privacy notice will cover.",
  path: "/privacy",
});

const COLLECTED = [
  "Your name, work email address and organization",
  "Your role and timeline, if you choose to give them",
  "Where you are based, the areas you are interested in and your message",
  "Your confirmation that we may use these details to respond",
  "The time of submission and the page of this site the form was sent from",
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Privacy", path: "/privacy" }]}
        eyebrow="Privacy"
        watermark="§"
        title={<>Privacy <em>notice</em></>}
        lede="How this website handles the details you share with us. A complete notice, reviewed for applicable Indian and US requirements, is being prepared."
      />
      <Container className="prose-editorial max-w-3xl py-14 md:py-20">
        <section>
          <h2>What the enquiry form collects</h2>
          <p>
            When you send an enquiry through the <Link href="/contact">contact form</Link>, we store the following so that
            we can respond to it:
          </p>
          <ul>
            {COLLECTED.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p>
            We do not store your IP address with your enquiry. To limit automated abuse, the site briefly counts requests in
            server memory; that count is not saved.
          </p>
        </section>

        <section>
          <h2>How it is stored and used</h2>
          <p>
            Enquiries are stored in a database hosted by our infrastructure provider, Supabase. Only authorized Proincite
            administrators can view them, through a password-protected administration area. We use your details only to
            respond to your enquiry and to scope any work you ask us about.
          </p>
        </section>

        <section>
          <h2>Cookies and third-party services</h2>
          <p>
            This site sets no analytics or advertising cookies, and its font files are hosted with the site. If you choose to
            message us on WhatsApp, that conversation takes place on WhatsApp and is governed by WhatsApp&rsquo;s own terms
            and privacy policy.
          </p>
        </section>

        <section>
          <h2>Questions or requests</h2>
          <p>
            To ask about, correct or remove an enquiry you have sent, call us on{" "}
            <a href={CONTACT.telHref}>{CONTACT.phoneDisplay}</a> or send a message through the{" "}
            <Link href="/contact">contact form</Link>.
          </p>
        </section>

        <div className="not-prose mt-12">
          <Notice title="Full notice in preparation">
            <p>
              The complete privacy notice will set out the legal basis for processing, how long enquiries are kept, the
              processors involved, international transfers and how to exercise your rights.
            </p>
          </Notice>
        </div>
      </Container>
    </>
  );
}
