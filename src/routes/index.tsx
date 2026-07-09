import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Facebook,
  FileSignature,
  FileText,
  Gavel,
  Globe2,
  Handshake,
  Landmark,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Scale,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  X,
} from "lucide-react";
import heroImg from "@/assets/hero-lawyer.jpg";
import founderImg from "@/assets/founder-portrait.png";
import strategyImg from "@/assets/strategy-meeting.jpg";
import contractsImg from "@/assets/contracts.jpg";
import finalCtaBg from "@/assets/final-cta-bg.jpg";
import { BJLogo } from "@/components/BJLogo";
import { dict, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

const practiceIcons = [Sparkles, Building2, FileSignature, Handshake, Gavel, ShieldCheck];
const whyIcons = [Clock, Target, ShieldCheck, Users];
const processIcons = [Sparkles, Scale, FileSignature, ShieldCheck];

function LandingPage() {
  const [lang, setLang] = useState<Lang>("es");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const t = dict[lang];
  const slides = t.hero.slides;

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % slides.length), 6500);
    return () => clearInterval(id);
  }, [slides.length]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#practice", label: t.nav.practice },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero — dark navy slider */}
      <section
        id="home"
        className="relative isolate overflow-hidden bg-[var(--navy)] text-white"
      >
        {/* Background image with heavy dark overlay */}
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImg}
            alt=""
            aria-hidden
            className="h-full w-full object-cover opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, oklch(0.18 0.07 260) 0%, oklch(0.22 0.08 260 / 0.95) 40%, oklch(0.25 0.09 260 / 0.7) 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "radial-gradient(ellipse at 50% 30%, black 30%, transparent 80%)",
            }}
          />
          <div
            className="absolute -right-40 top-20 h-[520px] w-[520px] rounded-full opacity-40 blur-3xl"
            style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--gold) 45%, transparent), transparent 70%)" }}
          />
        </div>

        {/* Floating pill nav */}
        <div className="container-lux relative z-20 pt-6">
          <div
            className={`mx-auto flex h-16 items-center justify-between gap-6 rounded-full border border-white/10 px-3 pl-6 transition-all duration-500 ${
              scrolled ? "bg-[var(--navy)]/85 backdrop-blur-xl shadow-2xl" : "bg-white/[0.04] backdrop-blur-md"
            }`}
          >
            <a href="#home" className="shrink-0">
              <BJLogo variant="light" size="sm" />


            </a>
            <nav className="hidden items-center gap-8 lg:flex">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="group relative text-sm font-medium text-white/75 transition-colors hover:text-white"
                >
                  {l.label}
                  <span className="absolute inset-x-0 -bottom-1.5 mx-auto h-px w-0 bg-[var(--gold)] transition-all duration-500 group-hover:w-full" />
                </a>
              ))}
            </nav>
            <div className="hidden items-center gap-4 lg:flex">
              <LangSwitcher lang={lang} setLang={setLang} />
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-semibold text-[var(--navy)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-gold)]"
              >
                {t.nav.cta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
          {menuOpen && (
            <div className="mt-3 rounded-3xl border border-white/10 bg-[var(--navy)]/95 p-6 backdrop-blur-xl lg:hidden">
              <div className="flex flex-col gap-4">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-base font-medium text-white/85"
                  >
                    {l.label}
                  </a>
                ))}
                <div className="pt-2">
                  <LangSwitcher lang={lang} setLang={setLang} />
                </div>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-semibold text-[var(--navy)]"
                >
                  {t.nav.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Slider content */}
        <div className="container-lux relative z-10 grid gap-12 pb-20 pt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:pb-28 lg:pt-24">
          {/* LEFT — slide */}
          <div className="relative min-h-[520px]">
            {slides.map((s, i) => (
              <div
                key={i}
                className={`transition-all duration-700 ease-out ${
                  i === slide
                    ? "relative opacity-100 translate-y-0"
                    : "pointer-events-none absolute inset-0 opacity-0 translate-y-4"
                }`}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-white/80 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                  {t.hero.eyebrow}
                </div>
                <div className="mt-4">
                  <span className="inline-flex items-center rounded-full border border-[var(--gold)]/40 bg-[var(--gold)]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">
                    {s.tag}
                  </span>
                </div>
                <h1 className="mt-6 max-w-2xl font-display text-[2.4rem] font-medium leading-[1.05] text-white sm:text-[3.2rem] lg:text-[4rem]">
                  {s.title}
                </h1>
                <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-white/70">
                  {s.desc}
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-7 py-3.5 text-sm font-semibold text-[var(--navy)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-gold)]"
                  >
                    {s.primary}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#practice"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white hover:text-[var(--navy)]"
                  >
                    {s.secondary}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}

            {/* Slider controls */}
            <div className="absolute inset-x-0 -bottom-2 flex items-center justify-between gap-6 pt-10 lg:relative lg:mt-14 lg:inset-auto">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSlide((s) => (s - 1 + slides.length) % slides.length)}
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-all hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--navy)]"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setSlide((s) => (s + 1) % slides.length)}
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-all hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--navy)]"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <div className="ml-4 flex items-center gap-2">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSlide(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-1 rounded-full transition-all ${
                        i === slide ? "w-10 bg-[var(--gold)]" : "w-5 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="font-display text-sm tracking-[0.28em] text-white/60">
                {String(slide + 1).padStart(2, "0")}
                <span className="mx-2 text-white/25">/</span>
                {String(slides.length).padStart(2, "0")}
              </div>
            </div>
          </div>

          {/* RIGHT — stacked info cards */}
          <div className="flex flex-col gap-4 lg:pt-4">
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition-all hover:border-[var(--gold)]/40">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/60">
                  {t.hero.sideCards.liveTag}
                </div>
                <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-emerald-300/90">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Live
                </span>
              </div>
              <div className="mt-5 font-display text-5xl font-medium leading-none text-[var(--gold)]">
                {t.hero.sideCards.liveValue}
              </div>
              <div className="mt-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white/70">
                {t.hero.sideCards.liveLabel}
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/70">
                <Award className="h-4 w-4 text-[var(--gold)]" />
                {t.hero.sideCards.liveBadge}
              </div>
            </div>

            <div className="group flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition-all hover:border-[var(--gold)]/40">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--gold)]/15 text-[var(--gold)]">
                <MapPin className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/50">
                  {t.hero.sideCards.officesTag}
                </div>
                <div className="mt-1 font-display text-base font-medium text-white">
                  {t.hero.sideCards.officesTitle}
                </div>
                <div className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-white/60">
                  {t.hero.sideCards.officesLabel}
                </div>
              </div>
            </div>

            <div className="group flex items-start gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition-all hover:border-[var(--gold)]/40">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--gold)]/15 text-[var(--gold)]">
                <Languages className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-base font-medium text-white">
                  {t.hero.sideCards.langsTitle}
                </div>
                <div className="mt-2 text-[11px] leading-relaxed tracking-[0.14em] text-white/60">
                  {t.hero.sideCards.langsList}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust strip inside hero footer */}
        <div className="relative z-10 border-t border-white/10 bg-black/20 backdrop-blur">
          <div className="container-lux flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/50">
            <span className="flex items-center gap-2 text-white/70">
              <span className="h-1 w-1 rounded-full bg-[var(--gold)]" />
              {lang === "es" ? "Confían en nosotros" : "Trusted by"}
            </span>
            <span>Startups</span>
            <span className="opacity-30">/</span>
            <span>{lang === "es" ? "Corporaciones" : "Corporations"}</span>
            <span className="opacity-30">/</span>
            <span>{lang === "es" ? "Inversionistas" : "Investors"}</span>
            <span className="opacity-30">/</span>
            <span>{lang === "es" ? "Empresas Internacionales" : "International Firms"}</span>
            <span className="opacity-30">/</span>
            <span>SMEs</span>
          </div>
        </div>
      </section>

      {/* Banner — Protect Your Business */}
      <section className="relative overflow-hidden bg-background py-24 sm:py-28">
        <div className="absolute inset-0 hero-grid-bg opacity-60" />
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--gold)]/15 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[var(--navy)]/10 blur-3xl" />
        <div className="container-lux relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--navy)]/15 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--navy)] backdrop-blur">
              <Scale className="h-3.5 w-3.5 text-[var(--gold)]" />
              {lang === "es" ? "Firma Legal · Quito, Ecuador" : "Law Firm · Quito, Ecuador"}
            </div>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] text-[var(--navy)] sm:text-5xl md:text-6xl">
              {lang === "es" ? "Proteja su Empresa." : "Protect Your Business."}
              <br />
              <span className="italic text-[var(--gold)]">
                {lang === "es" ? "Proteja sus Ideas." : "Protect Your Ideas."}
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {lang === "es"
                ? "Derecho Empresarial, Propiedad Intelectual, Contratos de Franquicia y Contratos Comerciales diseñados para empresas ambiciosas en Ecuador y mercados internacionales."
                : "Business Law, Intellectual Property, Franchise Agreements and Commercial Contracts tailored for ambitious companies in Ecuador and international markets."}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href="#contact" className="btn-gold">
                <Calendar className="h-4 w-4" />
                {lang === "es" ? "Agendar Consulta" : "Book a Consultation"}
              </a>
              <a href="#practice" className="btn-outline-navy">
                {lang === "es" ? "Explorar Áreas" : "Explore Areas"}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>



      {/* SECTION 02 — Why Clients Choose Us */}
      <section className="relative overflow-hidden bg-secondary py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
          <div className="relative">
            <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-[var(--gold)]/20 to-[var(--navy)]/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-[20px] border border-white shadow-[var(--shadow-elegant)]">
              <img
                src={strategyImg}
                alt={lang === "es" ? "Abogados discutiendo estrategia legal" : "Lawyers discussing legal strategy"}
                width={1280}
                height={1024}
                loading="lazy"
                className="h-[520px] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[var(--navy)]/40 via-transparent to-transparent" />
            </div>
            <div className="glass-card absolute -bottom-6 -right-4 hidden max-w-[240px] rounded-2xl p-5 md:block">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--gold)]/15 text-[var(--navy)]">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-lg font-semibold text-primary">SENADI</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {lang === "es" ? "Agentes registrados" : "Registered agents"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--navy-soft)]">
              <span className="h-px w-8 bg-[var(--gold)]" />
              {t.why.eyebrow}
            </div>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-primary sm:text-[2.75rem]">
              {t.why.title}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.why.items.map((item, i) => {
                const Icon = whyIcons[i] ?? ShieldCheck;
                return (
                  <div
                    key={item.t}
                    className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold)]/40 hover:shadow-[var(--shadow-elegant)]"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--gold)]/30 bg-[var(--gold)]/10 text-[var(--navy)] transition-colors group-hover:bg-[var(--gold)] group-hover:text-[var(--navy)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-primary">
                      {item.t}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.d}
                    </p>
                    <span className="pointer-events-none absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--gold)] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — Practice Areas (luxury cards) */}
      <section id="practice" className="relative py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--navy) 1px, transparent 1px), linear-gradient(to bottom, var(--navy) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          }}
        />
        <div className="container-lux relative">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--navy-soft)]">
              <span className="h-px w-8 bg-[var(--gold)]" />
              {t.practice.eyebrow}
              <span className="h-px w-8 bg-[var(--gold)]" />
            </div>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-primary sm:text-5xl">
              {t.practice.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {t.practice.desc}
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {t.practice.items.map((item, i) => {
              const Icon = practiceIcons[i] ?? Sparkles;
              return (
                <article
                  key={item.t}
                  className="group relative overflow-hidden rounded-[20px] border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--gold)]/50 hover:shadow-[var(--shadow-elegant)]"
                >
                  {/* Gold accent glow */}
                  <span className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--gold)]/20 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
                  {/* Gold top border reveal */}
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[var(--gold)] via-[var(--gold)] to-transparent transition-transform duration-700 group-hover:scale-x-100" />

                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[var(--gold)]/30 bg-[var(--gold)]/10 text-[var(--navy)] transition-all duration-500 group-hover:rotate-[-6deg] group-hover:border-[var(--gold)] group-hover:bg-[var(--gold)]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-xs font-medium uppercase tracking-[0.24em] text-[var(--navy-soft)]/70">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-2xl font-medium leading-tight text-primary">
                    {item.t}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.d}
                  </p>

                  <div className="mt-8 flex items-center justify-between border-t border-border pt-5 text-sm">
                    <a
                      href="#contact"
                      className="inline-flex items-center font-semibold text-primary transition-colors group-hover:text-[var(--navy)]"
                    >
                      {lang === "es" ? "Saber más" : "Learn More"}
                    </a>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-border text-[var(--navy-soft)] transition-all duration-300 group-hover:border-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-[var(--navy)]">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>

                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04 — Our Process (timeline) */}
      <section className="relative overflow-hidden bg-secondary py-28">
        <div className="container-lux">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--navy-soft)]">
              <span className="h-px w-8 bg-[var(--gold)]" />
              {t.process.eyebrow}
              <span className="h-px w-8 bg-[var(--gold)]" />
            </div>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-primary sm:text-5xl">
              {t.process.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {t.process.desc}
            </p>
          </div>

          <div className="relative mt-20">
            {/* Horizontal line */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-6 right-6 top-8 hidden h-px bg-gradient-to-r from-transparent via-[var(--gold)]/50 to-transparent lg:block"
            />
            <div className="grid gap-10 lg:grid-cols-4 lg:gap-6">
              {t.process.steps.map((step, i) => {
                const Icon = processIcons[i] ?? Sparkles;
                return (
                  <div key={step.t} className="group relative text-center">
                    <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-[var(--gold)]/40 bg-background shadow-[var(--shadow-soft)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[var(--gold)]">
                      <Icon className="h-6 w-6 text-[var(--navy)] transition-colors group-hover:text-[var(--gold)]" />
                      <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-[var(--gold)] font-display text-[11px] font-semibold text-[var(--navy)]">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-lg font-semibold text-primary">
                      {step.t}
                    </h3>
                    <p className="mx-auto mt-2 max-w-[240px] text-sm leading-relaxed text-muted-foreground">
                      {step.d}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — Statistics */}
      <section className="relative overflow-hidden bg-[var(--navy)] py-24 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, color-mix(in oklab, var(--gold) 45%, transparent), transparent 45%), radial-gradient(circle at 80% 80%, color-mix(in oklab, white 15%, transparent), transparent 50%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />

        <div className="container-lux relative">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--gold)]">
              <span className="h-px w-8 bg-[var(--gold)]" />
              {t.stats.eyebrow}
              <span className="h-px w-8 bg-[var(--gold)]" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-medium leading-tight sm:text-4xl">
              {t.stats.title}
            </h2>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {t.stats.items.map((s) => (
              <div key={s.l} className="group bg-[var(--navy)] p-10 text-center transition-colors hover:bg-[var(--navy-soft)]">
                <CountUp value={s.v} className="font-display text-5xl font-medium leading-none text-[var(--gold)] sm:text-6xl" />
                <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — Meet the Founder */}
      <section id="about" className="relative overflow-hidden bg-background py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div className="relative">
            <div className="absolute -inset-4 rounded-[24px] bg-gradient-to-br from-[var(--gold)]/25 to-[var(--navy)]/10 blur-2xl" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] border border-white shadow-[var(--shadow-elegant)] bg-[var(--navy)]">
              <img
                src={founderImg}
                alt={t.founder.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out hover:scale-[1.03]"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--navy)]/90 via-[var(--navy)]/40 to-transparent p-6">
                <div className="font-display text-xl font-medium text-white">
                  {t.founder.title}
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-[0.22em] text-white/70">
                  {t.founder.role}
                </div>
              </div>
            </div>
            <div className="glass-card absolute -right-4 top-8 hidden rounded-2xl p-5 md:block">
              <div className="flex items-center gap-3">
                <Landmark className="h-6 w-6 text-[var(--gold)]" />
                <div>
                  <div className="font-display text-lg font-semibold text-primary">20+</div>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {lang === "es" ? "Años ejerciendo" : "Years practicing"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--navy-soft)]">
              <span className="h-px w-8 bg-[var(--gold)]" />
              {t.founder.eyebrow}
            </div>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-primary sm:text-5xl">
              {t.founder.title}
            </h2>
            <div className="mt-2 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
              {t.founder.role}
            </div>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>{t.founder.p1}</p>
              <p>{t.founder.p2}</p>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--navy)]/20 bg-white px-6 py-3 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:border-[var(--navy)] hover:shadow-[var(--shadow-soft)]">
                <Linkedin className="h-4 w-4" />
                {t.founder.linkedin}
              </a>
              <a href="#contact" className="btn-gold">
                {t.founder.book}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — Testimonials */}
      <TestimonialsSection items={t.testimonials.items} eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />

      {/* SECTION 08 — Featured Practice Highlight */}
      <section className="relative overflow-hidden bg-[var(--navy)] py-28 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 90% 10%, color-mix(in oklab, var(--gold) 40%, transparent), transparent 45%)",
          }}
        />
        <div className="container-lux relative grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-[var(--gold)]/25 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[20px] border border-white/15 shadow-[var(--shadow-elegant)]">
              <img
                src={contractsImg}
                alt={lang === "es" ? "Firma de contrato" : "Signing a contract"}
                width={1280}
                height={1024}
                loading="lazy"
                className="h-[520px] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[var(--navy)]/60 via-transparent to-transparent" />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--gold)]">
              <span className="h-px w-8 bg-[var(--gold)]" />
              {t.featured.eyebrow}
            </div>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">
              {t.featured.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
              {t.featured.desc}
            </p>
            <ul className="mt-8 space-y-3">
              {t.featured.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-white/85">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--gold)]/20 text-[var(--gold)]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <a href="#contact" className="btn-gold">
                {t.featured.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — FAQ */}
      <section className="relative bg-background py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--navy-soft)]">
              <span className="h-px w-8 bg-[var(--gold)]" />
              {t.faq.eyebrow}
            </div>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-primary sm:text-5xl">
              {t.faq.title}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              {lang === "es"
                ? "Si tiene otra consulta, escríbanos y un socio le responderá directamente."
                : "If you have another question, write to us and a partner will reply directly."}
            </p>
            <a href="#contact" className="mt-8 inline-flex btn-outline-navy">
              {lang === "es" ? "Hablar con un socio" : "Talk to a partner"}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <FaqList items={t.faq.items} />
        </div>
      </section>




      {/* SECTION 11 — Awards & Recognition */}
      <section className="relative bg-background py-28">
        <div className="container-lux">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--navy-soft)]">
              <span className="h-px w-8 bg-[var(--gold)]" />
              {t.awards.eyebrow}
              <span className="h-px w-8 bg-[var(--gold)]" />
            </div>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-primary sm:text-5xl">
              {t.awards.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {t.awards.desc}
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {t.awards.items.map((it, i) => {
              const Icons = [Trophy, ShieldCheck, Landmark, Handshake, Scale];
              const Icon = Icons[i] ?? Trophy;
              return (
                <article
                  key={it.t}
                  className="group relative overflow-hidden rounded-[20px] border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--gold)]/50 hover:shadow-[var(--shadow-elegant)]"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[var(--gold)] to-transparent transition-transform duration-700 group-hover:scale-x-100" />
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-[var(--gold)]/30 bg-[var(--gold)]/10 text-[var(--navy)] transition-all group-hover:rotate-[-6deg] group-hover:bg-[var(--gold)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold leading-snug text-primary">
                    {it.t}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {it.d}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 12 — Why IP Matters (split) */}
      <section className="relative overflow-hidden bg-secondary py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="relative">
            <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-[var(--gold)]/20 to-[var(--navy)]/10 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              {t.ipMatters.leftItems.map((it, i) => {
                const Icons = [Award, Sparkles, FileSignature, ShieldCheck];
                const Icon = Icons[i] ?? Award;
                return (
                  <div
                    key={it.t}
                    className={`group relative overflow-hidden rounded-[20px] border border-white bg-card p-6 shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] ${i % 2 === 1 ? "translate-y-6" : ""}`}
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--navy)] text-[var(--gold)] transition-all group-hover:bg-[var(--gold)] group-hover:text-[var(--navy)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="mt-5 font-display text-base font-semibold text-primary">{it.t}</div>
                    <div className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{it.d}</div>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--navy-soft)]">
              <span className="h-px w-8 bg-[var(--gold)]" />
              {t.ipMatters.eyebrow}
            </div>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-primary sm:text-[2.75rem]">
              {t.ipMatters.title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              {t.ipMatters.desc}
            </p>
            <div className="mt-9">
              <a href="#booking" className="btn-gold">
                {t.ipMatters.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — Consultation (merged Booking + Contact) */}
      <section id="contact" className="relative overflow-hidden bg-[var(--navy)] py-24 sm:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--gold) 55%, transparent), transparent 65%)" }}
        />

        <div id="booking" className="container-lux relative">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--gold)]">
              <span className="h-px w-8 bg-[var(--gold)]" />
              {t.booking.eyebrow}
              <span className="h-px w-8 bg-[var(--gold)]" />
            </div>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-white sm:text-5xl">
              {t.booking.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/70">
              {t.booking.desc}
            </p>
          </div>

          <div className="mx-auto mt-14 max-w-6xl overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur-sm lg:grid lg:grid-cols-[0.85fr_1.15fr]">
            {/* Left: info panel */}
            <div className="relative p-8 sm:p-10 lg:p-12">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{ backgroundImage: "radial-gradient(circle at 0% 100%, color-mix(in oklab, var(--gold) 35%, transparent), transparent 55%)" }}
              />
              <div className="relative">
                <div className="font-display text-xl font-medium text-white">
                  {t.contactSec.infoTitle}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {t.contactSec.desc}
                </p>

                <div className="mt-8 space-y-3">
                  {t.contactSec.info.map((row, i) => {
                    const Icons = [Phone, Mail, MapPin, MessageCircle];
                    const Icon = Icons[i] ?? Phone;
                    return (
                      <div key={row.k} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all hover:border-[var(--gold)]/40 hover:bg-white/[0.07]">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--gold)]/15 text-[var(--gold)] transition-colors group-hover:bg-[var(--gold)] group-hover:text-[var(--navy)]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">{row.k}</div>
                          <div className="mt-0.5 truncate text-sm text-white">{row.v}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-10 border-t border-white/10 pt-6">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/60">{t.contactSec.socialTitle}</div>
                  <div className="mt-4 flex gap-3">
                    {[
                      { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                      { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                      { icon: MessageCircle, href: "https://wa.me/593990000000", label: "WhatsApp" },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-all hover:-translate-y-0.5 hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--navy)]"
                      >
                        <s.icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: form panel */}
            <div className="relative border-t border-white/10 bg-[var(--cream,#faf7f0)] p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <BookingForm t={t} />
            </div>
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer className="relative overflow-hidden bg-[var(--navy)] pt-20 pb-8 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse at top, black 40%, transparent 80%)",
          }}
        />
        <div className="container-lux relative">
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.2fr]">
            <div>
              <div>
                <BJLogo variant="light" />

              </div>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
                {t.footerX.tagline}
              </p>
              <div className="mt-6 flex gap-3">
                {[Linkedin, Facebook, MessageCircle].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-white/70 transition-all hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--navy)]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <FooterColDark title={t.footerX.company} items={[t.nav.home, t.nav.about, t.nav.practice, t.nav.contact]} />
            <FooterColDark title={t.footerX.practice} items={t.practice.items.slice(0, 5).map((i) => i.t)} />
            <FooterColDark title={t.footerX.resources} items={t.footerX.resourceLinks as unknown as string[]} />
            <div>
              <div className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-white">
                {t.footerX.newsletter}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/60">{t.footerX.newsletterDesc}</p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-5 flex overflow-hidden rounded-full border border-white/15 bg-white/[0.04] p-1 backdrop-blur transition-all focus-within:border-[var(--gold)]/50"
              >
                <input
                  type="email"
                  required
                  aria-label={t.footerX.newsletterPh}
                  placeholder={t.footerX.newsletterPh}
                  className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
                <button className="rounded-full bg-[var(--gold)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--navy)] transition-transform hover:-translate-y-0.5">
                  {t.footerX.newsletterCta}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
            <div>© {new Date().getFullYear()} Benítez Jaramillo Abogados. {t.footer.rights}</div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href="#" className="transition-colors hover:text-white">{t.footerX.privacy}</a>
              <a href="#" className="transition-colors hover:text-white">{t.footerX.terms}</a>
              <LangSwitcherDark lang={lang} setLang={setLang} />
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <WhatsAppFab lang={lang} t={t} />
      {/* Sticky mobile CTA */}
      <a
        href="#booking"
        className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3.5 text-sm font-semibold text-[var(--navy)] shadow-[var(--shadow-gold)] transition-transform hover:-translate-y-0.5 sm:hidden"
      >
        <Calendar className="h-4 w-4" />
        {t.nav.cta}
      </a>
    </div>
  );
}

/* ---------- Booking Form ---------- */
function BookingForm({ t }: { t: (typeof dict)[Lang] }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const f = t.booking.form;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  }

  if (sent) {
    return (
      <div className="flex min-h-[440px] flex-col items-center justify-center text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-[var(--gold)]/15 text-[var(--gold)] animate-fade-up">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-medium text-primary">
          {t.booking.success}
        </h3>
        <button
          onClick={() => setSent(false)}
          className="mt-8 btn-outline-navy"
        >
          <ArrowRight className="h-4 w-4 rotate-180" />
          {t.booking.form.submit}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--navy)] text-[var(--gold)]">
          <Calendar className="h-5 w-5" />
        </span>
        <div>
          <div className="font-display text-lg font-semibold text-primary">
            {t.booking.eyebrow}
          </div>
          <div className="text-xs text-muted-foreground">
            {t.booking.title}
          </div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FloatInput label={f.name} name="name" required placeholder="Ej. Juan Pérez" />
        <FloatInput label={f.email} name="email" type="email" required placeholder="tu@correo.com" />
        <FloatInput label={f.phone} name="phone" type="tel" placeholder="+593 99 000 0000" />
        <FloatInput label={f.business} name="business" placeholder="Nombre de tu empresa" />
        <FloatSelect label={f.issue} name="issue" options={f.issueOptions as unknown as string[]} required />
        <FloatInput label={f.date} name="date" type="date" required />
        <div className="sm:col-span-2">
          <FloatTextarea label={f.message} name="message" rows={4} placeholder="Describa brevemente su situación o consulta..." />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold mt-6 w-full disabled:opacity-70"
      >
        {loading ? (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[var(--navy)]/30 border-t-[var(--navy)]" />
        ) : (
          <Calendar className="h-4 w-4" />
        )}
        {f.submit}
      </button>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        <ShieldCheck className="h-3 w-3 text-[var(--gold)]" />
        100% Confidencial
      </p>
    </form>
  );
}



/* ---------- Contact Form ---------- */
function ContactForm({ t }: { t: (typeof dict)[Lang] }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const f = t.contactSec.form;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  }

  if (sent) {
    return (
      <div className="relative overflow-hidden rounded-[24px] border border-border bg-card p-10 shadow-[var(--shadow-elegant)]">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--gold)]/15 text-[var(--gold)] animate-fade-up">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="mt-6 font-display text-2xl font-medium text-primary">
            {f.success}
          </h3>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[var(--shadow-elegant)] sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <FloatInput label={f.name} name="name" required />
        <FloatInput label={f.email} name="email" type="email" required />
        <FloatInput label={f.phone} name="phone" type="tel" />
        <FloatInput label={f.company} name="company" />
        <div className="sm:col-span-2">
          <FloatSelect label={f.service} name="service" options={f.serviceOptions as unknown as string[]} required />
        </div>
        <div className="sm:col-span-2">
          <FloatTextarea label={f.message} name="message" rows={5} required />
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="btn-gold mt-6 w-full disabled:opacity-70"
      >
        {loading ? (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[var(--navy)]/30 border-t-[var(--navy)]" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {f.submit}
      </button>
    </form>
  );
}

/* ---------- Floating-label inputs ---------- */
function FloatInput({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="group relative block">
      <span className="mb-1.5 flex items-center text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--navy)]">
        {label}
        {required && <span className="ml-1 text-[var(--gold)]">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-border bg-white/70 px-4 py-3 text-sm text-primary placeholder:text-muted-foreground/60 outline-none transition-all focus:border-[var(--gold)] focus:bg-white focus:ring-2 focus:ring-[var(--gold)]/25"
      />
    </label>
  );
}
function FloatTextarea({
  label,
  name,
  rows = 4,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  rows?: number;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="group relative block">
      <span className="mb-1.5 flex items-center text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--navy)]">
        {label}
        {required && <span className="ml-1 text-[var(--gold)]">*</span>}
      </span>
      <textarea
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        className="w-full resize-none rounded-2xl border border-border bg-white/70 px-4 py-3 text-sm text-primary placeholder:text-muted-foreground/60 outline-none transition-all focus:border-[var(--gold)] focus:bg-white focus:ring-2 focus:ring-[var(--gold)]/25"
      />
    </label>
  );
}


function FloatSelect({ label, name, options, required }: { label: string; name: string; options: string[]; required?: boolean }) {
  return (
    <label className="group relative block">
      <span className="mb-1.5 flex items-center text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--navy)]">
        {label}{required && <span className="ml-1 text-[var(--gold)]">*</span>}
      </span>
      <div className="relative">
        <select
          name={name}
          required={required}
          defaultValue=""
          className="w-full appearance-none rounded-2xl border border-border bg-white/70 px-4 py-3 pr-10 text-sm text-primary outline-none transition-all focus:border-[var(--gold)] focus:bg-white focus:ring-2 focus:ring-[var(--gold)]/25"
        >
          <option value="" disabled hidden>Seleccione una opción</option>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      </div>
    </label>
  );
}


/* ---------- WhatsApp Floating Button ---------- */
function WhatsAppFab({ lang, t }: { lang: Lang; t: (typeof dict)[Lang] }) {
  const [open, setOpen] = useState(false);
  const url = `https://wa.me/593990000000?text=${encodeURIComponent(t.whatsapp.msg)}`;
  return (
    <div className="fixed bottom-24 right-4 z-40 sm:bottom-6 sm:right-6">
      {open && (
        <div className="absolute bottom-16 right-0 w-64 origin-bottom-right animate-fade-up rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-elegant)]">
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
              <MessageCircle className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-display text-sm font-semibold text-primary">{t.whatsapp.tooltip}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{t.whatsapp.subtitle}</div>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                {lang === "es" ? "Escribir ahora" : "Chat now"}
              </a>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:text-primary"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={t.whatsapp.aria}
        className="group grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-[var(--shadow-elegant)] ring-2 ring-white/40 transition-all hover:-translate-y-1 hover:bg-emerald-600"
      >
        <MessageCircle className="h-6 w-6 transition-transform group-hover:rotate-6" />
        <span className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-500/40" />
      </button>
    </div>
  );
}

function LangSwitcherDark({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] p-1 backdrop-blur">
      {(["es", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-widest transition-all ${
            lang === l ? "bg-[var(--gold)] text-[var(--navy)]" : "text-white/60 hover:text-white"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function FooterColDark({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-white">
        {title}
      </div>
      <ul className="mt-4 space-y-2.5 text-sm text-white/60">
        {items.map((it) => (
          <li key={it}>
            <a href="#" className="transition-colors hover:text-[var(--gold)]">{it}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}


function LangSwitcher({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="inline-flex items-center rounded-full border border-border bg-white/70 p-1 backdrop-blur">
      {(["es", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest transition-all ${
            lang === l
              ? "bg-primary text-white shadow-sm"
              : "text-foreground/60 hover:text-primary"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-primary">
        {title}
      </div>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- SectorMark: abstract monochrome placeholder logos ---------- */
function SectorMark({ index }: { index: number }) {
  const common = "h-6 w-auto text-primary/80 transition-colors group-hover:text-primary";
  switch (index % 8) {
    case 0:
      return (
        <svg viewBox="0 0 80 24" className={common} fill="none">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M20 12h56" stroke="currentColor" strokeWidth="1.8" />
          <text x="26" y="16" fontSize="11" fontFamily="serif" fontWeight="600" fill="currentColor">NOVA</text>
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 80 24" className={common} fill="none">
          <path d="M4 20 L12 4 L20 20 Z" stroke="currentColor" strokeWidth="1.8" />
          <text x="26" y="16" fontSize="11" fontFamily="serif" fontWeight="600" fill="currentColor">MERIDIAN</text>
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 80 24" className={common} fill="none">
          <rect x="4" y="5" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 12h14M11 5v14" stroke="currentColor" strokeWidth="1.4" />
          <text x="24" y="16" fontSize="11" fontFamily="serif" fontWeight="600" fill="currentColor">ARIA</text>
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 80 24" className={common} fill="none">
          <path d="M4 18 L10 6 L16 18 L22 6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <text x="28" y="16" fontSize="11" fontFamily="serif" fontWeight="600" fill="currentColor">VERTEX</text>
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 80 24" className={common} fill="none">
          <circle cx="10" cy="12" r="6" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16" cy="12" r="6" stroke="currentColor" strokeWidth="1.8" />
          <text x="26" y="16" fontSize="11" fontFamily="serif" fontWeight="600" fill="currentColor">ATLAS</text>
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 80 24" className={common} fill="none">
          <path d="M4 20 Q12 4 20 20" stroke="currentColor" strokeWidth="1.8" fill="none" />
          <text x="26" y="16" fontSize="11" fontFamily="serif" fontWeight="600" fill="currentColor">LUMEN</text>
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 80 24" className={common} fill="none">
          <rect x="4" y="6" width="16" height="12" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 6 L12 14 L20 6" stroke="currentColor" strokeWidth="1.4" />
          <text x="26" y="16" fontSize="11" fontFamily="serif" fontWeight="600" fill="currentColor">HORIZON</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 24" className={common} fill="none">
          <path d="M4 18 L4 6 L20 18 L20 6" stroke="currentColor" strokeWidth="1.8" />
          <text x="26" y="16" fontSize="11" fontFamily="serif" fontWeight="600" fill="currentColor">KEYSTONE</text>
        </svg>
      );
  }
}

/* ---------- CountUp: animated numeric counter, respects suffix ---------- */
function CountUp({ value, className }: { value: string; className?: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    let started = false;
    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !started) {
            started = true;
            const duration = 1600;
            const start = performance.now();
            const tick = (now: number) => {
              const p = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setN(Math.round(target * eased));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <div ref={ref} className={className}>
      {n}
      {suffix}
    </div>
  );
}

/* ---------- Testimonials slider ---------- */
function TestimonialsSection({
  items,
  eyebrow,
  title,
}: {
  items: readonly { readonly q: string; readonly n: string; readonly c: string }[];
  eyebrow: string;
  title: string;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <section className="relative overflow-hidden bg-background py-28">
      <div className="container-lux">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[var(--navy-soft)]">
            <span className="h-px w-8 bg-[var(--gold)]" />
            {eyebrow}
            <span className="h-px w-8 bg-[var(--gold)]" />
          </div>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-primary sm:text-5xl">
            {title}
          </h2>
        </div>

        <div className="relative mx-auto mt-16 max-w-4xl">
          <Quote className="absolute -left-2 -top-6 h-20 w-20 text-[var(--gold)]/25" aria-hidden />
          <div className="relative min-h-[360px] overflow-hidden rounded-[24px] border border-border bg-card p-10 shadow-[var(--shadow-elegant)] sm:min-h-[320px] sm:p-14">
            {items.map((t, idx) => {
              const active = idx === i;
              return (
                <figure
                  key={idx}
                  aria-hidden={!active}
                  className={`absolute inset-0 flex flex-col p-10 transition-all ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-14 ${
                    active
                      ? "pointer-events-auto translate-y-0 opacity-100 duration-[900ms]"
                      : "pointer-events-none translate-y-4 opacity-0 duration-500"
                  }`}
                >
                  <div className="flex gap-0.5 text-[var(--gold)]">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-6 font-display text-2xl leading-[1.35] text-primary sm:text-3xl">
                    “{t.q}”
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-4 border-t border-border pt-6">
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[var(--navy)] to-[var(--navy-soft)] font-display text-sm font-semibold text-[var(--gold)]">
                      {t.n.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                    </div>
                    <div>
                      <div className="font-semibold text-primary">{t.n}</div>
                      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.c}</div>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>


          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={() => setI((x) => (x - 1 + items.length) % items.length)}
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-primary transition-all hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--navy)]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Testimonial ${idx + 1}`}
                className={`h-1 rounded-full transition-all ${idx === i ? "w-10 bg-[var(--gold)]" : "w-5 bg-border hover:bg-[var(--navy-soft)]/40"}`}
              />
            ))}
            <button
              onClick={() => setI((x) => (x + 1) % items.length)}
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-primary transition-all hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--navy)]"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ accordion ---------- */
function FaqList({ items }: { items: readonly { readonly q: string; readonly a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="group">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-secondary"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base font-medium text-primary sm:text-lg">
                {it.q}
              </span>
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-primary transition-all duration-500 ${isOpen ? "rotate-180 border-[var(--gold)] bg-[var(--gold)] text-[var(--navy)]" : ""}`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            <div
              className="grid overflow-hidden px-6 transition-[grid-template-rows,opacity,padding] duration-500 ease-out"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
                paddingBottom: isOpen ? "1.5rem" : "0",
              }}
            >
              <div className="min-h-0 text-sm leading-relaxed text-muted-foreground">
                {it.a}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
