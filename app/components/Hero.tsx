import Image from "next/image";
import { Header } from "./Header";
import { ArrowUpRight, StarIcon } from "./Icons";
import { Product } from "./Product";

const AVATARS = [
  { i: "AK", bg: "#f0b46a" },
  { i: "PS", bg: "#8fc7b8" },
  { i: "RV", bg: "#d98f7a" },
];

export function Hero() {
  return (
    <section id="top" className="on-dark relative overflow-hidden bg-brand pb-0">
      <Header />

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col px-5 sm:px-8 lg:min-h-[min(60vw,820px)] lg:px-10">
        {/* Copy */}
        <div className="relative z-10 pt-12 sm:pt-16 lg:pt-[clamp(72px,9vw,130px)]">
          <h1 className="hero-in max-w-[640px] text-[clamp(34px,5vw,66px)] font-medium leading-[1.04] tracking-[-0.03em] text-white">
            <span className="block">Your Trusted</span>
            <span className="block">Online Pharmacy</span>
            <span className="block">for Every Need</span>
          </h1>
          <p
            className="hero-in mt-5 max-w-[430px] text-[16px] leading-relaxed text-white/90"
            style={{ animationDelay: "80ms" }}
          >
            Order medicines, consult doctors online, and get doorstep delivery across Lucknow within 24 hours.
          </p>
          <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: "160ms" }}>
            <a
              href="#deals"
              className="inline-flex h-12 items-center rounded-full bg-lime px-7 text-[15px] font-semibold text-ink transition-transform duration-150 hover:-translate-y-px active:scale-[0.97]"
            >
              Shop Now
            </a>
            <a
              href="#categories"
              className="inline-flex h-12 items-center rounded-full border border-white/40 px-7 text-[15px] font-medium text-white transition-colors hover:border-white hover:bg-white/10 active:scale-[0.97]"
            >
              Explore More
            </a>
          </div>
          <div className="hero-in mt-12 flex items-center gap-3 lg:mt-[clamp(48px,9vw,150px)]" style={{ animationDelay: "240ms" }}>
            <div className="flex -space-x-2.5" aria-hidden="true">
              {AVATARS.map((a) => (
                <span
                  key={a.i}
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-brand text-[12px] font-semibold text-ink"
                  style={{ background: a.bg }}
                >
                  {a.i}
                </span>
              ))}
            </div>
            <p className="text-[13px] leading-tight text-white/90">
              <span className="flex items-center gap-1 font-semibold text-white">
                <StarIcon className="h-3.5 w-3.5 text-lime" /> 4.9/5
              </span>
              Rated by 2,400+ Lucknow families
            </p>
          </div>
        </div>

        {/* Photo block */}
        <div className="relative mt-6 h-[min(112vw,470px)] w-full sm:h-[500px] lg:absolute lg:inset-y-0 lg:right-10 lg:mt-0 lg:h-auto lg:w-[56%]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[0.36em] -left-[6%] select-none whitespace-nowrap text-[clamp(110px,24vw,330px)] font-bold leading-none tracking-[-0.04em] text-white/[0.18] lg:-left-[78%] lg:text-[clamp(160px,17.5vw,300px)]"
          >
            PHARMACY
          </span>
          <Image
            src="/images/hero-pharmacist.webp"
            alt="A smiling Indian pharmacist in a white coat holding up a medicine bottle"
            width={1060}
            height={1112}
            priority
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="absolute bottom-0 left-1/2 h-auto w-[min(100%,440px)] max-w-none -translate-x-1/2 lg:left-auto lg:right-0 lg:h-[92%] lg:w-auto lg:translate-x-0"
          />
          {/* Floating product card */}
          <a
            href="#deals"
            className="group absolute bottom-5 right-0 flex w-[min(84%,290px)] items-center gap-3 rounded-[20px] bg-white p-2.5 pr-4 shadow-[0_18px_40px_-16px_rgba(0,30,20,0.5)] transition-transform duration-200 hover:-translate-y-0.5 sm:right-[6%] lg:bottom-6 lg:right-2"
          >
            <span className="grid h-[86px] w-[86px] shrink-0 place-items-center rounded-2xl bg-[#efefef]">
              <Product kind="tubWhite" uid="hero-card" className="h-[76px] w-auto" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
              <span className="flex justify-end">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-lime text-ink transition-transform duration-200 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
              <span className="flex items-end gap-2">
                <span className="mb-1 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-lime bg-brand/20" />
                <span className="text-[14px] font-semibold leading-tight text-ink">
                  Calcium + D3
                  <br />
                  Tablets
                </span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
