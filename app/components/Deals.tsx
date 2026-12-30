"use client";

import { ArrowRight, MinusIcon, PlusIcon } from "./Icons";
import { Product, type ProductKind } from "./Product";
import { useCart } from "./CartContext";
import { Reveal } from "./Reveal";

const DEALS: {
  id: string;
  name: string;
  pack: string;
  price: number;
  mrp: number;
  kind: ProductKind;
}[] = [
  { id: "multi", name: "Daily Multivitamin Tablets", pack: "60 tablets", price: 349, mrp: 399, kind: "jarRainbow" },
  { id: "face", name: "Hydrating Face Wash, 100 ml", pack: "1 pump bottle", price: 199, mrp: 249, kind: "pump" },
  { id: "women", name: "Women’s Wellness Support", pack: "60 capsules", price: 499, mrp: 549, kind: "tubGreen" },
  { id: "pre", name: "Prenatal Vitamins with Folate", pack: "30 softgels", price: 599, mrp: 649, kind: "tubPurple" },
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Stepper({ id, name }: { id: string; name: string }) {
  const { qty, setQty } = useCart();
  const n = qty[id] ?? 0;

  if (n === 0) {
    return (
      <button
        type="button"
        onClick={() => setQty(id, 1)}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand text-[14px] font-medium text-white transition-transform duration-150 hover:bg-brand-deep active:scale-[0.97]"
        aria-label={`Add ${name} to cart`}
      >
        <PlusIcon className="h-4 w-4" />
        Add to cart
      </button>
    );
  }
  return (
    <div
      role="group"
      aria-label={`Quantity of ${name}`}
      className="flex h-11 w-full items-center justify-between rounded-full bg-brand pl-1.5 pr-1.5 text-white"
    >
      <button
        type="button"
        onClick={() => setQty(id, n - 1)}
        aria-label={`Remove one ${name}`}
        className="grid h-8 w-8 place-items-center rounded-full bg-white/15 transition-transform duration-150 hover:bg-white/25 active:scale-90"
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span aria-live="polite" className="text-[15px] font-semibold tabular-nums">
        {n}
      </span>
      <button
        type="button"
        onClick={() => setQty(id, n + 1)}
        disabled={n >= 9}
        aria-label={`Add one more ${name}`}
        className="grid h-8 w-8 place-items-center rounded-full bg-lime text-ink transition-transform duration-150 hover:brightness-95 active:scale-90 disabled:opacity-40"
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}

export function Deals() {
  return (
    <section id="deals" className="mx-auto w-full max-w-[1400px] px-5 pb-6 pt-14 sm:px-8 lg:px-10 lg:pt-20">
      <Reveal>
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-[clamp(22px,3vw,38px)] font-medium tracking-[-0.025em] text-ink">Today’s best deals</h2>
          <a
            href="#deals"
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[14px] font-medium text-ink transition-colors hover:text-brand"
          >
            View all
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <ul className="hide-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
          {DEALS.map((d) => (
            <li key={d.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-auto">
              <article className="flex h-full flex-col">
                <div className="relative grid aspect-[1.1/1] place-items-center rounded-[20px] bg-tile">
                  <span className="absolute right-3 top-3 rounded-md bg-lime px-2 py-1 text-[11px] font-semibold text-ink">
                    Save {inr(d.mrp - d.price)}
                  </span>
                  <Product kind={d.kind} uid={`deal-${d.id}`} label={d.name} className="h-[80%] w-auto" />
                </div>
                <h3 className="mt-4 text-[16px] font-medium leading-snug text-ink">{d.name}</h3>
                <p className="mt-1 text-[13px] text-muted">{d.pack}</p>
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="text-[18px] font-semibold text-ink">{inr(d.price)}</span>
                  <span className="text-[13px] text-muted line-through">{inr(d.mrp)}</span>
                </p>
                <div className="mt-4">
                  <Stepper id={d.id} name={d.name} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
