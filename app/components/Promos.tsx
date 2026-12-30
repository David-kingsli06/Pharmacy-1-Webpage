import { ArrowRight, CheckIcon, RxIcon, VideoIcon } from "./Icons";
import { Reveal } from "./Reveal";

function Phone() {
  const cats = [
    { l: "Bandage", c: "#f6d9c4" },
    { l: "Medicine", c: "#d4ecd2" },
    { l: "Diabetes", c: "#d8e3f5" },
    { l: "Skin care", c: "#f5d6e0" },
  ];
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[330px] w-[230px] shrink-0 rounded-[34px] border-[7px] border-[#101614] bg-white shadow-[0_24px_50px_-18px_rgba(0,40,30,0.55)] sm:h-[360px] sm:w-[250px]"
    >
      <div className="absolute left-1/2 top-2 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-[#101614]" />
      <div className="px-4 pt-3 text-[9px] font-semibold text-ink">9:41</div>
      <div className="mt-3 flex items-center gap-2.5 px-4">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f0b46a] text-[11px] font-bold text-ink">AK</span>
        <div className="leading-tight">
          <p className="text-[8px] text-muted">Lucknow, Uttar Pradesh</p>
          <p className="text-[14px] font-semibold text-ink">Morning, Aarav</p>
        </div>
      </div>
      <div className="mx-3 mt-3 flex h-10 items-center justify-between rounded-full bg-brand pl-4 pr-1.5 text-[10px] text-white">
        Upload your prescription
        <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-ink">
          <RxIcon className="h-3.5 w-3.5" />
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between px-4 text-[10px] font-semibold text-ink">
        Categories <span className="font-normal text-muted">See All</span>
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-1 px-3">
        {cats.map((c) => (
          <div key={c.l} className="text-center">
            <span className="mx-auto block h-9 w-9 rounded-full" style={{ background: c.c }} />
            <span className="mt-1 block text-[7px] text-muted">{c.l}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between px-4 text-[10px] font-semibold text-ink">
        Suggest Product <span className="font-normal text-muted">See All</span>
      </div>
    </div>
  );
}

export function Promos() {
  return (
    <section id="app" className="mx-auto w-full max-w-[1400px] px-5 pt-16 sm:px-8 lg:px-10 lg:pt-24">
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Doctor */}
        <Reveal>
          <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#f3f7e4] to-[#e3efc4] p-7 sm:p-9">
            <div className="relative z-10 max-w-[330px]">
              <h2 className="text-[clamp(26px,3vw,38px)] font-medium leading-[1.08] tracking-[-0.025em] text-ink">
                Connect with a Doctor Anytime
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Instant medical guidance from licensed professionals with no waiting, by chat or video.
              </p>
              <a
                href="#faq"
                className="group mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-[14px] font-medium text-white transition-transform duration-150 hover:bg-brand-deep active:scale-[0.97]"
              >
                Talk to a doctor
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

            <div
              aria-hidden="true"
              className="relative z-10 mt-8 w-full max-w-[300px] rounded-[22px] bg-white p-4 shadow-[0_18px_40px_-20px_rgba(0,60,40,0.45)] sm:absolute sm:bottom-8 sm:right-8 sm:mt-0 sm:w-[255px]"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-[14px] font-semibold text-lime">
                  DM
                </span>
                <div className="leading-tight">
                  <p className="text-[14px] font-semibold text-ink">Dr. Meera Verma</p>
                  <p className="text-[12px] text-muted">General Physician</p>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-2 text-[12px] font-medium text-brand">
                <span className="h-2 w-2 rounded-full bg-[#2fbf71]" /> Online now · avg. wait 2 min
              </p>
              <div className="mt-3 flex gap-2">
                <span className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-brand text-[12px] font-medium text-white">
                  <VideoIcon className="h-4 w-4" /> Video
                </span>
                <span className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-tile text-[12px] font-medium text-ink ring-1 ring-line">
                  <CheckIcon className="h-4 w-4" /> Chat
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* App */}
        <Reveal delay={100}>
          <div className="relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[28px] bg-gradient-to-br from-[#e2efde] to-[#a0cc8f] pl-7 pr-7 pt-7 sm:flex-row sm:pl-9 sm:pt-9">
            <div className="relative z-10 flex-1 pb-6 sm:pb-9">
              <h2 className="max-w-[330px] text-[clamp(26px,3vw,38px)] font-medium leading-[1.08] tracking-[-0.025em] text-ink">
                Get Extra Savings on Your First App Order
              </h2>
              <p className="mt-3 max-w-[300px] text-[15px] leading-relaxed text-ink/70">
                Enjoy app-exclusive discounts, easy refills, and real-time order tracking.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  ["Download on the", "App Store"],
                  ["Get it on", "Google Play"],
                ].map(([a, b]) => (
                  <a
                    key={b}
                    href="#app"
                    className="flex h-12 flex-col justify-center rounded-xl bg-[#101614] px-4 leading-tight text-white transition-transform duration-150 hover:-translate-y-px active:scale-[0.97]"
                  >
                    <span className="text-[9px] text-white/70">{a}</span>
                    <span className="text-[14px] font-semibold">{b}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="relative -mb-24 self-end sm:-mb-20 sm:mr-2">
              <Phone />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
