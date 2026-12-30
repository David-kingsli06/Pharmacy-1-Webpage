/**
 * Generic, unbranded pack illustrations (inline SVG) so the page has crisp product art
 * and carries no real brand labels.
 */
export type ProductKind =
  | "jarRainbow"
  | "pump"
  | "tubGreen"
  | "tubPurple"
  | "tubWhite"
  | "device"
  | "talc"
  | "oil"
  | "jarDark";

const Lines = ({ x, y, w, color = "#fff", o = 0.9 }: { x: number; y: number; w: number; color?: string; o?: number }) => (
  <>
    <rect x={x} y={y} width={w} height="4.5" rx="2.2" fill={color} opacity={o} />
    <rect x={x} y={y + 9} width={w * 0.7} height="3.5" rx="1.7" fill={color} opacity={o * 0.7} />
  </>
);

const Shadow = () => <ellipse cx="60" cy="152" rx="34" ry="4.5" fill="#0b1a10" opacity="0.14" />;

function Art({ kind, uid }: { kind: ProductKind; uid: string }) {
  const g = (n: string) => `url(#${uid}-${n})`;
  switch (kind) {
    case "jarRainbow":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-b`} x1="0" x2="1">
              <stop offset="0" stopColor="#4a2415" />
              <stop offset="0.45" stopColor="#7d4528" />
              <stop offset="1" stopColor="#35190e" />
            </linearGradient>
            <linearGradient id={`${uid}-l`} x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#f7c3a4" />
              <stop offset="0.5" stopColor="#c8a4ea" />
              <stop offset="1" stopColor="#8fbaf2" />
            </linearGradient>
          </defs>
          <Shadow />
          <rect x="28" y="50" width="64" height="98" rx="15" fill={g("b")} />
          <rect x="30" y="28" width="60" height="28" rx="7" fill="#1c1411" />
          {[36, 44, 52, 60, 68, 76, 84].map((x) => (
            <rect key={x} x={x} y="31" width="2" height="22" rx="1" fill="#fff" opacity="0.07" />
          ))}
          <rect x="34" y="70" width="52" height="56" rx="9" fill={g("l")} />
          <circle cx="45" cy="82" r="4.5" fill="#1c1411" opacity="0.8" />
          <Lines x={53} y={79} w={26} color="#2b1b3a" o={0.85} />
          <rect x="40" y="104" width="40" height="5" rx="2.5" fill="#fff" opacity="0.85" />
          <rect x="40" y="113" width="28" height="4" rx="2" fill="#fff" opacity="0.6" />
          <rect x="33" y="56" width="6" height="88" rx="3" fill="#fff" opacity="0.13" />
        </>
      );
    case "pump":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-b`} x1="0" x2="1">
              <stop offset="0" stopColor="#d9dcd8" />
              <stop offset="0.4" stopColor="#fbfbfa" />
              <stop offset="1" stopColor="#cfd3cf" />
            </linearGradient>
          </defs>
          <Shadow />
          <rect x="40" y="68" width="40" height="80" rx="11" fill={g("b")} />
          <rect x="54" y="52" width="12" height="18" rx="2" fill="#c9cdc8" />
          <rect x="49" y="38" width="22" height="16" rx="4" fill="#f2f3f1" stroke="#c9cdc8" />
          <path d="M71 41h16a3 3 0 0 1 3 3v3H71z" fill="#f2f3f1" stroke="#c9cdc8" />
          <circle cx="60" cy="100" r="11" fill="none" stroke="#b9a35a" strokeWidth="1.8" />
          <path d="M60 91v18M51 100h18M53.5 93.5l13 13M66.5 93.5l-13 13" stroke="#b9a35a" strokeWidth="1.4" />
          <rect x="49" y="120" width="22" height="3.5" rx="1.7" fill="#b9a35a" opacity="0.7" />
          <rect x="44" y="72" width="5" height="72" rx="2.5" fill="#fff" opacity="0.6" />
        </>
      );
    case "tubGreen":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-b`} x1="0" x2="1">
              <stop offset="0" stopColor="#e9ece5" />
              <stop offset="0.45" stopColor="#ffffff" />
              <stop offset="1" stopColor="#dde1d8" />
            </linearGradient>
          </defs>
          <Shadow />
          <rect x="26" y="52" width="68" height="96" rx="13" fill={g("b")} />
          <rect x="28" y="30" width="64" height="26" rx="7" fill="#2f7d4a" />
          <rect x="28" y="30" width="64" height="7" rx="3.5" fill="#fff" opacity="0.18" />
          <rect x="26" y="70" width="68" height="46" fill="#3f9a5c" />
          <path d="M60 78c9 0 14 6 14 15-9 0-14-6-14-15Z" fill="#e6f93d" />
          <path d="M60 78c-9 0-14 6-14 15 9 0 14-6 14-15Z" fill="#fff" opacity="0.9" />
          <Lines x={36} y={100} w={30} />
          <rect x="36" y="124" width="48" height="4.5" rx="2.2" fill="#2f7d4a" opacity="0.7" />
          <rect x="31" y="56" width="6" height="88" rx="3" fill="#fff" opacity="0.55" />
        </>
      );
    case "tubPurple":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-b`} x1="0" x2="1">
              <stop offset="0" stopColor="#e8e8ec" />
              <stop offset="0.45" stopColor="#ffffff" />
              <stop offset="1" stopColor="#dcdce2" />
            </linearGradient>
          </defs>
          <Shadow />
          <rect x="28" y="52" width="64" height="96" rx="13" fill={g("b")} />
          <rect x="30" y="30" width="60" height="26" rx="7" fill="#f4f4f6" stroke="#d3d3da" />
          <rect x="28" y="84" width="64" height="40" fill="#6f4fb0" />
          <rect x="28" y="84" width="64" height="5" fill="#fff" opacity="0.18" />
          <Lines x={36} y={62} w={30} color="#6f4fb0" o={0.9} />
          <rect x="36" y="95" width="42" height="5" rx="2.5" fill="#fff" opacity="0.92" />
          <rect x="36" y="104" width="30" height="4" rx="2" fill="#fff" opacity="0.7" />
          <rect x="36" y="113" width="36" height="4" rx="2" fill="#e6f93d" opacity="0.9" />
          <rect x="33" y="56" width="6" height="88" rx="3" fill="#fff" opacity="0.55" />
        </>
      );
    case "tubWhite":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-b`} x1="0" x2="1">
              <stop offset="0" stopColor="#e7e9ee" />
              <stop offset="0.45" stopColor="#ffffff" />
              <stop offset="1" stopColor="#d9dce4" />
            </linearGradient>
          </defs>
          <Shadow />
          <rect x="28" y="54" width="64" height="94" rx="13" fill={g("b")} />
          <rect x="30" y="32" width="60" height="26" rx="7" fill="#f08a2e" />
          <rect x="30" y="32" width="60" height="7" rx="3.5" fill="#fff" opacity="0.22" />
          <rect x="28" y="72" width="64" height="38" fill="#1f4f9a" />
          <circle cx="46" cy="91" r="9" fill="#fff" opacity="0.92" />
          <path d="M46 85v12M40 91h12" stroke="#1f4f9a" strokeWidth="3" strokeLinecap="round" />
          <Lines x={60} y={84} w={24} />
          <rect x="36" y="118" width="48" height="4.5" rx="2.2" fill="#1f4f9a" opacity="0.6" />
          <rect x="33" y="58" width="6" height="86" rx="3" fill="#fff" opacity="0.55" />
        </>
      );
    case "device":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-b`} x1="0" x2="1">
              <stop offset="0" stopColor="#1d2125" />
              <stop offset="0.5" stopColor="#3a4046" />
              <stop offset="1" stopColor="#15181b" />
            </linearGradient>
          </defs>
          <Shadow />
          <rect x="34" y="22" width="14" height="26" rx="5" fill="#cfd4d6" />
          <rect x="30" y="40" width="60" height="108" rx="16" fill={g("b")} />
          <rect x="38" y="54" width="44" height="26" rx="5" fill="#9ad0a2" />
          <text x="60" y="74" textAnchor="middle" fontSize="15" fontWeight="700" fill="#14331c" fontFamily="monospace">
            0.00
          </text>
          <circle cx="60" cy="104" r="10" fill="#0f1215" stroke="#59616a" />
          <circle cx="60" cy="104" r="4" fill="#e6f93d" />
          <rect x="46" y="124" width="28" height="4" rx="2" fill="#59616a" />
          <rect x="35" y="46" width="5" height="96" rx="2.5" fill="#fff" opacity="0.1" />
        </>
      );
    case "talc":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-b`} x1="0" x2="1">
              <stop offset="0" stopColor="#e6ebf2" />
              <stop offset="0.45" stopColor="#ffffff" />
              <stop offset="1" stopColor="#d9dfe9" />
            </linearGradient>
          </defs>
          <Shadow />
          <rect x="36" y="38" width="48" height="110" rx="14" fill={g("b")} />
          <rect x="42" y="26" width="36" height="16" rx="5" fill="#bcd2ee" />
          <circle cx="60" cy="34" r="2" fill="#fff" />
          <rect x="36" y="82" width="48" height="44" fill="#2a63b4" />
          <path d="M60 90c7 0 11 5 11 12-7 0-11-5-11-12Z" fill="#e6f93d" />
          <path d="M60 90c-7 0-11 5-11 12 7 0 11-5 11-12Z" fill="#fff" />
          <rect x="44" y="112" width="32" height="4" rx="2" fill="#fff" opacity="0.85" />
          <rect x="41" y="44" width="5" height="100" rx="2.5" fill="#fff" opacity="0.6" />
        </>
      );
    case "oil":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-b`} x1="0" x2="1">
              <stop offset="0" stopColor="#1e120b" />
              <stop offset="0.45" stopColor="#4a2c18" />
              <stop offset="1" stopColor="#170d07" />
            </linearGradient>
          </defs>
          <Shadow />
          <rect x="38" y="52" width="44" height="96" rx="12" fill={g("b")} />
          <rect x="52" y="34" width="16" height="22" rx="3" fill="#15100c" />
          <rect x="46" y="24" width="28" height="14" rx="5" fill="#2b1d14" />
          <rect x="38" y="78" width="44" height="48" fill="#d6a23a" />
          <circle cx="60" cy="94" r="8" fill="#1e120b" opacity="0.85" />
          <rect x="45" y="108" width="30" height="4.5" rx="2.2" fill="#1e120b" opacity="0.85" />
          <rect x="49" y="116" width="22" height="3.5" rx="1.7" fill="#1e120b" opacity="0.6" />
          <rect x="43" y="56" width="5" height="88" rx="2.5" fill="#fff" opacity="0.14" />
        </>
      );
    case "jarDark":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-b`} x1="0" x2="1">
              <stop offset="0" stopColor="#15110f" />
              <stop offset="0.45" stopColor="#3b322d" />
              <stop offset="1" stopColor="#100d0b" />
            </linearGradient>
          </defs>
          <Shadow />
          <rect x="30" y="50" width="60" height="98" rx="14" fill={g("b")} />
          <rect x="32" y="30" width="56" height="26" rx="7" fill="#0c0a09" />
          <rect x="30" y="76" width="60" height="46" fill="#17a07a" />
          <text x="60" y="104" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" letterSpacing="1.5" fontFamily="sans-serif">
            VITA
          </text>
          <rect x="42" y="110" width="36" height="3.5" rx="1.7" fill="#fff" opacity="0.7" />
          <rect x="35" y="54" width="5" height="90" rx="2.5" fill="#fff" opacity="0.1" />
        </>
      );
  }
}

export function Product({
  kind,
  className = "",
  uid,
  label,
}: {
  kind: ProductKind;
  className?: string;
  uid: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 160"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <Art kind={kind} uid={uid} />
    </svg>
  );
}
