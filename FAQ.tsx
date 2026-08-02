"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do I need a reservation?",
    answer:
      "Walk-ins are always welcome. For parties of 6 or more, or for Friday and Saturday nights, we recommend calling ahead at (850) 555-1234.",
  },
  {
    question: "What are your late-night hours?",
    answer:
      "Our kitchen stays open until 10 PM on Fridays and Saturdays, so you can enjoy a relaxed dinner or a late dessert with friends.",
  },
  {
    question: "Do you offer takeout or catering?",
    answer:
      "Yes — call ahead for takeout orders, and ask about our catering menu for family gatherings, office lunches, and special events.",
  },
  {
    question: "Is there parking near the cafe?",
    answer:
      "Free street parking is available around the square, along with a public lot just a block away on Market Street.",
  },
  {
    question: "Do you have options for kids or picky eaters?",
    answer:
      "We do — our menu includes kid-friendly plates and simple sides, and our staff is always happy to help you find something everyone will enjoy.",
  },
  {
    question: "Are you accessible for guests with mobility needs?",
    answer:
      "Yes, our dining room is wheelchair accessible with level entry and accessible seating throughout.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-parchment">
      <div className="container-px mx-auto max-w-3xl py-16 md:py-20">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-rust">
            Good to Know
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-10 divide-y divide-charcoal/10 rounded-2xl bg-cream shadow-soft">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={faq.question} className="px-6">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-lg font-semibold text-charcoal">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 text-rust transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 text-sm leading-relaxed text-charcoal/70"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
