"use client";

import { useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#how-it-works", label: "Order & Visit" },
  { href: "#hours", label: "Hours & Location" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-charcoal/10">
      <nav
        aria-label="Primary"
        className="container-px mx-auto flex max-w-6xl items-center justify-between py-4"
      >
        <a href="#top" className="font-display text-xl font-bold text-rust">
          Off The Square <span className="text-forest">Cafe</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-charcoal/80 transition hover:text-rust"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#hours"
          className="hidden rounded-full bg-rust px-5 py-2.5 text-sm font-semibold text-cream shadow-soft transition hover:bg-rustDark md:inline-block"
        >
          Visit Us Today
        </a>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-charcoal md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-charcoal/10 bg-cream px-6 pb-6 md:hidden"
        >
          <ul className="flex flex-col gap-4 pt-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block text-base font-medium text-charcoal/80"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#hours"
                className="mt-2 inline-block rounded-full bg-rust px-5 py-2.5 text-sm font-semibold text-cream"
                onClick={() => setOpen(false)}
              >
                Visit Us Today
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
