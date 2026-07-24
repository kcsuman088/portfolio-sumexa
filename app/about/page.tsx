import type { Metadata } from "next";
import Image from "next/image";
import { BarChart3, BrainCircuit, CheckCircle2, Lightbulb, Rocket, Search, Sparkles, Target, Workflow } from "lucide-react";
import { FadeIn, Floating } from "@/components/motion";
import { ButtonLink, Container, PageHero, SectionLabel } from "@/components/ui";
import { brand } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Suman KC",
  description: "Meet Suman KC, AI Marketing Expert and Marketing Consultant behind sumeXsa in Kathmandu, Nepal.",
  alternates: { canonical: "/about" }
};

const timeline = [
  { year: "2019", title: "Marketing foundation", text: "Started building hands-on experience across content, design, SEO, and digital campaigns." },
  { year: "2021", title: "Performance focus", text: "Shifted deeper into funnels, paid ads, analytics, and measurable acquisition strategy." },
  { year: "2024", title: "AI acceleration", text: "Integrated AI workflows into research, creative testing, automation, and campaign optimization." },
  { year: "Now", title: "sumeXsa", text: "Helping businesses turn scattered marketing into clear, conversion-focused growth systems." }
];

const skills = ["SEO Strategy", "AI Workflows", "Meta Ads", "Automation", "Conversion Funnels", "Marketing Consulting", "Creative Direction", "Analytics"];

const founderStats = [
  { value: "100+", label: "Projects Guided" },
  { value: "5+", label: "Years Experience" },
  { value: "AI", label: "Powered Systems" }
];

const principles = [
  {
    icon: Search,
    title: "Find demand",
    text: "Research search intent, audience pain points, and buyer questions before building campaigns."
  },
  {
    icon: Target,
    title: "Shape the offer",
    text: "Clarify positioning, message, and funnel flow so prospects understand the next step quickly."
  },
  {
    icon: Workflow,
    title: "Automate momentum",
    text: "Use AI and workflow systems to reduce manual work and keep follow-up consistent."
  },
  {
    icon: BarChart3,
    title: "Measure growth",
    text: "Track the signals that matter: rankings, leads, booked calls, conversion quality, and ROI."
  }
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`${brand.owner} builds marketing systems where creativity meets AI.`}
        text="sumeXsa exists for businesses that want modern strategy, clearer execution, and better decisions without drowning in marketing noise."
      />
      <section className="pb-24">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <FadeIn className="relative">
            <div className="relative overflow-hidden rounded-5xl bg-gradient-to-br from-pinkSoft via-white to-blueSoft p-5 shadow-glow sm:p-8">
              <div className="absolute left-8 top-8 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
              <div className="absolute bottom-10 right-8 h-40 w-40 rounded-full bg-blue/45 blur-3xl" />

              <div className="relative mx-auto max-w-md">
                <div className="relative min-h-[540px] overflow-hidden rounded-[2rem] border border-white bg-white/62 shadow-blueGlow">
                  <div className="absolute inset-x-8 bottom-8 h-56 rounded-full bg-gradient-to-t from-primary/25 to-transparent blur-2xl" />
                  <div className="absolute left-5 right-5 top-5 rounded-[1.6rem] border border-white/80 bg-white/60 p-4 backdrop-blur-xl">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">Founder Spotlight</p>
                    <h2 className="mt-1 font-display text-2xl font-bold">{brand.owner}</h2>
                    <p className="mt-1 text-sm font-semibold text-ink/60">{brand.role}</p>
                  </div>
                  <Image
                    src="/Suman.png"
                    alt="Suman KC, AI Marketing Expert"
                    width={397}
                    height={909}
                    priority
                    className="absolute bottom-0 left-1/2 h-[88%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-2xl"
                  />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {founderStats.map((stat) => (
                    <div key={stat.label} className="rounded-3xl bg-white/82 p-4 text-center shadow-sm backdrop-blur-xl">
                      <p className="font-display text-2xl font-bold text-primary">{stat.value}</p>
                      <p className="mt-1 text-xs font-semibold text-ink/58">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Floating className="absolute right-2 top-24 rounded-3xl bg-white/90 px-4 py-3 text-sm font-bold shadow-sm">AI Strategy</Floating>
              <Floating delay={0.5} className="absolute bottom-36 left-1 rounded-3xl bg-white/90 px-4 py-3 text-sm font-bold shadow-sm">SEO Growth</Floating>
              <Floating delay={0.9} className="absolute right-5 bottom-24 rounded-3xl bg-white/90 px-4 py-3 text-sm font-bold shadow-sm">Meta Ads</Floating>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <SectionLabel>Mission & Vision</SectionLabel>
            <h2 className="font-display text-4xl font-bold">Make high-performance marketing feel clear, creative, and manageable.</h2>
            <p className="mt-5 leading-8 text-ink/68">
              The mission is to help businesses grow with practical AI-powered marketing: better search visibility, stronger ads, sharper offers, and smarter automation. The vision is a future where every ambitious business can access premium marketing intelligence without the complexity of a large agency.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: BrainCircuit, label: "AI Strategy" },
                { icon: Rocket, label: "Execution" },
                { icon: Sparkles, label: "Creative Growth" }
              ].map((item) => (
                <div key={item.label} className="rounded-4xl bg-white/75 p-5 text-center shadow-sm">
                  <item.icon className="mx-auto h-8 w-8 text-primary" />
                  <p className="mt-3 font-bold">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-4xl border border-primary/10 bg-white/72 p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-blue text-white">
                  <Lightbulb className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold">The way Suman works</h3>
                  <p className="mt-3 leading-7 text-ink/66">
                    Every recommendation is built around one question: what will help this business earn more qualified attention and convert it with less confusion?
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
      <section className="pb-24">
        <Container>
          <FadeIn className="text-center">
            <SectionLabel>Working Method</SectionLabel>
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold sm:text-5xl">A practical growth system, designed around your real business.</h2>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => (
              <FadeIn
                key={item.title}
                delay={index * 0.05}
                className="group rounded-4xl border border-primary/10 bg-white/76 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-blueGlow"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-pinkSoft to-blueSoft transition group-hover:scale-110">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/64">{item.text}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
      <section className="pb-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <FadeIn>
              <SectionLabel>Skills</SectionLabel>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span key={skill} className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-3 text-sm font-bold text-ink/70 transition hover:border-blue hover:shadow-blueGlow">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-8 rounded-5xl bg-gradient-to-br from-primary to-blue p-8 text-white shadow-glow">
                <h2 className="font-display text-3xl font-bold">Want Suman to review your growth plan?</h2>
                <p className="mt-3 leading-7 text-white/82">Book a focused consultation and leave with clearer priorities for traffic, leads, automation, and conversion.</p>
                <ButtonLink href="/contact?service=business-consultation" className="mt-6 bg-white text-ink">Book Consultation</ButtonLink>
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <SectionLabel>Journey</SectionLabel>
              <div className="grid gap-4">
                {timeline.map((item) => (
                  <div key={item.year} className="rounded-4xl border border-primary/10 bg-white/75 p-5">
                    <p className="font-display text-2xl font-bold text-primary">{item.year}</p>
                    <h3 className="mt-1 font-display text-xl font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-ink/65">{item.text}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}
