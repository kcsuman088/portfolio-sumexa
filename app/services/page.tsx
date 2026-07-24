import type { Metadata } from "next";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { FadeIn } from "@/components/motion";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore sumeXsa services including SEO optimization, AI marketing, Meta Ads, email marketing, graphic design, strategy, consultation, and automation.",
  alternates: { canonical: "/services" }
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="AI-enhanced marketing services built for serious growth."
        text="Choose focused execution or a connected growth system covering visibility, traffic, conversion, and automation."
      />
      <section className="pb-24">
        <Container>
          <div className="grid gap-6">
            {services.slice(0, 7).map((service, index) => (
              <FadeIn
                key={service.slug}
                delay={index * 0.04}
                className="glass scroll-mt-28 rounded-5xl p-6 sm:p-8"
              >
                <article id={service.slug} className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                  <div>
                    <service.icon className="h-10 w-10 text-primary" />
                    <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">{service.title}</h2>
                    <p className="mt-4 leading-8 text-ink/68">{service.summary}</p>
                    <ButtonLink href={`/contact?service=${service.slug}`} className="mt-6">Start With {service.title}</ButtonLink>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-4xl bg-white/72 p-5">
                      <h3 className="font-display text-xl font-bold">Benefits</h3>
                      <ul className="mt-4 grid gap-3 text-sm text-ink/68">
                        {service.benefits.map((item) => <li key={item}>• {item}</li>)}
                      </ul>
                    </div>
                    <div className="rounded-4xl bg-blueSoft p-5">
                      <h3 className="font-display text-xl font-bold">Process</h3>
                      <div className="mt-4 grid gap-3">
                        {service.process.map((item, itemIndex) => (
                          <p key={item} className="text-sm font-semibold text-ink/70">
                            <span className="mr-2 inline-grid h-6 w-6 place-items-center rounded-full bg-white text-primary">{itemIndex + 1}</span>
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
