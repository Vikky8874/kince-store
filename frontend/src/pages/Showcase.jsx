import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import Reveal from "../components/showcase/Reveal";

/* ------------------------------------------------------------------ */
/*  Product data — edit here to re-skin the page for another product   */
/* ------------------------------------------------------------------ */
const PRODUCT = {
  name: "KINCE One",
  price: 89,
  headline: "KINCE One.",
  subhead:
    "The essential, perfected. Featherweight Supima cotton, a tailored drape, and a silhouette that disappears into your day — this is the last basic you’ll ever buy.",
};

const COLORWAYS = [
  { name: "Noir", swatch: "#1d1d1f", dark: true,
    tile: "radial-gradient(120% 120% at 30% 20%, #4b4b50 0%, #26262a 45%, #000000 100%)" },
  { name: "Cloud", swatch: "#e8e8ed", dark: false,
    tile: "radial-gradient(120% 120% at 30% 20%, #ffffff 0%, #e9e9ee 45%, #c9c9d1 100%)" },
  { name: "Deep Indigo", swatch: "#3a4060", dark: true,
    tile: "radial-gradient(120% 120% at 30% 20%, #5b648c 0%, #353d61 45%, #161a2e 100%)" },
  { name: "Clay", swatch: "#b08668", dark: true,
    tile: "radial-gradient(120% 120% at 30% 20%, #d3a988 0%, #a67857 45%, #5e4030 100%)" },
];

const SPECS = [
  { value: "100%", label: "Supima cotton", note: "Extra-long staple fibres, combed twice for a silkier hand-feel." },
  { value: "180", label: "gsm featherweight", note: "Substantial enough to hold its line. Light enough to forget." },
  { value: "38", label: "double-stitched seams", note: "Reinforced at every stress point. Built for the long run." },
  { value: "0", label: "shrinkage", note: "Pre-washed and garment-dyed. True to size, wash after wash." },
];

const SUBNAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Design", href: "#design" },
  { label: "Specs", href: "#specs" },
  { label: "Colorways", href: "#colorways" },
];

const Showcase = () => {
  const [scrollY, setScrollY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [colorway, setColorway] = useState(COLORWAYS[0]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* Scroll-linked hero motion — subtle fade + drift, off for reduced motion */
  const heroOpacity = reducedMotion ? 1 : Math.max(1 - scrollY / 650, 0);
  const heroDrift = reducedMotion ? 0 : Math.min(scrollY * 0.12, 90);
  const heroImgParallax = reducedMotion ? 0 : Math.min(scrollY * 0.08, 60);

  return (
    <div className="bg-white text-[#1d1d1f]">
      {/* ============ Sticky frosted-glass product subnav ============ */}
      <div className="sticky top-[60px] z-30 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4 sm:px-6">
          <a href="#overview" className="text-sm font-semibold tracking-tight text-white">
            {PRODUCT.name}
          </a>
          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-6 md:flex">
              {SUBNAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs font-medium text-white/70 transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <Link to="/collection" className="apple-btn !px-4 !py-1.5 !text-xs">
              Buy
            </Link>
          </div>
        </div>
      </div>
      {/* ============ Full-screen hero ============ */}
      <section
        id="overview"
        className="relative flex min-h-[calc(100vh-108px)] flex-col overflow-hidden bg-black text-white"
      >
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[90vw] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(120,120,140,0.35) 0%, rgba(0,0,0,0) 65%)",
          }}
        />

        <div
          className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-16 text-center sm:pt-24"
          style={{
            opacity: heroOpacity,
            transform: `translateY(${heroDrift}px)`,
            transition: "opacity 0.1s linear",
          }}
        >
          <p className="apple-fade-up text-sm font-semibold tracking-wide text-[#f56300] sm:text-base">
            New
          </p>
          <h1
            className="apple-fade-up mt-3 whitespace-nowrap text-[clamp(2.9rem,11vw,9rem)] font-semibold leading-[0.95] tracking-tightest"
            style={{ animationDelay: "120ms" }}
          >
            {PRODUCT.headline}
          </h1>
          <p
            className="apple-fade-up mx-auto mt-6 max-w-xl text-base font-normal leading-relaxed text-[#a1a1a6] sm:text-xl"
            style={{ animationDelay: "240ms" }}
          >
            {PRODUCT.subhead}
          </p>
          <div
            className="apple-fade-up mt-8 flex flex-wrap items-center justify-center gap-5"
            style={{ animationDelay: "360ms" }}
          >
            <Link to="/collection" className="apple-btn !px-6 !py-2.5 !text-base">
              Buy — ${PRODUCT.price}
            </Link>
            <a
              href="#design"
              className="group inline-flex items-center gap-1 text-base text-[#2997ff] transition-colors duration-300 hover:underline"
            >
              Learn more
              <svg
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Edge-to-edge product photography */}
        <div className="relative mt-auto w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-black to-transparent"
          />
          <img
            src={assets.hero_img}
            alt={`${PRODUCT.name} — editorial look`}
            className="hero-zoom h-[58vh] w-full object-cover object-top sm:h-[64vh]"
            style={{ transform: `translateY(${heroImgParallax}px)` }}
          />
        </div>
      </section>


      {/* ============ Statement — stark white, massive type ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6 py-28 text-center sm:py-40">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#86868b]">
              Why it exists
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tightest text-[#1d1d1f] sm:text-6xl lg:text-7xl">
              Everything you love about your favourite tee —{" "}
              <span className="bg-gradient-to-r from-[#86868b] to-[#c7c7cc] bg-clip-text text-transparent">
                re-engineered to its purest form.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-[#86868b]">
              No logos shouting. No seams twisting. No collar giving up after three
              washes. Just one perfect silhouette, cut from the finest cotton we
              could source.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ Bento grid — Design ============ */}
      <section id="design" className="scroll-mt-28 bg-[#f5f5f7]">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <Reveal className="mb-14 text-center">
            <h2 className="text-4xl font-semibold tracking-tightest text-[#1d1d1f] sm:text-6xl">
              Designed to be felt.
            </h2>
            <p className="apple-subtitle">
              Every choice — fibre, weight, drape, stitch — made on purpose.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {/* Card 1 — large image */}
            <Reveal className="lg:col-span-7">
              <div className="group relative h-full min-h-[420px] overflow-hidden rounded-[28px] bg-white">
                <img
                  src={assets.p_img1}
                  alt="Featherweight knit close-up"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/50 to-transparent p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                    Fabric
                  </p>
                  <p className="mt-2 max-w-sm text-2xl font-semibold leading-snug text-white">
                    Featherweight knit. Air-spun Supima, 180 gsm of almost nothing.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Card 2 — dark stat */}
            <Reveal delay={100} className="lg:col-span-5">
              <div className="flex h-full min-h-[420px] flex-col justify-between rounded-[28px] bg-black p-8 text-white sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                  Tested
                </p>
                <div>
                  <p className="text-7xl font-semibold tracking-tightest sm:text-8xl">24h</p>
                  <p className="mt-4 max-w-xs text-lg leading-relaxed text-[#a1a1a6]">
                    Worn around the clock by our fit panel — softened, never
                    slouched. It keeps its line from 8am to midnight.
                  </p>
                </div>
              </div>
            </Reveal>

