import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/app/contact/contact-form";
import { Container, PageHero } from "@/components/ui";
import { brand, socials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact sumeXsa for a free SEO audit, AI marketing strategy, Meta Ads, automation, or business consultation.",
  alternates: { canonical: "/contact" }
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell sumeXsa where growth feels stuck."
        text="Share your goals, current marketing challenge, and the service you want to explore. Suman will respond with the next best step."
      />
      <section className="pb-24">
        <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass rounded-5xl p-8">
            <h2 className="font-display text-3xl font-bold">Contact Information</h2>
            <div className="mt-6 grid gap-4 text-ink/70">
              <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-primary" /> {brand.email}</p>
              <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary" /> {brand.phone}</p>
              <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" /> {brand.location}</p>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {socials.map((social) => (
                <a key={social.label} href={social.href} className="rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-bold hover:border-blue">
                  {social.label}
                </a>
              ))}
            </div>
            <div className="mt-8 grid min-h-64 place-items-center rounded-4xl bg-gradient-to-br from-blueSoft to-pinkSoft text-center">
              <div>
                <MapPin className="mx-auto h-10 w-10 text-primary" />
                <p className="mt-3 font-display text-xl font-bold">Kamalpokhari, Kathmandu</p>
                <p className="mt-1 text-sm text-ink/60">Google Map placeholder</p>
              </div>
            </div>
          </div>
          <div className="rounded-5xl border border-primary/10 bg-white/82 p-6 shadow-glow sm:p-8">
            <h2 className="font-display text-3xl font-bold">Send a Message</h2>
            <p className="mt-3 text-ink/65">The service dropdown will preselect SEO Audit or Business Consultation from the CTA links.</p>
            <div className="mt-6">
              <Suspense fallback={<div className="rounded-3xl bg-blueSoft p-5 text-sm font-bold text-ink/65">Loading form...</div>}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
