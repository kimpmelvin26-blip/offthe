export default function FinalCTA() {
  return (
    <section className="bg-rust">
      <div className="container-px mx-auto max-w-4xl py-16 text-center text-cream md:py-20">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Pull up a chair. We&apos;ll save you a seat.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/90">
          Join us on the square for a plate that feels like home. Simple,
          Southern, Soulful &mdash; that&apos;s the Off The Square promise.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="tel:+18505551234"
            className="rounded-full bg-cream px-8 py-4 text-base font-semibold text-rust shadow-soft transition hover:bg-cream/90"
          >
            Call (850) 555-1234
          </a>
          <a
            href="#hours"
            className="rounded-full border-2 border-cream px-8 py-4 text-base font-semibold text-cream transition hover:bg-cream hover:text-rust"
          >
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
