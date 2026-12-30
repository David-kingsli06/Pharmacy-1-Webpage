import { ArrowRight } from "./Icons";
import { Product, type ProductKind } from "./Product";
import { Reveal } from "./Reveal";

const CATEGORIES: { name: string; kind: ProductKind }[] = [
  { name: "Personal Care", kind: "pump" },
  { name: "Diabetic Care", kind: "jarDark" },
  { name: "Supplement", kind: "tubWhite" },
  { name: "Devices", kind: "device" },
  { name: "Baby Care", kind: "talc" },
  { name: "Hair Care", kind: "oil" },
];

export function Categories() {
  return (
    <section id="categories" className="mx-auto w-full max-w-[1400px] px-5 pb-6 pt-16 sm:px-8 lg:px-10 lg:pt-24">
      <Reveal>
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-[clamp(22px,3vw,38px)] font-medium tracking-[-0.025em] text-ink">Shop by Category</h2>
          <a
            href="#deals"
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[14px] font-medium text-ink transition-colors hover:text-brand"
          >
            View Category
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {CATEGORIES.map((c) => (
            <li key={c.name}>
              <a href="#deals" className="group block text-center">
                <span className="grid aspect-[1.08/1] place-items-center rounded-[18px] bg-tile transition-colors duration-200 group-hover:bg-[#f1f5ec]">
                  <Product
                    kind={c.kind}
                    uid={`cat-${c.kind}`}
                    className="h-[78%] w-auto transition-transform duration-300 ease-out group-hover:-translate-y-1"
                  />
                </span>
                <span className="mt-3.5 block text-[15px] font-medium text-ink">{c.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
