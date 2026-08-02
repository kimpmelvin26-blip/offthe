import { Fish, Sandwich, Salad, Soup, CakeSlice, Drumstick } from "lucide-react";

const items = [
  {
    icon: Fish,
    title: "Golden-Fried Catfish",
    description:
      "Our signature plate — hand-breaded and fried to order, served with two homestyle sides and hushpuppies.",
  },
  {
    icon: Drumstick,
    title: "Southern Fried Chicken",
    description:
      "Crispy, juicy, and seasoned the way Marianna likes it. A weekend favorite for good reason.",
  },
  {
    icon: Sandwich,
    title: "Hearty Sandwiches",
    description:
      "Piled-high classics on fresh-baked bread, from pulled pork to a stacked club — always made to order.",
  },
  {
    icon: Salad,
    title: "Homestyle Sides",
    description:
      "Collard greens, mac and cheese, squash casserole, and more — the kind of sides that feel like home.",
  },
  {
    icon: Soup,
    title: "Weekend Specials",
    description:
      "Rotating Saturday specials featuring seasonal favorites you won't find on the everyday menu.",
  },
  {
    icon: CakeSlice,
    title: "Made-From-Scratch Desserts",
    description:
      "Cobblers, pies, and cake by the slice — the sweet finish every Southern meal deserves.",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-parchment">
      <div className="container-px mx-auto max-w-6xl py-16 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-widest text-rust">
            On The Menu
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Comfort food, made from scratch, every day.
          </h2>
          <p className="mt-4 text-charcoal/70">
            Every plate follows our motto: Simple, Southern, Soulful. Here&apos;s
            a taste of what&apos;s waiting for you.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="fade-in-up rounded-2xl bg-cream p-6 shadow-soft transition hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-rust/10 text-rust">
                <item.icon size={24} aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-charcoal">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#hours"
            className="inline-block rounded-full bg-forest px-8 py-4 text-base font-semibold text-cream shadow-soft transition hover:bg-forestDark"
          >
            Come Taste It For Yourself
          </a>
        </div>
      </div>
    </section>
  );
}
