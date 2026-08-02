const testimonials = [
  {
    quote:
      "The catfish is better than my grandmother's, and I'll fight anyone who disagrees. This is real Marianna comfort food.",
    name: "Delores H.",
    detail: "Regular since 2022",
  },
  {
    quote:
      "Friendly faces, generous portions, and that Friday night crowd on the square is the best part of my week.",
    name: "Marcus T.",
    detail: "Downtown Marianna resident",
  },
  {
    quote:
      "Brought my whole office here for lunch and everyone found something they loved. Fast, warm, and genuinely Southern.",
    name: "Renee A.",
    detail: "Local business owner",
  },
];

export default function SocialProof() {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-cream">
      <div className="container-px mx-auto max-w-6xl py-16 md:py-20">
        <h2 id="testimonials-heading" className="sr-only">
          What our guests say
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border border-charcoal/10 bg-parchment p-6 shadow-soft"
            >
              <blockquote className="font-display text-lg leading-relaxed text-charcoal">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-rust">
                {t.name}
                <span className="block font-normal text-charcoal/60">
                  {t.detail}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
