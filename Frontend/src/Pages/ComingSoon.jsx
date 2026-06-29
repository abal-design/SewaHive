import React, { useEffect, useRef, useState } from "react";



const categories = [
  { icon: "🍽️", name: "Restaurant", tag: "Food" },
  { icon: "🛒", name: "Grocery Store", tag: "Daily" },
  { icon: "💊", name: "Pharmacy", tag: "Health" },
  { icon: "🥩", name: "Meat Shop", tag: "Daily" },
  { icon: "🥖", name: "Bakery", tag: "Food" },
  { icon: "🥬", name: "Vegetable Shop", tag: "Daily" },
  { icon: "🥛", name: "Dairy Shop", tag: "Daily" },
  { icon: "👕", name: "Clothing Store", tag: "Shop" },
  { icon: "📦", name: "Courier Service", tag: "Errand" },
  { icon: "🏍️", name: "Bike Ride", tag: "Ride" },
  { icon: "🚕", name: "Taxi / Auto", tag: "Ride" },
  { icon: "🔧", name: "Plumbing", tag: "Repair" },
  { icon: "⚡", name: "Electrician", tag: "Repair" },
];

const features = [
  { icon: "🚀", label: "Fast Delivery" },
  { icon: "📍", label: "Live Tracking" },
  { icon: "💳", label: "Secure Payments" },
  { icon: "⭐", label: "Verified Vendors" },
  { icon: "🛡️", label: "Trusted Professionals" },
  { icon: "🕒", label: "24/7 Support" },
];

const stats = [
  { value: "13", label: "Service categories", className: "text-[#FF6B35]" },
  { value: "24/7", label: "Customer support", className: "text-[#FFB627]" },
  { value: "100%", label: "Secure platform", className: "text-[#FF8FA3]" },
];

/* ---------- Scroll-reveal hook ---------- */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ as = "div", className = "", delay = 0, children, ...rest }) {
  const [ref, visible] = useReveal();
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={[
        "opacity-0 translate-y-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        visible && "opacity-100 translate-y-0",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------- Email capture ---------- */
function NotifyForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | success

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("success");
  }

  return (
    <form
      className="flex flex-wrap justify-center gap-2.5"
      onSubmit={handleSubmit}
    >
      {status === "success" ? (
        <p role="status" className="text-sm font-semibold text-[#FFB627]">
          🐝 You're on the list — we'll buzz you when SewaHive opens.
        </p>
      ) : (
        <>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address"
            className="min-w-[240px] rounded-xl border border-[#392248] bg-[#2D1B3D] px-4 py-3 text-sm text-[#F4ECE0] placeholder-[#C9BFD4] outline-none transition focus-visible:border-[#FF6B35] focus-visible:ring-2 focus-visible:ring-[#FF6B35]/30"
          />
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#FFB627] px-6 py-3 text-sm font-semibold text-[#1B1024] shadow-[0_8px_24px_-8px_rgba(255,107,53,0.55)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFB627] focus-visible:outline-offset-2"
          >
            Notify Me
          </button>
        </>
      )}
    </form>
  );
}

export default function ComingSoon() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const fadeUp = (delay) =>
    [
      "opacity-0 translate-y-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
      loaded && "opacity-100 translate-y-0",
    ]
      .filter(Boolean)
      .join(" ");

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#1B1024] font-[Manrope,system-ui,sans-serif] text-[#F4ECE0]">
      <style>{css}</style>

      {/* Ambient texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black_40%,transparent_90%)] bg-[linear-gradient(rgba(244,236,224,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(244,236,224,0.035)_1px,transparent_1px)] bg-[size:44px_44px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-[10%] -left-[8%] z-0 h-[480px] w-[480px] rounded-full blur-[90px] bg-[radial-gradient(circle,rgba(255,107,53,0.28),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-[15%] -right-[10%] z-0 h-[520px] w-[520px] rounded-full blur-[90px] bg-[radial-gradient(circle,rgba(255,182,39,0.18),transparent_70%)]"
      />

      <main className="relative z-10 mx-auto max-w-[1180px] px-6 pb-16 pt-20">
        {/* ---------- Hero ---------- */}
        <header className="mx-auto max-w-[760px] text-center">
          <span
            style={{ transitionDelay: "0ms" }}
            className={`${fadeUp(0)} inline-flex items-center gap-2 rounded-full border border-[#FFB627]/35 bg-[#FFB627]/10 px-4 py-2 pl-3 font-[Space_Grotesk,sans-serif] text-[0.8rem] font-semibold tracking-wide text-[#FFB627]`}
          >
            <span className="badge-dot inline-block h-[7px] w-[7px] rounded-full bg-[#FF6B35]" />
            Launching soon in Nepal
          </span>

          <div
            style={{ transitionDelay: "90ms" }}
            className={`${fadeUp(90)} relative mt-6 flex items-center justify-center`}
          >
            {/* Soft glow seated behind the logo mark */}
            <span
              aria-hidden="true"
              className="logo-glow absolute h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,107,53,0.35),transparent_70%)] blur-2xl sm:h-52 sm:w-52"
            />
            <img
              src="/Final_Logo.png"
              alt="SewaHive"
              width={320}
              height={120}
              className="logo-float relative z-10 h-auto w-[min(80vw,320px)] select-none object-contain drop-shadow-[0_8px_30px_rgba(255,107,53,0.35)]"
              onError={(e) => {
                // Fallback to the text wordmark if the image hasn't been added yet
                e.currentTarget.style.display = "none";
                e.currentTarget.nextSibling.style.display = "block";
              }}
              draggable={false}
            />
            <h1 className="hidden font-[Space_Grotesk,sans-serif] text-[clamp(3rem,9vw,5.5rem)] font-bold tracking-tight text-[#F4ECE0]">
              Sewa
              <span className="logo-shimmer bg-gradient-to-r from-[#FF6B35] via-[#FFB627] to-[#FF8FA3] bg-clip-text text-transparent">
                Hive
              </span>
            </h1>
          </div>

          <p
            style={{ transitionDelay: "170ms" }}
            className={`${fadeUp(170)} mt-4 font-[Space_Grotesk,sans-serif] text-[clamp(1.1rem,2.4vw,1.4rem)] font-medium text-[#FFB627]`}
          >
            Everything your neighborhood runs on — in one app.
          </p>

          <p
            style={{ transitionDelay: "240ms" }}
            className={`${fadeUp(240)} mx-auto mt-4 max-w-[620px] text-[1.02rem] leading-[1.7] text-[#C9BFD4]`}
          >
            One platform connecting you to trusted restaurants, grocers,
            pharmacies, butchers, bakers, and vegetable, dairy &amp; clothing
            shops — plus couriers, bike rides, taxis, plumbers, and
            electricians, all tracked live from order to doorstep.
          </p>

          <div
            style={{ transitionDelay: "320ms" }}
            className={`${fadeUp(320)} mt-9 flex flex-wrap items-center justify-center gap-3.5`}
          >
            <NotifyForm />
            <a
              href="#categories"
              className="inline-flex items-center rounded-xl border border-[#392248] px-6 py-3 text-sm font-semibold text-[#C9BFD4] no-underline transition hover:-translate-y-0.5 hover:border-[#FFB627] hover:text-[#FFB627]"
            >
              See what's coming
            </a>
          </div>
        </header>

        {/* ---------- Categories with signature route animation ---------- */}
        <section id="categories" className="mt-24">
          <Reveal as="div" className="mb-10 text-center">
            <span className="mb-2.5 block font-[Space_Grotesk,sans-serif] text-[0.78rem] font-bold uppercase tracking-[0.16em] text-[#FF6B35]">
              The Hive
            </span>
            <h2 className="m-0 font-[Space_Grotesk,sans-serif] text-[clamp(1.6rem,4vw,2.2rem)] font-bold text-[#F4ECE0]">
              13 services, one route to your door
            </h2>
          </Reveal>

          <div className="relative">
            <RouteOverlay count={categories.length} />
            <div className="relative z-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {categories.map((cat, i) => (
                <Reveal
                  as="div"
                  key={cat.name}
                  delay={(i % 5) * 70}
                  className="category-card group rounded-2xl border border-[#392248] bg-[#2D1B3D] px-4 py-5 text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#FF6B35] hover:bg-[#392248]"
                >
                  <span className="inline-block text-4xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.15] group-hover:-rotate-[4deg]">
                    {cat.icon}
                  </span>
                  <h3 className="mb-1 mt-3 font-[Space_Grotesk,sans-serif] text-[0.88rem] font-semibold text-[#F4ECE0]">
                    {cat.name}
                  </h3>
                  <span className="inline-block text-[0.68rem] font-bold uppercase tracking-[0.06em] text-[#FFB627]/80">
                    {cat.tag}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Features ---------- */}
        <Reveal
          as="section"
          className="mt-[4.5rem] flex flex-wrap justify-center gap-2.5"
        >
          {features.map((f) => (
            <span
              key={f.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B35]/25 bg-[#FF6B35]/[0.08] px-4 py-2.5 text-sm font-semibold text-[#FFB627] transition duration-300 hover:-translate-y-0.5 hover:bg-[#FF6B35]/[0.16]"
            >
              <span aria-hidden="true">{f.icon}</span> {f.label}
            </span>
          ))}
        </Reveal>

        {/* ---------- Stats ---------- */}
        <section className="mt-16 grid gap-5 md:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal
              as="div"
              key={s.label}
              delay={i * 90}
              className="rounded-2xl border border-[#392248] bg-[#2D1B3D] px-8 py-8 text-center"
            >
              <h2
                className={`m-0 font-[Space_Grotesk,sans-serif] text-[2.8rem] font-bold ${s.className}`}
              >
                {s.value}
              </h2>
              <p className="mt-1.5 mb-0 text-[0.95rem] text-[#C9BFD4]">
                {s.label}
              </p>
            </Reveal>
          ))}
        </section>

        {/* ---------- Footer ---------- */}
        <Reveal
          as="footer"
          className="mt-20 border-t border-[#392248] pt-8 text-center"
        >
          <p className="m-0 text-sm text-[#C9BFD4]">
            © 2026{" "}
            <span className="font-[Space_Grotesk,sans-serif] font-bold text-[#FF6B35]">
              SewaHive
            </span>
            . All rights reserved.
          </p>
          <p className="mt-2 mb-0 text-xs tracking-[0.03em] text-[#392248]">
            One platform • Every errand • Endless convenience
          </p>
        </Reveal>
      </main>
    </div>
  );
}

/* ---------- Signature animation: a dot riding a dashed route across the grid ---------- */
function RouteOverlay({ count }) {
  const cols = 5; // matches lg breakpoint card columns; path is intentionally loose/decorative
  const points = [];
  const rows = Math.ceil(count / cols);
  for (let r = 0; r < rows; r++) {
    const rowCols =
      r % 2 === 0
        ? [...Array(cols).keys()]
        : [...Array(cols).keys()].reverse();
    rowCols.forEach((c) => {
      points.push({
        x: (c + 0.5) * (100 / cols),
        y: (r + 0.5) * (100 / rows),
      });
    });
  }
  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="route-overlay pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
    >
      <path
        d={path}
        vectorEffect="non-scaling-stroke"
        className="fill-none stroke-[#392248] stroke-[0.35] opacity-50"
      />
      <path
        d={path}
        vectorEffect="non-scaling-stroke"
        className="route-dash fill-none stroke-[#FF6B35] stroke-[0.35] opacity-55"
        strokeDasharray="1.6 2.2"
      />
      <circle
        r="1.1"
        vectorEffect="non-scaling-stroke"
        className="route-dot fill-[#FFB627] drop-shadow-[0_0_4px_rgba(255,182,39,0.9)]"
      >
        <animateMotion
          dur="14s"
          repeatCount="indefinite"
          path={path}
          rotate="auto"
        />
      </circle>
    </svg>
  );
}


const css = `
@keyframes pulse-dot {
  0% { box-shadow: 0 0 0 0 rgba(255,107,53,0.55); }
  70% { box-shadow: 0 0 0 7px rgba(255,107,53,0); }
  100% { box-shadow: 0 0 0 0 rgba(255,107,53,0); }
}
.badge-dot { animation: pulse-dot 2s ease-out infinite; }

@keyframes shimmer {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
.logo-shimmer { background-size: 200% 100%; animation: shimmer 6s ease-in-out infinite; }

@keyframes logo-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.logo-float { animation: logo-float 5s ease-in-out infinite; }

@keyframes logo-glow-pulse {
  0%, 100% { opacity: 0.7; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.08); }
}
.logo-glow { animation: logo-glow-pulse 4s ease-in-out infinite; }

@media (prefers-reduced-motion: reduce) {
  .badge-dot, .logo-shimmer, .logo-float, .logo-glow { animation: none !important; }
  .route-overlay animateMotion { display: none; }
}
`;

/* ---------- Optional: tailwind.config.js tokens ----------
If you'd rather use named colors than arbitrary values, add this to your
tailwind.config.js theme.extend, then swap e.g. bg-[#FF6B35] -> bg-marigold
throughout this file:

theme: {
  extend: {
    colors: {
      base: "#1B1024",
      "base-soft": "#271633",
      surface: "#2D1B3D",
      "surface-hi": "#392248",
      marigold: "#FF6B35",
      gold: "#FFB627",
      rose: "#FF8FA3",
      parchment: "#F4ECE0",
      "parchment-dim": "#C9BFD4",
    },
    fontFamily: {
      display: ["Space Grotesk", "system-ui", "sans-serif"],
      body: ["Manrope", "system-ui", "sans-serif"],
    },
  },
},
------------------------------------------------------------- */