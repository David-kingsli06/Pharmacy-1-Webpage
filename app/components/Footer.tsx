import { LogoMark } from "./Icons";

const COLS = [
  { h: "Shop", l: ["Personal care", "Diabetic care", "Supplements", "Baby care", "Hair care"] },
  { h: "Help", l: ["Upload prescription", "Track order", "Returns", "FAQs"] },
  { h: "Company", l: ["About Gomti Health", "Pharmacists", "Careers", "Contact"] },
];

export function Footer() {
  return (
    <footer className="on-dark bg-brand-deep text-white">
      <div className="mx-auto w-full max-w-[1400px] px-5 pb-8 pt-14 sm:px-8 lg:px-10 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr_1.2fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5" aria-label="Gomti Health, back to top">
              <LogoMark className="h-9 w-9" />
              <span className="text-[20px] font-semibold tracking-[-0.01em]">Gomti Health</span>
            </a>
            <p className="mt-4 max-w-[300px] text-[14px] leading-relaxed text-white/70">
              Lucknow’s own online pharmacy. Licensed pharmacists, genuine medicines and doorstep delivery.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLS.map((c) => (
              <div key={c.h}>
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-lime">{c.h}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.l.map((x) => (
                    <li key={x}>
                      <a href="#top" className="text-[14px] text-white/75 transition-colors hover:text-white">
                        {x}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <address className="text-[14px] not-italic leading-relaxed text-white/75">
            <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-lime">Contact</p>
            <p className="mt-4">
              Vibhuti Khand, Gomti Nagar
              <br />
              Lucknow, Uttar Pradesh 226010
            </p>
            <p className="mt-3">
              <a href="tel:+919800000000" className="hover:text-white">
                +91 98000 00000
              </a>
              <br />
              <a href="mailto:care@gomtihealth.example" className="hover:text-white">
                care@gomtihealth.example
              </a>
            </p>
          </address>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-[12px] leading-relaxed text-white/60 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-[640px]">
            Prescription medicines are dispensed only on a valid prescription. Drug Licence No. UP-XX-XXXX. This is a
            demo page: figures, reviews, address and licence number are placeholders.
          </p>
          <p>© Gomti Health</p>
        </div>
      </div>
    </footer>
  );
}
