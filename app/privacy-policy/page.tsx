import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for sumeXsa.",
  alternates: { canonical: "/privacy-policy" }
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy Policy" text="How sumeXsa handles inquiry details and communication information." />
      <section className="pb-24">
        <Container className="max-w-3xl">
          <div className="rounded-5xl bg-white/78 p-8 leading-8 text-ink/70 shadow-sm">
            <p>sumeXsa collects information you submit through contact forms, including name, email, phone, company, website, service interest, and message details.</p>
            <p className="mt-5">This information is used to respond to inquiries, provide consultation, improve services, and communicate relevant updates. sumeXsa does not sell personal information.</p>
            <p className="mt-5">You may request correction or deletion of your information by contacting suman.kc0888@gmail.com.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
