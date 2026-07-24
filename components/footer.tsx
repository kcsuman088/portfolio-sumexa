import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { brand, navItems, services, socials } from "@/lib/data";
import { Container } from "@/components/ui";

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-white/72 py-12 backdrop-blur-xl">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-16 place-items-center overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image src="/sumexa-logo-cropped.png" alt="sumeXsa logo" width={60} height={38} className="h-9 w-14 object-contain" />
              </span>
              <span className="font-display text-2xl font-bold">
                sume<span className="text-3xl text-primary">X</span>sa
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ink/65">
              Premium AI marketing consulting for businesses that want smarter visibility, stronger funnels, and more booked conversations.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map((social) => (
                <Link key={social.label} href={social.href} className="rounded-full border border-primary/15 px-3 py-2 text-xs font-bold text-ink/70 hover:border-blue">
                  {social.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">Quick Links</h3>
            <div className="mt-4 grid gap-3">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm font-medium text-ink/65 hover:text-primary">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">Services</h3>
            <div className="mt-4 grid gap-3">
              {services.slice(0, 6).map((service) => (
                <Link key={service.slug} href={`/services#${service.slug}`} className="text-sm font-medium text-ink/65 hover:text-primary">
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">Contact</h3>
            <div className="mt-4 grid gap-3 text-sm text-ink/65">
              <p className="flex gap-2"><Mail className="h-4 w-4 text-primary" /> {brand.email}</p>
              <p className="flex gap-2"><Phone className="h-4 w-4 text-primary" /> {brand.phone}</p>
              <p className="flex gap-2"><MapPin className="h-4 w-4 text-primary" /> {brand.location}</p>
            </div>
            <form className="mt-5 flex gap-2">
              <input aria-label="Newsletter email" placeholder="Email address" className="focus-ring min-w-0 flex-1 rounded-full border border-primary/15 bg-white px-4 py-3 text-sm" />
              <button type="button" className="focus-ring rounded-full bg-ink px-4 py-3 text-sm font-bold text-white">Join</button>
            </form>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-primary/10 pt-6 text-sm text-ink/55 sm:flex-row">
          <p>Copyright {new Date().getFullYear()} sumeXsa. All rights reserved.</p>
          <Link href="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
        </div>
      </Container>
    </footer>
  );
}
