import { MapPin, UtensilsCrossed, Clock3 } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    title: "Find us on the square",
    description:
      "We're located right in the heart of downtown Marianna — easy to find, easy to park, easy to love.",
  },
  {
    icon: UtensilsCrossed,
    title: "Pull up a chair",
    description:
      "Walk in for lunch or dinner, or call ahead for a table. Southern hospitality means there's always room for you.",
  },
  {
    icon: Clock3,
    title: "Stay a while",
    description:
      "Now open late Fridays and Saturdays, so you can linger over dessert and good conversation.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-cream">
      <div className="container-px mx-auto max-w-6xl py-16 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-widest text-rust">
            Visiting Us
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Three easy steps to a soulful meal.
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="fade-in-up text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-forest text-cream">
                <step.icon size={28} aria-hidden="true" />
              </div>
              <p className="mb-1 text-sm font-bold uppercase tracking-wide text-rust">
                Step {index + 1}
              </p>
              <h3 className="font-display text-xl font-bold text-charcoal">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
