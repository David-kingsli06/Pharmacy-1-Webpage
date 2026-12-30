"use client";

import { useId, useState } from "react";
import { MinusIcon, PlusIcon } from "./Icons";
import { Reveal } from "./Reveal";

const FAQS = [
  {
    q: "Do I need a prescription to order medicine online?",
    a: "Yes, prescription medicines require a valid doctor’s prescription. You can easily upload it during checkout. Everyday health products and supplements can be ordered without one.",
  },
  {
    q: "How do I upload my prescription?",
    a: "Tap Upload Prescription, take a clear photo or choose a PDF from your phone, and submit it. A Gomti Health pharmacist checks it and calls you if anything needs confirming.",
  },
  {
    q: "How fast is delivery in Lucknow?",
    a: "Most orders inside Lucknow arrive within 24 hours, and many areas such as Gomti Nagar and Hazratganj get same-day delivery. Exact timing depends on your pincode and the time you order.",
  },
  {
    q: "Which payment methods can I use?",
    a: "You can pay by UPI, debit or credit card, net banking, or cash on delivery for eligible orders.",
  },
  {
    q: "Can I return a medicine?",
    a: "Unopened, sealed products can be returned within 7 days. For safety, medicines that need cold storage and opened packs cannot be returned unless they arrive damaged or wrong.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <section id="faq" className="mx-auto w-full max-w-[1000px] px-5 pb-20 pt-20 sm:px-8 lg:pt-28">
      <Reveal>
        <h2 className="text-center text-[clamp(26px,3vw,38px)] font-medium tracking-[-0.025em] text-ink">
          Frequently asked questions
        </h2>
      </Reveal>
      <Reveal delay={80}>
        <div id="how-to-order" className="mt-10 flex flex-col gap-3">
          {FAQS.map((f, idx) => {
            const isOpen = open === idx;
            const panelId = `${base}-p${idx}`;
            const btnId = `${base}-b${idx}`;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl transition-colors duration-300 ${
                  isOpen ? "on-dark bg-[#1d443f] text-white" : "bg-[#f1f2ef] text-ink hover:bg-[#e9ebe6]"
                }`}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : idx)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16px] font-medium sm:px-6 sm:text-[17px]"
                  >
                    <span>
                      {idx + 1}. {f.q}
                    </span>
                    {isOpen ? (
                      <MinusIcon className="h-5 w-5 shrink-0 text-lime" />
                    ) : (
                      <PlusIcon className="h-5 w-5 shrink-0" />
                    )}
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 pt-0 text-[15px] leading-relaxed text-white/80 sm:px-6">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
