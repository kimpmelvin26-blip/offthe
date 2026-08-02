import { Facebook, Instagram } from "lucide-react";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#how-it-works", label: "Order & Visit" },
  { href: "#hours", label: "Hours & Location" },
  { href: "#faq", label: "FAQ" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80">
      <div className="container-px mx-auto max-w-6xl py-12">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl font-bold text-cream">
              Off The Square Cafe
            </p>
            <p className="mt-2 text-sm">
              Simple &middot; Southern &middot; Soulful
            </p>
            <p className="mt-4 text-sm">
              Downtown Marianna, FL
              <br />
              (850) 555-1234
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="mb-3 text-sm font-semibold text-cream">Explore</p>
            <ul className="space-y-2 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-cream">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-3 text-sm font-semibold text-cream">Follow along</p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Off The Square Cafe on Facebook"
                className="rounded-full bg-cream/10 p-2 transition hover:bg-cream/20"
              >
                <Facebook size={18} aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Off The Square Cafe on Instagram"
                className="rounded-full bg-cream/10 p-2 transition hover:bg-cream/20"
              >
                <Instagram size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-cream/10 pt-6 text-xs text-cream/50">
          &copy; {new Date().getFullYear()} Off The Square Cafe. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
