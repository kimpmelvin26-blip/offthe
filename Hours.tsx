import { Clock, MapPin, Phone } from "lucide-react";

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday – Thursday", time: "11:00 AM – 8:00 PM" },
  { day: "Friday – Saturday", time: "11:00 AM – 10:00 PM" },
  { day: "Sunday", time: "11:00 AM – 3:00 PM" },
];

export default function Hours() {
  return (
    <section id="hours" className="bg-forest text-cream">
      <div className="container-px mx-auto grid max-w-6xl gap-12 py-16 md:grid-cols-2 md:py-20">
        <div className="fade-in-up">
          <p className="font-semibold uppercase tracking-widest text-gold">
            Hours &amp; Location
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            We&apos;d love to see you.
          </h2>

          <dl className="mt-8 space-y-3">
            {hours.map((h) => (
              <div
                key={h.day}
                className="flex items-center justify-between border-b border-cream/15 pb-3"
              >
                <dt className="font-medium text-cream/90">{h.day}</dt>
                <dd className="text-cream/70">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="fade-in-up flex flex-col justify-center gap-6 rounded-2xl bg-forestDark p-8 shadow-soft">
          <div className="flex items-start gap-4">
            <MapPin className="mt-1 shrink-0 text-gold" size={22} aria-hidden="true" />
            <div>
              <p className="font-semibold">On the Square</p>
              <p className="text-cream/70">
                Downtown Marianna, FL &mdash; look for the striped awning
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Phone className="mt-1 shrink-0 text-gold" size={22} aria-hidden="true" />
            <div>
              <p className="font-semibold">Call ahead</p>
              <a href="tel:+18505551234" className="text-cream/70 hover:text-cream">
                (850) 555-1234
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Clock className="mt-1 shrink-0 text-gold" size={22} aria-hidden="true" />
            <div>
              <p className="font-semibold">Late night, Fri &amp; Sat</p>
              <p className="text-cream/70">Kitchen open until 10 PM</p>
            </div>
          </div>

          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block rounded-full bg-gold px-6 py-3 text-center text-sm font-semibold text-charcoal transition hover:bg-gold/90"
          >
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
