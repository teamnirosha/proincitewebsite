import Link from "next/link";
import { ButtonLink, Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="surface-night grain on-ink relative overflow-hidden text-paper">
    <div aria-hidden="true" className="pointer-events-none absolute -top-10 right-4 font-display text-[clamp(10rem,32vw,28rem)] leading-none font-light text-white/[0.04] select-none">404</div>
    <Container className="relative py-24 md:py-36">
      <p className="eyebrow text-signal-on-ink">404 — Not found</p>
      <h1 className="mt-5 max-w-3xl font-display text-headline font-light">This page is <em>not in the register.</em></h1>
      <p className="mt-6 max-w-xl text-lede text-mist">
        The address may have changed, or the page has not been published yet. Try the knowledge hub, or start from one of
        these:
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/standards" variant="light">Knowledge hub</ButtonLink>
        <ButtonLink href="/services" variant="ghost-night">
          Services
        </ButtonLink>
      </div>
      <p className="mt-10 text-sm text-mist">
        Or return to the{" "}
        <Link href="/" className="text-paper underline underline-offset-4 hover:text-signal-on-ink">
          homepage
        </Link>
        .
      </p>
    </Container>
    </section>
  );
}
