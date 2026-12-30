"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, CheckIcon, StarIcon } from "./Icons";
import { Product, type ProductKind } from "./Product";
import { Reveal } from "./Reveal";

const REVIEWS: {
  title: string;
  body: string;
  name: string;
  area: string;
  initials: string;
  bg: string;
  kind: ProductKind;
}[] = [
  {
    title: "Highly Recommend!",
    body: "The consultation was seamless and the support team was super helpful. My prescription was approved quickly and arrived within two days.",
    name: "Neha P.",
    area: "Gomti Nagar",
    initials: "NP",
    bg: "#f0b46a",
    kind: "tubWhite",
  },
  {
    title: "Fantastic Experience!",
    body: "Fast delivery and top-quality product. The packaging was neat, and the pharmacist called to explain how to take everything.",
    name: "Rahul D.",
    area: "Aliganj",
    initials: "RD",
    bg: "#8fc7b8",
    kind: "tubGreen",
  },
  {
    title: "Saves me a trip every month",
    body: "I order my father’s regular medicines here now. Refills are easy and the delivery boy always arrives on time.",
    name: "Sunita M.",
    area: "Indira Nagar",
    initials: "SM",
    bg: "#d98f7a",
    kind: "jarDark",
  },
];

function Stars() {
  return (
    <span className="flex gap-0.5 text-[#f5b301]" aria-label="Rated 4.8 out of 5">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className="h-4 w-4" />
      ))}
    </span>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  const main = REVIEWS[i];
  const side = REVIEWS[(i + 1) % REVIEWS.length];

  return (
    <section id="reviews" className="on-dark mx-auto mt-20 w-full max-w-[1400px] px-3 sm:px-5 lg:mt-28">
      <div className="rounded-[28px] bg-brand px-5 pb-8 pt-8 sm:px-9 sm:pb-10 sm:pt-10">
        <Reveal>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[clamp(26px,3vw,38px)] font-medium tracking-[-0.025em] text-white">
              What our Customers say
            </h2>
            <button
              type="button"
              onClick={() => setI((v) => (v + 1) % REVIEWS.length)}
              className="group inline-flex h-11 items-center gap-2 rounded-full px-3 text-[14px] font-medium text-lime transition-colors hover:bg-white/10"
              aria-label="Show next reviews"
            >
              Next
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 grid gap-4 lg:grid-cols-[1.55fr_1fr]" aria-live="polite">
            <article key={`m-${i}`} className="hero-in grid gap-6 rounded-3xl bg-[#f2f4e9] p-6 sm:p-8 md:grid-cols-[1fr_0.7fr]">
              <div className="flex flex-col justify-between gap-6">
                <div>
                  <p className="flex items-center gap-2 text-[13px] text-muted">
                    <Stars /> 4.8 · Verified reviews
                  </p>
                  <h3 className="mt-5 text-[17px] font-semibold text-ink">{main.title}</h3>
                  <p className="mt-2 text-[clamp(18px,1.7vw,22px)] leading-[1.45] tracking-[-0.01em] text-ink/85">
                    {main.body}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-full text-[13px] font-semibold text-ink"
                    style={{ background: main.bg }}
                    aria-hidden="true"
                  >
                    {main.initials}
                  </span>
                  <div className="leading-tight">
                    <p className="text-[15px] font-semibold text-ink">{main.name}</p>
                    <p className="flex items-center gap-1 text-[12px] text-brand">
                      <CheckIcon className="h-3.5 w-3.5" /> Verified Purchase · {main.area}
                    </p>
                  </div>
                </div>
              </div>
              <div className="hidden place-items-center md:grid">
                <Product kind={main.kind} uid={`rev-${i}`} className="h-[230px] w-auto" />
              </div>
            </article>

            <article key={`s-${i}`} className="hero-in flex flex-col overflow-hidden rounded-3xl bg-[#f2f4e9] p-3">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src="/images/review-pharmacists.jpg"
                  alt="Two pharmacists helping a customer at a pharmacy counter"
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-3 pt-4">
                <div>
                  <h3 className="text-[17px] font-semibold text-ink">{side.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{side.body}</p>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid h-9 w-9 place-items-center rounded-full text-[12px] font-semibold text-ink"
                      style={{ background: side.bg }}
                      aria-hidden="true"
                    >
                      {side.initials}
                    </span>
                    <p className="text-[14px] font-semibold leading-tight text-ink">
                      {side.name}
                      <span className="block text-[12px] font-normal text-brand">Verified Purchase</span>
                    </p>
                  </div>
                  <Stars />
                </div>
              </div>
            </article>
          </div>
        </Reveal>

        <p className="mt-5 text-[12px] text-white/60">Sample reviews for demonstration.</p>
      </div>
    </section>
  );
}
