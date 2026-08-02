import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-parchment">
      <div className="container-px mx-auto grid max-w-6xl items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div className="fade-in-up">
          <p className="mb-4 font-semibold uppercase tracking-widest text-rust">
            Simple &middot; Southern &middot; Soulful
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-charcoal sm:text-5xl lg:text-6xl">
            Taste the heart of downtown Marianna.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-charcoal/80">
            Off The Square Cafe serves up golden-fried catfish, homestyle
            sides, and hearty sandwiches in the heart of downtown Marianna.
            Join us for lunch, dinner, or our new late-night hours Fridays
            and Saturdays &mdash; warm smiles and good company guaranteed.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#menu"
              className="rounded-full bg-rust px-8 py-4 text-center text-base font-semibold text-cream shadow-soft transition hover:bg-rustDark"
            >
              View Our Menu
            </a>
            <a
              href="#hours"
              className="rounded-full border-2 border-forest px-8 py-4 text-center text-base font-semibold text-forest transition hover:bg-forest hover:text-cream"
            >
              Find Us &amp; Hours
            </a>
          </div>
        </div>

        <div className="relative fade-in-up">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=900&h=1125&fit=crop"
              alt="A plate of golden-fried catfish and homestyle sides served at Off The Square Cafe"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-forest px-6 py-4 text-cream shadow-soft sm:block">
            <p className="font-display text-2xl font-bold">Now Open Late</p>
            <p className="text-sm text-cream/80">Fridays &amp; Saturdays</p>
          </div>
        </div>
      </div>
    </section>
  );
}
