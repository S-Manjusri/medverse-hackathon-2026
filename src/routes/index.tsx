import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Menu, X, ArrowRight, Calendar, MapPin, Phone, Mail, Globe, Linkedin,
  Twitter, Facebook, Instagram, ChevronDown, ChevronUp, Sparkles, Brain,
  Code2, Rocket, Users, Presentation, Wrench, PackageOpen, Trophy, Handshake,
  Stethoscope, Activity, Cpu, HeartPulse, ShieldCheck, Building2, Car, Hotel,
  Plane, Clock, Star, ArrowUp, Send, CheckCircle2,
} from "lucide-react";
import logoAsset from "@/assets/medverse-logo.asset.json";
import heroBg from "@/assets/hero-bg.jpg";
import hackathonBg from "@/assets/hackathon-bg.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Medverse Hospital Growth Summit 2026 — Connect · Innovate · Transform" },
      { name: "description", content: "Join Medverse 2026, a premier two-day healthcare innovation summit & hackathon on 26–27 September 2026 at Shree Varalakshmi Mahaal, Salem, Tamil Nadu." },
      { property: "og:title", content: "Medverse Hospital Growth Summit 2026" },
      { property: "og:description", content: "The Future of Healthcare Innovation & Collaboration. 26–27 Sept 2026, Salem." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const NAV = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Agenda", id: "agenda" },
  { label: "Speakers", id: "speakers" },
  { label: "Hackathon", id: "hackathon" },
  { label: "Sponsors", id: "sponsors" },
  { label: "Venue", id: "venue" },
  { label: "Register", id: "register" },
  { label: "Contact", id: "contact" },
];

const EVENT_DATE = new Date("2026-09-26T09:00:00+05:30");

function Logo({ className = "h-10" }: { className?: string }) {
  return <img src={logoAsset.url} alt="Medverse Hospital Growth Summit 2026" className={className} width={200} height={80} />;
}

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Home() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      <div className="relative overflow-x-hidden bg-background text-foreground">
        <Navbar />
        <Hero />
        <About />
        <Highlights />
        <Agenda />
        <Speakers />
        <Hackathon />
        <Sponsorship />
        <SponsorsCarousel />
        <Venue />
        <Register />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
        <Footer />
        <FloatingRegister />
        <ScrollTop />
      </div>
    </>
  );
}

function Loader() {
  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-soft"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <Logo className="h-24" />
      </motion.div>
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "glass py-2" : "bg-transparent py-4"}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <button onClick={() => scrollTo("home")} className="flex items-center gap-2">
          <Logo className={scrolled ? "h-9" : "h-11"} />
        </button>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollTo(n.id)}
              className="rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition hover:bg-primary/10 hover:text-primary"
            >
              {n.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("register")}
            className="ml-2 rounded-full bg-gradient-brand px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:scale-105"
          >
            Register
          </button>
        </nav>
        <button onClick={() => setOpen(!open)} className="rounded-full p-2 lg:hidden" aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="glass overflow-hidden lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => { scrollTo(n.id); setOpen(false); }}
                  className="rounded-lg px-4 py-3 text-left text-sm font-medium hover:bg-primary/10"
                >
                  {n.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero() {
  const { d, h, m, s } = useCountdown(EVENT_DATE);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  return (
    <section id="home" ref={ref} className="relative flex min-h-dvh items-center overflow-hidden pt-24">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={heroBg} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/70 to-secondary/60" />
      </motion.div>
      {/* floating orbs */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-secondary/40 blur-3xl animate-float-slow" />
      <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-primary/50 blur-3xl animate-float-slow" style={{ animationDelay: "3s" }} />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" /> Hospital Growth Summit · 2026
          </motion.div>
          <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
            Medverse Hospital<br />Growth Summit <span className="text-secondary-foreground/95">2026</span>
          </h1>
          <p className="mt-4 text-lg font-semibold tracking-wide text-white/90 sm:text-xl">
            Connect <span className="text-secondary-foreground/95">•</span> Innovate <span className="text-secondary-foreground/95">•</span> Transform
          </p>
          <p className="mt-3 max-w-xl text-base text-white/80 sm:text-lg">
            The Future of Healthcare Innovation & Collaboration
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
            <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4" /> 26–27 September 2026</span>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> Shree Varalakshmi Mahaal, Salem, Tamil Nadu</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollTo("register")} className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-glow transition hover:scale-105">
              Register Now <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <button onClick={() => scrollTo("sponsors")} className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20">
              Become a Sponsor
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="glass rounded-3xl p-6 sm:p-8"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Event starts in</p>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {[
              { v: d, l: "Days" },
              { v: h, l: "Hours" },
              { v: m, l: "Mins" },
              { v: s, l: "Secs" },
            ].map((c) => (
              <div key={c.l} className="rounded-2xl bg-gradient-brand p-3 text-center text-white shadow-elegant sm:p-4">
                <div className="text-2xl font-bold tabular-nums sm:text-4xl">{String(c.v).padStart(2, "0")}</div>
                <div className="mt-1 text-[10px] uppercase tracking-wider opacity-90 sm:text-xs">{c.l}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {[
              { n: "50+", l: "Speakers" },
              { n: "2K+", l: "Attendees" },
              { n: "100+", l: "Startups" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl bg-white/70 p-3">
                <div className="text-xl font-bold text-gradient-brand sm:text-2xl">{s.n}</div>
                <div className="text-[11px] text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Section({ id, eyebrow, title, subtitle, children, className = "" }: any) {
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>}
          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2>
          {subtitle && <p className="mt-4 text-base text-muted-foreground sm:text-lg">{subtitle}</p>}
        </motion.div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section
      id="about"
      eyebrow="About the Summit"
      title={<>A gathering that <span className="text-gradient-brand">reshapes healthcare</span></>}
      subtitle="Two days. One mission. Bringing together the people building the future of medicine."
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          <p>
            <strong className="text-foreground">Medverse Hospital Growth Summit 2026</strong> is a two-day healthcare innovation
            conference uniting hospitals, doctors, healthcare startups, technology companies, researchers, students, investors,
            entrepreneurs, and innovators under one roof.
          </p>
          <p>
            The summit hosts a dedicated <strong className="text-foreground">Healthcare Innovation Hackathon</strong> where
            participants build real solutions to real challenges — using AI, IoT, and modern digital health platforms.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {["Hospitals", "Startups", "AI & Tech", "Researchers", "Investors", "Students"].map((t) => (
              <span key={t} className="rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">{t}</span>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { n: "2", l: "Days of Innovation" },
            { n: "24h", l: "Hackathon Sprint" },
            { n: "10+", l: "Themes" },
            { n: "₹L+", l: "Prize Pool" },
          ].map((c) => (
            <div key={c.l} className="glass rounded-3xl p-6 text-center transition hover:-translate-y-1 hover:shadow-glow">
              <div className="text-4xl font-bold text-gradient-brand sm:text-5xl">{c.n}</div>
              <div className="mt-2 text-sm font-medium text-muted-foreground">{c.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

const HIGHLIGHTS = [
  { i: HeartPulse, t: "Healthcare Innovation", d: "The latest breakthroughs shaping care delivery." },
  { i: Brain, t: "AI in Healthcare", d: "Real-world applications of AI across clinical workflows." },
  { i: Code2, t: "Healthcare Hackathon", d: "24-hour build sprint on the industry's toughest problems." },
  { i: Rocket, t: "Startup Showcase", d: "Discover the most promising healthtech startups." },
  { i: Users, t: "Networking", d: "Curated intros with hospital leaders & investors." },
  { i: Presentation, t: "Expert Sessions", d: "Keynotes & panels with global leaders." },
  { i: Wrench, t: "Workshops", d: "Hands-on labs led by industry practitioners." },
  { i: PackageOpen, t: "Product Launches", d: "First look at emerging medical products." },
  { i: Trophy, t: "Awards & Recognition", d: "Celebrating excellence in healthcare." },
  { i: Handshake, t: "Collaboration", d: "Partnerships that turn ideas into impact." },
];

function Highlights() {
  return (
    <Section eyebrow="Event Highlights" title="What you'll experience" subtitle="Every moment engineered for insight, connection and impact." className="bg-gradient-soft">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {HIGHLIGHTS.map((h, i) => (
          <motion.div
            key={h.t}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 5) * 0.05 }}
            className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-elegant transition hover:-translate-y-2 hover:shadow-glow"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-glow">
              <h.i className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold">{h.t}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{h.d}</p>
            <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-secondary/10 opacity-0 blur-2xl transition group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const AGENDA = {
  day1: {
    date: "26 September 2026",
    items: [
      "Registration", "Opening Ceremony", "Welcome Address", "Keynote Session",
      "AI in Healthcare", "Digital Transformation in Hospitals", "Healthcare Startup Showcase",
      "Lunch Break", "Panel Discussion", "Networking Session", "Product Demonstrations", "Closing Session",
    ],
  },
  day2: {
    date: "27 September 2026",
    items: [
      "Hackathon Kickoff", "Team Formation", "Mentoring Sessions", "Prototype Development",
      "Technical Reviews", "Final Project Presentation", "Jury Evaluation", "Prize Distribution", "Closing Ceremony",
    ],
  },
};

function Agenda() {
  const [day, setDay] = useState<"day1" | "day2">("day1");
  const active = AGENDA[day];
  return (
    <Section eyebrow="Agenda" title="Two days, packed with signal" subtitle="A tight, high-signal program with room to breathe and connect.">
      <div className="mx-auto mb-10 flex w-fit rounded-full border border-primary/20 bg-white p-1 shadow-elegant">
        {(["day1", "day2"] as const).map((k) => (
          <button
            key={k}
            onClick={() => setDay(k)}
            className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${day === k ? "bg-gradient-brand text-white shadow-glow" : "text-muted-foreground hover:text-primary"}`}
          >
            {k === "day1" ? "Day 1" : "Day 2"} <span className="ml-1 opacity-70">· {AGENDA[k].date.split(" ").slice(0,2).join(" ")}</span>
          </button>
        ))}
      </div>
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-primary via-secondary to-primary sm:left-1/2 sm:-translate-x-1/2" />
        <div className="space-y-6">
          {active.items.map((item, i) => (
            <motion.div
              key={item + i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`relative flex items-start gap-4 sm:w-1/2 ${i % 2 === 0 ? "sm:pr-8" : "sm:ml-auto sm:pl-8"}`}
            >
              <div className={`absolute top-3 h-4 w-4 rounded-full bg-gradient-brand ring-4 ring-background left-2 sm:left-auto ${i % 2 === 0 ? "sm:-right-2" : "sm:-left-2"}`} />
              <div className="ml-12 flex-1 rounded-2xl bg-white p-5 shadow-elegant transition hover:-translate-y-1 hover:shadow-glow sm:ml-0">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Clock className="h-3.5 w-3.5" /> Session {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-1 text-base font-semibold">{item}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const SPEAKERS = [
  { n: "Dr. Aarav Sharma", d: "Chief Innovation Officer", c: "Apollo Hospitals", b: "Driving AI-first care across 70+ hospitals." },
  { n: "Dr. Priya Menon", d: "Director of Digital Health", c: "Manipal Health", b: "Leading digital transformation programs." },
  { n: "Rahul Verma", d: "Founder & CEO", c: "MedTech Labs", b: "Serial founder in medical devices & IoT." },
  { n: "Dr. Neha Iyer", d: "Head of Research", c: "AIIMS Delhi", b: "Published researcher on AI in radiology." },
  { n: "Karthik Raj", d: "Partner", c: "HealthCap Ventures", b: "Investing across seed to Series B healthtech." },
  { n: "Dr. Meera Krishnan", d: "Chief Medical Officer", c: "Global Health Group", b: "20+ years in hospital operations." },
  { n: "Arjun Balaji", d: "VP Engineering", c: "CareStack", b: "Building the operating system for hospitals." },
  { n: "Dr. Sanjay Rao", d: "Cardiologist & Innovator", c: "MedCity Institute", b: "Pioneering telemedicine adoption." },
];

function Speakers() {
  return (
    <Section eyebrow="Speakers" title="Meet the minds shaping medicine" subtitle="Physicians, founders, researchers and investors at the frontier." className="bg-gradient-soft">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SPEAKERS.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
            className="group overflow-hidden rounded-3xl bg-white shadow-elegant transition hover:-translate-y-2 hover:shadow-glow"
          >
            <div className="relative aspect-square overflow-hidden bg-gradient-brand">
              <img
                src={`https://i.pravatar.cc/400?img=${i + 12}`}
                alt={s.n}
                loading="lazy"
                width={400}
                height={400}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <a href="#" aria-label={`${s.n} on LinkedIn`} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-primary shadow-elegant transition hover:scale-110">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold">{s.n}</h3>
              <p className="text-xs font-medium text-primary">{s.d}</p>
              <p className="text-xs text-muted-foreground">{s.c}</p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{s.b}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const HACK_THEMES = [
  "AI in Healthcare", "Smart Hospitals", "Patient Experience", "Telemedicine",
  "Hospital Automation", "Medical Devices", "Emergency Response Systems",
  "Health Data Analytics", "IoT in Healthcare", "Digital Health Solutions",
];

function Hackathon() {
  return (
    <section id="hackathon" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0">
        <img src={hackathonBg} alt="" loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-secondary/70" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 text-white sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur">
            <Code2 className="h-3.5 w-3.5" /> 24-Hour Sprint
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">Healthcare Innovation Hackathon</h2>
          <p className="mt-4 text-base text-white/85 sm:text-lg">
            Build innovative healthcare solutions in 24 hours. Team up with builders, clinicians and mentors to ship
            prototypes that solve real challenges.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {HACK_THEMES.map((t, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 5) * 0.05 }}
              className="glass-dark rounded-xl p-4 text-sm font-medium text-white transition hover:-translate-y-1"
            >
              {t}
            </motion.div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { p: "Winner", pos: "1st", color: "from-yellow-300 to-yellow-500" },
            { p: "Runner-up", pos: "2nd", color: "from-slate-200 to-slate-400" },
            { p: "Second Runner-up", pos: "3rd", color: "from-orange-300 to-orange-500" },
          ].map((pr, i) => (
            <motion.div
              key={pr.p}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-dark rounded-3xl p-6 text-center"
            >
              <div className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${pr.color} text-primary shadow-glow`}>
                <Trophy className="h-8 w-8" />
              </div>
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/70">{pr.pos} Prize</div>
              <div className="mt-1 text-xl font-bold">{pr.p}</div>
              <div className="mt-2 text-3xl font-bold text-gradient-brand" style={{ backgroundImage: "linear-gradient(135deg,#fff,#AED581)" }}>₹ TBA</div>
              <div className="mt-1 text-xs text-white/70">+ certificate & incubation</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button onClick={() => scrollTo("register")} className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-primary shadow-glow transition hover:scale-105">
            Register for Hackathon <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

const TIERS = [
  { n: "Title Sponsor", price: "Flagship", featured: true, perks: ["Prime logo placement", "Premium booth", "Keynote slot", "Full media coverage", "Exclusive networking"] },
  { n: "Gold Sponsor", price: "Premium", perks: ["Logo branding", "Large booth", "Speaking slot", "Social promotion", "Website branding"] },
  { n: "Silver Sponsor", price: "Growth", perks: ["Logo branding", "Standard booth", "Networking access", "Social promotion", "Website branding"] },
  { n: "Bronze Sponsor", price: "Starter", perks: ["Logo branding", "Shared booth", "Networking access", "Website branding"] },
  { n: "Startup Partner", price: "Ecosystem", perks: ["Startup booth", "Pitch opportunity", "Investor access", "Website branding"] },
  { n: "Community Partner", price: "Reach", perks: ["Co-branded promo", "Delegate passes", "Website branding"] },
  { n: "Media Partner", price: "Amplify", perks: ["Media access", "Interview slots", "Website branding"] },
  { n: "Knowledge Partner", price: "Insight", perks: ["Content sessions", "Research showcase", "Website branding"] },
];

function Sponsorship() {
  return (
    <Section eyebrow="Sponsorship" title="Partner with Medverse 2026" subtitle="Choose a package that fits your ambition. Every tier includes brand visibility across our channels.">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((t, i) => (
          <motion.div
            key={t.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
            className={`relative flex flex-col rounded-3xl p-6 transition hover:-translate-y-2 ${t.featured ? "bg-gradient-brand text-white shadow-glow" : "bg-white shadow-elegant hover:shadow-glow"}`}
          >
            {t.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary shadow-elegant">
                Most Popular
              </span>
            )}
            <div className={`text-xs font-semibold uppercase tracking-widest ${t.featured ? "text-white/80" : "text-primary"}`}>{t.price}</div>
            <div className="mt-2 text-xl font-bold">{t.n}</div>
            <ul className={`mt-5 space-y-2.5 text-sm ${t.featured ? "text-white/90" : "text-muted-foreground"}`}>
              {t.perks.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${t.featured ? "text-white" : "text-secondary"}`} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => scrollTo("contact")}
              className={`mt-6 rounded-full py-2.5 text-sm font-semibold transition ${t.featured ? "bg-white text-primary hover:scale-105" : "border border-primary/20 bg-primary/5 text-primary hover:bg-primary hover:text-white"}`}
            >
              Become a Sponsor
            </button>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const PARTNERS = [
  "Indian Medical Association", "BNI Salem", "Tamizhar Startup", "Ticket 9",
  "Beautiful Salem", "Times of India", "SIHAM", "Balin Creative", "Nexora",
];

function SponsorsCarousel() {
  return (
    <section id="sponsors" className="border-y border-border bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by leading partners
        </p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <motion.div
            className="flex gap-12 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[...PARTNERS, ...PARTNERS].map((p, i) => (
              <div key={i} className="flex h-16 min-w-[180px] items-center justify-center rounded-2xl border border-border bg-gradient-soft px-6">
                <span className="text-sm font-bold uppercase tracking-wider text-primary/80">{p}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Venue() {
  return (
    <Section eyebrow="Venue" title="Where innovation happens" subtitle="A landmark venue in the heart of Salem, built for gatherings that matter." className="bg-gradient-soft">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass overflow-hidden rounded-3xl"
        >
          <iframe
            title="Venue map"
            src="https://www.google.com/maps?q=Salem,Tamil+Nadu&output=embed"
            width="100%"
            height="380"
            loading="lazy"
            className="border-0"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <div className="rounded-3xl bg-white p-6 shadow-elegant">
            <div className="flex items-start gap-3">
              <Building2 className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Venue</div>
                <div className="text-lg font-bold">Shree Varalakshmi Mahaal</div>
                <div className="text-sm text-muted-foreground">Salem, Tamil Nadu</div>
              </div>
            </div>
            <div className="mt-4 flex items-start gap-3">
              <Calendar className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Dates</div>
                <div className="text-base font-semibold">26–27 September 2026</div>
              </div>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { i: Car, t: "Parking", d: "Ample on-site parking for delegates & exhibitors." },
              { i: Hotel, t: "Nearby Hotels", d: "Curated partner hotels within 3 km." },
              { i: Plane, t: "Transport", d: "40 min from Salem Airport, well connected." },
            ].map((v) => (
              <div key={v.t} className="rounded-2xl bg-white p-5 shadow-elegant transition hover:-translate-y-1 hover:shadow-glow">
                <v.i className="mb-3 h-6 w-6 text-secondary" />
                <div className="text-sm font-semibold">{v.t}</div>
                <div className="mt-1 text-xs text-muted-foreground">{v.d}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function Register() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", org: "", designation: "", category: "" });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <Section eyebrow="Registration" title="Reserve your seat" subtitle="Delegates, students, startups and hospital teams — join Medverse 2026.">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_1fr]">
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-6 sm:p-8"
        >
          {submitted ? (
            <div className="grid place-items-center py-16 text-center">
              <CheckCircle2 className="h-16 w-16 text-secondary" />
              <h3 className="mt-4 text-2xl font-bold">You're in!</h3>
              <p className="mt-2 text-sm text-muted-foreground">We'll email your confirmation to {form.email}.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { k: "name", l: "Full Name", t: "text" },
                { k: "email", l: "Email Address", t: "email" },
                { k: "phone", l: "Mobile Number", t: "tel" },
                { k: "org", l: "Organization / College", t: "text" },
                { k: "designation", l: "Designation", t: "text" },
              ].map((f) => (
                <div key={f.k} className={f.k === "designation" ? "" : ""}>
                  <label className="mb-1.5 block text-xs font-semibold text-foreground">{f.l}</label>
                  <input
                    required
                    type={f.t}
                    value={(form as any)[f.k]}
                    onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                    className="w-full rounded-xl border border-input bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold">Category</label>
                <select
                  required
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-input bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Select category</option>
                  {["Student", "Professional", "Startup", "Hospital", "Company"].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <button className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand py-3.5 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02] sm:col-span-2">
                Register <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </motion.form>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          {[
            { i: Activity, t: "Delegate access", d: "Full access to keynotes, workshops & networking." },
            { i: Cpu, t: "Hackathon entry", d: "Compete for prizes, mentorship & incubation." },
            { i: ShieldCheck, t: "Certificate", d: "Verified participation certificate from Medverse." },
            { i: Stethoscope, t: "CME sessions", d: "Learn from senior clinicians & researchers." },
          ].map((c) => (
            <div key={c.t} className="flex gap-4 rounded-2xl bg-white p-5 shadow-elegant">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-brand text-white"><c.i className="h-5 w-5" /></div>
              <div className="min-w-0">
                <div className="text-sm font-semibold">{c.t}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{c.d}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

function Gallery() {
  const imgs = [g1, g2, g3, g4, g5, g6];
  return (
    <Section id="gallery" eyebrow="Gallery" title="Moments from the movement" subtitle="A glimpse of the energy, ideas and community." className="bg-gradient-soft">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {imgs.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
            className={`group relative overflow-hidden rounded-2xl shadow-elegant ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
          >
            <img src={src} alt={`Gallery ${i + 1}`} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-0 transition group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const TESTIMONIALS = [
  { n: "Dr. Anitha R.", r: "Hospital Director", q: "Medverse brought together the exact people we needed — clinicians and builders in one room." },
  { n: "Vikram Shetty", r: "Founder, CareLoop", q: "Landed 3 hospital pilots in a single afternoon of networking. Best-run summit I've attended." },
  { n: "Dr. Kavya Nair", r: "Researcher, IIT-M", q: "The hackathon energy was electric. Our team's prototype is now in a live clinical trial." },
];

function Testimonials() {
  return (
    <Section eyebrow="Testimonials" title="What people say">
      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass flex flex-col rounded-3xl p-6"
          >
            <div className="flex gap-1 text-secondary">
              {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
            </div>
            <p className="mt-4 flex-1 text-base italic text-foreground/90">"{t.q}"</p>
            <div className="mt-6 flex items-center gap-3">
              <img src={`https://i.pravatar.cc/80?img=${i + 30}`} alt={t.n} loading="lazy" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              <div>
                <div className="text-sm font-semibold">{t.n}</div>
                <div className="text-xs text-muted-foreground">{t.r}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const FAQS = [
  { q: "How do I register for the summit?", a: "Fill in the registration form above. You'll receive a confirmation email with your delegate pass." },
  { q: "How does the hackathon work?", a: "It's a 24-hour build sprint on Day 2. Register through the same form and select 'Hackathon' as category." },
  { q: "What sponsorship options are available?", a: "Eight tiers — Title, Gold, Silver, Bronze, Startup, Community, Media and Knowledge partner. See the sponsorship section." },
  { q: "Where is the venue?", a: "Shree Varalakshmi Mahaal, Salem, Tamil Nadu — details and map are in the Venue section." },
  { q: "Do you help with accommodation?", a: "Yes — we've partnered with hotels within 3 km. Details will be sent post-registration." },
  { q: "What are the event timings?", a: "Both days run 9:00 AM – 6:00 PM IST. Registration opens at 8:30 AM on Day 1." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section eyebrow="FAQ" title="Questions, answered" className="bg-gradient-soft">
      <div className="mx-auto max-w-3xl space-y-3">
        {FAQS.map((f, i) => (
          <div key={i} className="overflow-hidden rounded-2xl bg-white shadow-elegant">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="text-sm font-semibold sm:text-base">{f.q}</span>
              {open === i ? <ChevronUp className="h-5 w-5 shrink-0 text-primary" /> : <ChevronDown className="h-5 w-5 shrink-0 text-primary" />}
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm text-muted-foreground">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  return (
    <Section eyebrow="Contact" title="Get in touch">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-4">
          {[
            { i: Phone, l: "Phone", v: "+91 95006 96461", h: "tel:+919500696461" },
            { i: Mail, l: "Email", v: "inquiry@medverse.co.in", h: "mailto:inquiry@medverse.co.in" },
            { i: Globe, l: "Website", v: "www.medverse.co.in", h: "https://www.medverse.co.in" },
          ].map((c) => (
            <a key={c.l} href={c.h} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-elegant transition hover:-translate-y-1 hover:shadow-glow">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white"><c.i className="h-5 w-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.l}</div>
                <div className="text-sm font-semibold">{c.v}</div>
              </div>
            </a>
          ))}
          <div className="flex gap-2">
            {[Linkedin, Twitter, Facebook, Instagram].map((I, i) => (
              <a key={i} href="#" className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-elegant text-primary transition hover:bg-gradient-brand hover:text-white">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
          <div className="overflow-hidden rounded-2xl shadow-elegant">
            <iframe title="Contact map" src="https://www.google.com/maps?q=Salem,Tamil+Nadu&output=embed" width="100%" height="220" loading="lazy" className="border-0" />
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="glass rounded-3xl p-6 sm:p-8"
        >
          {sent ? (
            <div className="grid place-items-center py-20 text-center">
              <CheckCircle2 className="h-14 w-14 text-secondary" />
              <p className="mt-3 text-lg font-semibold">Thanks — we'll be in touch.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold">Your name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-input bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold">Email</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-input bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold">Message</label>
                <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full resize-none rounded-xl border border-input bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </div>
              <button className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand py-3.5 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02]">
                Send Message <Send className="h-4 w-4" />
              </button>
            </div>
          )}
        </motion.form>
      </div>
    </Section>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#2A0A45] via-[#3D1560] to-[#1a3a1a] text-white">
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/40 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <div className="rounded-2xl bg-white/95 p-3 w-fit">
              <Logo className="h-10" />
            </div>
            <p className="mt-4 text-sm text-white/70">The Future of Healthcare Innovation & Collaboration. Salem, Tamil Nadu · Sept 26–27, 2026.</p>
            <div className="mt-5 flex gap-2">
              {[Linkedin, Twitter, Facebook, Instagram].map((I, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest text-white/60">Quick Links</div>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV.map((n) => (
                <li key={n.id}><button onClick={() => scrollTo(n.id)} className="text-white/80 transition hover:text-white">{n.label}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest text-white/60">Contact</div>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 95006 96461</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> inquiry@medverse.co.in</li>
              <li className="flex items-center gap-2"><Globe className="h-4 w-4" /> www.medverse.co.in</li>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4" /> Shree Varalakshmi Mahaal, Salem, TN</li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest text-white/60">Newsletter</div>
            <p className="mt-4 text-sm text-white/70">Updates on speakers, agenda & registration.</p>
            <form onSubmit={(e) => { e.preventDefault(); setEmail(""); }} className="mt-3 flex overflow-hidden rounded-full bg-white/10 backdrop-blur">
              <input required type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 bg-transparent px-4 py-3 text-sm placeholder:text-white/50 outline-none" />
              <button className="bg-gradient-brand px-4 text-sm font-semibold">Join</button>
            </form>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>© 2026 Medverse Hospital Growth Summit. All Rights Reserved.</p>
          <p>Designed with care for healthcare's future.</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingRegister() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    on(); window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={() => scrollTo("register")}
          className="fixed bottom-6 left-6 z-40 hidden items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-105 sm:inline-flex"
        >
          <Sparkles className="h-4 w-4" /> Register Now
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 800);
    on(); window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-white text-primary shadow-glow transition hover:scale-110"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
