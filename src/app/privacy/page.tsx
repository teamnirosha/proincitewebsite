import { PageHeader } from "@/components/layout/PageShell";
import { Container, Notice } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy notice",
  description: "How Proincite Consulting handles personal information. A full privacy notice is being prepared.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Privacy", path: "/privacy" }]}
        eyebrow="Privacy"
        watermark="§"
        title={<>Privacy <em>notice</em></>}
        lede="A complete privacy notice, reviewed for applicable Indian and US requirements, will be published before enquiry handling is switched on."
      />
      <Container className="max-w-3xl py-14 md:py-20">
        <Notice title="Current status">
          <p>
            This website does not currently collect enquiry data: the contact form is a non-submitting preview, and no
            analytics or advertising cookies are set by this site in its current release. Font files are self-hosted with
            the site.
          </p>
          <p className="mt-3">
            The final notice will set out what is collected, why, the legal basis, retention, processors, international
            transfers and how to exercise your rights.
          </p>
        </Notice>
      </Container>
    </>
  );
}
