import Link from "next/link";
import { ArrowRight, BarChart3, Bot, LineChart, Search, Target } from "lucide-react";
import { FadeIn, Floating } from "@/components/motion";
import { ButtonLink, Container, SectionLabel } from "@/components/ui";
import { problems, services, stats, whyChoose } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <div className="absolute inset-0 -z-10 soft-grid opacity-70" />
        <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <FadeIn>
            <SectionLabel>AI Marketing Expert in Kathmandu</SectionLabel>
            <h1 className="font-display text-5xl font-bold tracking-normal text-ink sm:text-6xl lg:text-7xl">
              Turn quiet traffic into <span className="gradient-text">customers with AI-led marketing.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">
              sumeXsa helps ambitious businesses grow with SEO, Meta Ads, automation, and conversion strategy built for measurable demand.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact?service=business-consultation">Book Consultation</ButtonLink>
              <ButtonLink href="/contact?service=seo-audit" variant="secondary">Free SEO Audit</ButtonLink>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="relative">
            <div className="relative mx-auto aspect-square max-w-[560px] rounded-5xl border border-white/70 bg-white/60 p-5 shadow-glow backdrop-blur-xl">
              <div className="absolute inset-6 rounded-5xl bg-gradient-to-br from-pinkSoft via-white to-blueSoft" />
              <div className="relative grid h-full place-items-center overflow-hidden rounded-5xl">
                <div className="absolute h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
                <div className="relative w-[78%] rounded-[2rem] border border-white bg-white/78 p-6 shadow-blueGlow">
                  <div className="mx-auto grid h-28 w-28 place-items-center rounded-[2rem] bg-gradient-to-br from-primary to-blue text-white shadow-glow">
                    <Bot className="h-16 w-16" />
                  </div>
                  <div className="mt-6 grid gap-3">
                    <div className="h-4 rounded-full bg-primary/20" />
                    <div className="h-4 w-4/5 rounded-full bg-blue/45" />
                    <div className="grid grid-cols-3 gap-3 pt-3">
                      {[Search, Target, LineChart].map((Icon, index) => (
                        <div key={index} className="grid aspect-square place-items-center rounded-3xl bg-white shadow-sm">
                          <Icon className="h-7 w-7 text-primary" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {["SEO", "AI", "Ads", "Analytics", "Growth"].map((item, index) => (
                <Floating
                  key={item}
                  delay={index * 0.35}
                  className={`absolute rounded-2xl border border-white bg-white/82 px-4 py-2 text-sm font-bold text-ink shadow-sm ${
                    ["left-0 top-12", "right-0 top-20", "bottom-20 left-2", "bottom-8 right-10", "left-1/2 top-2 -translate-x-1/2"][index]
                  }`}
                >
                  {item}
                </Floating>
              ))}
            </div>
          </FadeIn>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <div className="grid gap-4 rounded-5xl border border-primary/10 bg-white/70 p-4 shadow-sm backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <FadeIn key={stat.label} delay={index * 0.06} className="rounded-4xl bg-gradient-to-br from-white to-pinkSoft/60 p-6 text-center">
                <div className="font-display text-4xl font-bold text-primary">{stat.value}</div>
                <div className="mt-2 text-sm font-semibold text-ink/65">{stat.label}</div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <FadeIn className="max-w-3xl">
            <SectionLabel>Problems & Solutions</SectionLabel>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Growth gets easier when the real blockers are fixed first.</h2>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {problems.map((item, index) => (
              <FadeIn key={item.problem} delay={index * 0.07} className="glass rounded-4xl p-6">
                <p className="text-sm font-bold uppercase tracking-wider text-primary">Problem</p>
                <h3 className="mt-2 font-display text-2xl font-bold">{item.problem}</h3>
                <p className="mt-5 text-sm font-bold uppercase tracking-wider text-blue">Solution</p>
                <p className="mt-2 leading-7 text-ink/70">{item.solution}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <FadeIn>
              <SectionLabel>Services</SectionLabel>
              <h2 className="max-w-2xl font-display text-4xl font-bold sm:text-5xl">Everything your growth system needs.</h2>
            </FadeIn>
            <ButtonLink href="/services" variant="secondary">View Services</ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 7).map((service, index) => (
              <FadeIn key={service.slug} delay={index * 0.04} className="group rounded-4xl border border-primary/10 bg-white/72 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-blueGlow">
                <service.icon className="h-9 w-9 text-primary" />
                <h3 className="mt-5 font-display text-2xl font-bold">{service.title}</h3>
                <p className="mt-3 min-h-20 leading-7 text-ink/65">{service.summary}</p>
                <Link href={`/services#${service.slug}`} className="mt-5 inline-flex items-center gap-2 font-bold text-primary">
                  Read More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <FadeIn className="text-center">
            <SectionLabel>Why Choose sumeXsa</SectionLabel>
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold sm:text-5xl">Premium thinking, practical execution, visible momentum.</h2>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.05} className="rounded-4xl bg-gradient-to-br from-white to-blueSoft p-6">
                <item.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-ink/65">{item.text}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24 pt-10">
        <Container>
          <div className="grid gap-5 lg:grid-cols-2">
            <FadeIn className="rounded-5xl bg-gradient-to-br from-primary to-secondary p-8 text-white shadow-glow sm:p-10">
              <Search className="h-10 w-10" />
              <h2 className="mt-6 font-display text-3xl font-bold">Get Your FREE SEO Audit</h2>
              <p className="mt-4 leading-7 text-white/82">Find out what&apos;s stopping your website from ranking on Google and where your fastest wins are hiding.</p>
              <ButtonLink href="/contact?service=seo-audit" className="mt-7 bg-white text-ink">Get Free SEO Audit</ButtonLink>
            </FadeIn>
            <FadeIn delay={0.08} className="rounded-5xl bg-gradient-to-br from-blue to-blueSoft p-8 text-ink shadow-blueGlow sm:p-10">
              <BarChart3 className="h-10 w-10 text-primary" />
              <h2 className="mt-6 font-display text-3xl font-bold">Book Business Consultation</h2>
              <p className="mt-4 leading-7 text-ink/70">Let&apos;s discuss your business growth strategy and map the next moves for more leads, sales, and clarity.</p>
              <ButtonLink href="/contact?service=business-consultation" className="mt-7">Book Consultation</ButtonLink>
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}
