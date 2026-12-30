"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  BasketIcon,
  ChevronDown,
  CloseIcon,
  LogoMark,
  MenuIcon,
  PinIcon,
  RxIcon,
  SearchIcon,
} from "./Icons";
import { useCart } from "./CartContext";

const AREAS = [
  "Lucknow (all areas)",
  "Gomti Nagar",
  "Hazratganj",
  "Aliganj",
  "Indira Nagar",
  "Alambagh",
  "Chowk",
];

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';

function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Gomti Health, home">
      <LogoMark className="h-8 w-8 shrink-0" />
      <span className={`text-[19px] font-semibold tracking-[-0.01em] ${dark ? "text-white" : "text-ink"}`}>
        Gomti Health
      </span>
    </a>
  );
}

function LocationPicker({ area, onPick }: { area: string; onPick: (a: string) => void }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const short = area.replace(" (all areas)", "");

  return (
    <div ref={wrap} className="relative">
      <button
        ref={btn}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2.5 rounded-full px-2 py-1 text-left transition-colors hover:bg-black/[0.04]"
      >
        <PinIcon className="h-[18px] w-[18px] shrink-0 text-ink" />
        <span className="leading-tight">
          <span className="block text-[11px] text-muted">Select location</span>
          <span className="flex items-center gap-1 text-[13px] font-semibold text-ink">
            {short}, UP
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
          </span>
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Delivery area"
          className="absolute left-0 top-full z-40 mt-3 w-60 rounded-2xl border border-line bg-white p-2 shadow-[0_12px_40px_-12px_rgba(0,40,30,0.25)]"
        >
          {AREAS.map((a) => (
            <li key={a} role="option" aria-selected={a === area}>
              <button
                type="button"
                onClick={() => {
                  onPick(a);
                  setOpen(false);
                  btn.current?.focus();
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[14px] transition-colors hover:bg-tile ${
                  a === area ? "font-semibold text-brand" : "text-ink"
                }`}
              >
                {a}
                {a === area && <span className="h-2 w-2 rounded-full bg-brand" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function UploadButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="#how-to-order"
      className={`group inline-flex h-12 items-center gap-3 rounded-full bg-brand pl-5 pr-1.5 text-[14px] font-medium text-white transition-transform duration-150 active:scale-[0.97] ${className}`}
    >
      Upload Prescription
      <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-ink transition-transform duration-200 group-hover:rotate-[-8deg]">
        <RxIcon className="h-[18px] w-[18px]" />
      </span>
    </a>
  );
}

export function Header() {
  const { count } = useCart();
  const [area, setArea] = useState(AREAS[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setMenuOpen(false);
    trigger.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen, close]);

  const cart = (
    <a
      href="#deals"
      aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
      className="relative grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-black/[0.04]"
    >
      <BasketIcon className="h-[22px] w-[22px]" />
      <span
        aria-hidden="true"
        className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold leading-none text-white"
      >
        {count}
      </span>
    </a>
  );

  return (
    <header className="relative z-30 mx-auto w-full max-w-[1400px] px-3 pt-3 sm:px-5 sm:pt-5">
      {/* Desktop pill */}
      <div className="hidden h-[68px] items-center gap-5 rounded-[22px] bg-white pl-6 pr-3 shadow-[0_8px_30px_-14px_rgba(0,30,20,0.35)] lg:flex">
        <Brand />
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-full px-2 py-1 text-[13px] font-medium text-muted transition-colors hover:text-ink"
        >
          All Categories
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
        <label className="relative flex h-11 min-w-0 flex-1 items-center">
          <SearchIcon className="pointer-events-none absolute left-4 h-[18px] w-[18px] text-muted" />
          <span className="sr-only">Search medicines and health products</span>
          <input
            type="search"
            placeholder="Search for medicines, health products"
            className="h-full w-full rounded-full bg-tile pl-11 pr-4 text-[14px] text-ink outline-none ring-1 ring-transparent transition focus:ring-brand/40 placeholder:text-muted/80"
          />
        </label>
        <LocationPicker area={area} onPick={setArea} />
        {cart}
        <UploadButton />
      </div>

      {/* Mobile bar */}
      <div className="flex h-16 items-center justify-between rounded-[20px] bg-white pl-4 pr-2 shadow-[0_8px_30px_-14px_rgba(0,30,20,0.35)] lg:hidden">
        <Brand />
        <div className="flex items-center">
          {cart}
          <button
            ref={trigger}
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-black/[0.04]"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white px-5 pb-8 pt-4 lg:hidden"
        >
          <div className="flex h-16 items-center justify-between">
            <Brand />
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-black/[0.04]"
            >
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>
          <label className="relative mt-4 flex h-12 items-center">
            <SearchIcon className="pointer-events-none absolute left-4 h-[18px] w-[18px] text-muted" />
            <span className="sr-only">Search medicines and health products</span>
            <input
              type="search"
              placeholder="Search for medicines, health products"
              className="h-full w-full rounded-full bg-tile pl-11 pr-4 text-[15px] outline-none ring-1 ring-line focus:ring-brand/50"
            />
          </label>
          <p className="mt-7 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Deliver to</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {AREAS.slice(1).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setArea(a)}
                aria-pressed={area === a}
                className={`h-12 rounded-xl border px-3 text-left text-[14px] transition-colors ${
                  area === a ? "border-brand bg-brand/[0.07] font-semibold text-brand" : "border-line text-ink"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
          <nav aria-label="Sections" className="mt-7 flex flex-col">
            {[
              ["Shop by category", "#categories"],
              ["Today’s best deals", "#deals"],
              ["Get the app", "#app"],
              ["Reviews", "#reviews"],
              ["FAQs", "#faq"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex h-14 items-center border-b border-line text-[17px] font-medium text-ink"
              >
                {label}
              </a>
            ))}
          </nav>
          <UploadButton className="mt-8 w-full justify-between" />
        </div>
      )}
    </header>
  );
}
