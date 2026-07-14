import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-2 text-sm font-semibold text-primary shadow-sm">
      {children}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "focus-ring group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-300",
        variant === "primary"
          ? "bg-gradient-to-r from-primary to-pinkSoft text-ink shadow-glow hover:shadow-blueGlow"
          : "border border-primary/20 bg-white/75 text-ink hover:border-blue hover:shadow-blueGlow",
        className
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36">
      <div className="absolute inset-0 -z-10 soft-grid opacity-60" />
      <Container className="text-center">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h1 className="mx-auto max-w-4xl font-display text-4xl font-bold tracking-normal text-ink sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-ink/70">{text}</p>
      </Container>
    </section>
  );
}
