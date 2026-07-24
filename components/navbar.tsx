"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/82 shadow-sm backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-full">
          <span className="grid h-12 w-16 place-items-center overflow-hidden rounded-2xl bg-white shadow-glow">
            <Image src="/sumexa-logo-cropped.png" alt="sumeXsa logo" width={60} height={38} className="h-9 w-14 object-contain" priority />
          </span>
          <span className="font-display text-2xl font-bold text-ink">
            sume<span className="text-3xl text-primary">X</span>sa
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-white/70 bg-white/58 p-1.5 shadow-sm backdrop-blur-xl lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "focus-ring rounded-full px-4 py-2 text-sm font-semibold text-ink/70 transition hover:bg-pinkSoft hover:text-ink",
                "aria-[current=page]:bg-pinkSoft aria-[current=page]:text-ink"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact?service=business-consultation"
          className="focus-ring hidden rounded-full bg-gradient-to-r from-primary to-pinkSoft px-5 py-3 text-sm font-bold text-ink shadow-glow transition hover:shadow-blueGlow lg:inline-flex"
        >
          Book Consultation
        </Link>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-primary/15 bg-white/75 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="mx-5 mb-4 rounded-4xl border border-primary/10 bg-white/95 p-4 shadow-glow backdrop-blur-xl lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-3xl px-4 py-3 font-semibold text-ink/75 hover:bg-pinkSoft">
                {item.label}
              </Link>
            ))}
            <Link href="/contact?service=business-consultation" className="mt-2 rounded-3xl bg-gradient-to-r from-primary to-pinkSoft px-4 py-3 text-center font-bold text-ink">
              Book Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
