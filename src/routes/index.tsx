import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Check, Compass, Instagram, Layers, LineChart, Mail, MapPin,
  Megaphone, MessageCircle, Phone, Plus, Sparkles, Target, Handshake, Menu, X, Eye, Rocket, Linkedin,
} from "lucide-react";
import mark from "@/assets/growventra-mark-transparent.png.asset.json";
import howImg from "@/assets/how-we-work.jpg";
import growthImg from "@/assets/growth360.jpg";
import whoImg from "@/assets/who-we-work-with.jpg";
import visionImg from "@/assets/vision.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Growventra — Digital Marketing & Social Media Growth Partner" },
      { name: "description", content: "Strategic digital marketing and professional social media management for growing businesses. Based in Hosur, Tamil Nadu." },
    ],
  }),
  component: Index,
});

const WHATSAPP = "https://wa.me/919344852866?text=Hi%20Growventra%2C%20I%27d%20like%20to%20discuss%20my%20business%20goals.";

const LINKEDIN = "https://www.linkedin.com/company/growventra";
const EMAIL2 = "sabarishaktivel@gmail.com";
const WA_NUMBER = "919344852866";
const particles = Array.from({ length: 22 }, (_, i) => ({ l: (i * 37) % 100, s: 2 + (i % 3), d: 12 + ((i * 7) % 14), dl: -((i * 5) % 20) }));
const serviceOptions = ["Digital Marketing", "Social Media Management", "Integrated Growth Package", "Not sure yet"];

const nav = [
  { href: "#about", label: "About" },
  { href: "#vision", label: "Vision" },
  { href: "#services", label: "Services" },
  { href: "#approach", label: "Approach" },
  { href: "#faq", label: "FAQ" },
];

const services = [
  {
    icon: Megaphone, no: "01", title: "Digital Marketing",
    text: "Strategic advertising campaigns designed to reach the right audience and generate meaningful business enquiries.",
    items: ["Meta Ads Management", "Google Ads Management", "Audience & Keyword Research", "Campaign Strategy & Setup", "Ad Copywriting", "Lead Generation Campaigns", "Performance Monitoring & Optimisation", "Campaign Reporting"],
  },
  {
    icon: Sparkles, no: "02", title: "Social Media Management",
    text: "Professional social media management that builds brand visibility, audience engagement and a consistent online presence.",
    items: ["Social Media Strategy", "Content Calendar Planning", "Creative Post Designing", "Reels & Short-Form Videos", "Captions & Content Writing", "Content Scheduling & Publishing", "Audience Engagement", "Monthly Performance Reporting"],
  },
  {
    icon: Layers, no: "03", title: "Integrated Growth Package", featured: true,
    text: "A combined solution bringing digital marketing and social media management together under one coordinated strategy.",
    items: ["Social Media Management", "Creative Content Development", "Meta & Google Advertising", "Campaign Monitoring", "Lead & Conversion Tracking", "Performance Reporting"],
  },
];

const growth = [
  { k: "Discover", t: "Understand your business, audience and goals." },
  { k: "Design", t: "Develop a focused marketing and content strategy." },
  { k: "Deliver", t: "Execute campaigns and manage digital activities." },
  { k: "Develop", t: "Review performance, optimise and plan the next growth cycle." },
];

const why = [
  { icon: Compass, k: "Strategy First", t: "Every activity begins with a clear purpose." },
  { icon: Sparkles, k: "Creative Excellence", t: "Meaningful content that represents your brand." },
  { icon: LineChart, k: "Performance Focused", t: "Decisions guided by campaign results." },
  { icon: Handshake, k: "Partnership Driven", t: "Working alongside your business towards shared goals." },
];

const steps = ["Understand", "Plan", "Create & Execute", "Review & Improve"];

const clients = ["Startups and Emerging Brands", "Small and Medium Businesses", "Retail and E-commerce Businesses", "Professional Service Providers", "Educational Institutions", "Healthcare and Wellness Businesses", "Local and Regional Businesses"];

const faqs = [
  { q: "What services does Growventra provide?", a: "We provide Digital Marketing, Social Media Management and an Integrated Growth Package." },
  { q: "Can I choose only one service?", a: "Yes. You can choose either service independently or select the combined package." },
  { q: "How do we get started?", a: "Contact us to discuss your business, requirements and marketing goals." },
  { q: "Does Growventra guarantee leads or sales?", a: "Marketing performance depends on several factors. We focus on strategic execution, monitoring and continuous optimisation rather than promising guaranteed results." },
];

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-gold" : "text-gold"}`}>
      <span className="h-px w-8 bg-gold" />
      {children}
    </p>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ivory/10 bg-navy-deep/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-6">
        <a href="#top" className="flex items-center gap-3">
          <img src={mark.url} alt="" className="h-9 w-9 object-contain drop-shadow-[0_0_12px_var(--gold)] sm:h-11 sm:w-11" />
          <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.12em] text-ivory">GROWVENTRA</span>
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-ivory/75 transition-colors hover:text-gold">{n.label}</a>
          ))}
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-transform hover:-translate-y-0.5">
            Let's Talk <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
        <button className="text-ivory md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-ivory/10 bg-navy-deep px-6 py-6 md:hidden">
          {[...nav, { href: "#contact", label: "Contact" }].map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-ivory/85">{n.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}

function Index() {
  const [faq, setFaq] = useState<number | null>(0);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("#top > section:not(:first-of-type) > *, [data-stagger] > *"));
    els.forEach((el) => {
      if (el.parentElement?.hasAttribute("data-stagger")) {
        const kids = Array.from(el.parentElement.children);
        el.classList.add(el.parentElement.dataset["stagger"] === "zoom" ? "reveal-zoom" : "reveal");
        el.style.transitionDelay = `${kids.indexOf(el) * 0.12}s`;
      } else el.classList.add("reveal");
    });
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { const t = e.target as HTMLElement; t.classList.add("is-visible"); io.unobserve(t); setTimeout(() => { t.style.transitionDelay = ""; }, 1600); }
    }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div id="top" className="bg-background text-foreground">
      <Header />

      {/* Hero */}
      <section className="hero-aurora relative flex min-h-screen flex-col overflow-hidden pt-20 text-ivory">
        <div className="animate-grid pointer-events-none absolute inset-0 opacity-[0.06] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" style={{ backgroundImage: "linear-gradient(var(--ivory) 1px, transparent 1px), linear-gradient(90deg, var(--ivory) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
        <div className="orb animate-float -left-32 top-24 h-[28rem] w-[28rem] bg-gold/20" />
        <div className="orb animate-float-rev -right-40 top-1/3 h-[34rem] w-[34rem] bg-navy/70" />
        <div className="orb animate-float bottom-0 left-1/3 h-72 w-72 bg-gold-soft/10" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(46rem,130vw)] w-[min(46rem,130vw)] -translate-x-1/2 -translate-y-1/2">
          <div className="animate-spin-slow absolute inset-0 rounded-full border border-gold/15 border-t-gold/50" />
          <div className="animate-spin-slower absolute inset-16 rounded-full border border-dashed border-ivory/10" />
          <div className="animate-spin-slow absolute inset-32 rounded-full border border-gold/10 border-b-gold/40" />
        </div>
        <div className="pointer-events-none absolute inset-0">
          {particles.map((p, i) => (
            <span key={i} className="particle" style={{ left: `${p.l}%`, width: p.s, height: p.s, animationDuration: `${p.d}s`, animationDelay: `${p.dl}s` }} />
          ))}
        </div>
        <div className="relative mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center px-5 py-16 text-center sm:px-6 sm:py-24">
          <div className="fade-up flex justify-center" style={{ animationDelay: "0.1s" }}><Eyebrow light>BUSINESS GROWTH PARTNER</Eyebrow></div>
          <h1 className="fade-up mt-8 text-3xl font-medium leading-[1.08] sm:text-6xl lg:text-7xl" style={{ animationDelay: "0.3s" }}>
            Business Growth & <span className="text-shimmer pr-[0.1em] italic">Digital Transformation</span> Consulting
          </h1>
          <p className="fade-up mt-8 text-lg font-medium text-gold-soft" style={{ animationDelay: "0.55s" }}>Your Business. Your Strategy. Our Partnership.</p>
          <p className="fade-up mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg text-ivory/70" style={{ animationDelay: "0.7s" }}>
            We help businesses strengthen their digital presence through strategic digital marketing and professional social media management.
          </p>
          <div className="fade-up mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row" style={{ animationDelay: "0.9s" }}>
            <a href="#contact" className="btn-sweep inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 font-semibold text-navy-deep shadow-[0_10px_40px_-10px_var(--gold)] transition-transform hover:-translate-y-0.5">
              Let's Grow Together <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/25 bg-ivory/5 px-7 py-4 font-semibold text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:text-gold">
              Explore Our Services
            </a>
          </div>
        </div>
        <div className="fade-up relative border-t border-ivory/10 bg-navy-deep/40 backdrop-blur-sm" style={{ animationDelay: "1.1s" }}>
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-6 md:grid-cols-4">
            {["Meta Ads", "Google Ads", "Social Media", "Content & Reels"].map((x) => (
              <div key={x} className="flex items-center justify-center gap-3 py-4 text-xs font-medium text-ivory/60 sm:py-6 sm:text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_var(--gold)]" /> {x}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>About Growventra</Eyebrow>
          <h2 className="mt-6 text-3xl font-medium leading-tight text-navy sm:text-5xl">
            We Make Digital Marketing Work <span className="italic text-gold">With Purpose.</span>
          </h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:pt-12">
          <p>Growventra is a digital growth and marketing partner helping businesses build a stronger online presence, connect with their audience and pursue sustainable growth.</p>
          <p>We combine strategic thinking, creative execution and performance-focused marketing to support your business goals.</p>
          <div className="grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[["Strategy", Target], ["Creative", Sparkles], ["Performance", LineChart]].map(([l, I]) => {
              const Icon = I as typeof Target;
              return (
                <div key={l as string}>
                  <Icon className="h-6 w-6 text-gold" />
                  <p className="mt-3 text-sm font-semibold text-navy">{l as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="relative overflow-hidden bg-navy-deep py-20 text-ivory sm:py-28">
        <div className="orb animate-float -right-32 top-10 h-96 w-96 bg-gold/15" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <div className="img-frame group relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[4/3] lg:aspect-[4/5]">
            <img src={visionImg} alt="Looking out over the city at sunrise" loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-navy-deep via-navy-deep/20 to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 font-display text-2xl italic text-gold-soft sm:text-3xl">Beyond Posting. Focused on Growth.</p>
          </div>
          <div>
            <Eyebrow light>Vision & Mission</Eyebrow>
            <h2 className="mt-6 text-3xl font-medium leading-tight sm:text-5xl">Where we're headed, <span className="text-gold-gradient italic">and why.</span></h2>
            <div data-stagger className="mt-10 grid gap-5">
              {[
                { icon: Eye, k: "Our Vision", t: "To be the trusted growth partner for ambitious businesses, helping them build a strong, lasting digital presence." },
                { icon: Rocket, k: "Our Mission", t: "To combine clear strategy, creative content and performance-focused marketing so every business we work with can connect with its audience and grow with confidence." },
              ].map((v) => (
                <div key={v.k} className="glow-card group rounded-2xl border border-ivory/10 bg-ivory/5 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 sm:p-8">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-navy-deep transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"><v.icon className="h-5 w-5" /></div>
                    <h3 className="text-2xl font-medium">{v.k}</h3>
                  </div>
                  <p className="mt-4 leading-relaxed text-ivory/70">{v.t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-gold/30 bg-gold py-4 text-navy-deep">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-lg italic sm:text-2xl">
          {[0, 1].flatMap((n) => ["Strategy", "Creative Content", "Meta Ads", "Google Ads", "Reels & Short-Form", "Lead Generation", "Growth360™"].map((x) => (
            <span key={`${n}-${x}`} className="flex items-center gap-10">{x}<Sparkles className="h-4 w-4" /></span>
          )))}
        </div>
      </div>

      {/* Services */}
      <section id="services" className="bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Our Services</Eyebrow>
              <h2 className="mt-6 max-w-2xl text-3xl font-medium leading-tight text-navy sm:text-5xl">Everything your brand needs to grow online.</h2>
            </div>
            <p className="max-w-sm text-muted-foreground">Choose a single service or bring everything together under one coordinated strategy.</p>
          </div>
          <div data-stagger className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className={`group relative flex flex-col rounded-2xl p-7 transition-all duration-500 hover:-translate-y-2 sm:p-9 ${s.featured ? "bg-navy text-ivory shadow-2xl" : "border border-border bg-card shadow-sm hover:shadow-xl"}`}>
                {s.featured && <span className="absolute right-8 top-8 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-navy-deep">Complete</span>}
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.featured ? "bg-gold text-navy-deep" : "bg-navy text-gold"}`}>
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className={`font-display text-sm ${s.featured ? "text-ivory/50" : "text-muted-foreground"}`}>{s.no}</span>
                </div>
                <h3 className={`mt-8 text-2xl font-medium ${s.featured ? "text-ivory" : "text-navy"}`}>{s.title}</h3>
                <p className={`mt-4 leading-relaxed ${s.featured ? "text-ivory/70" : "text-muted-foreground"}`}>{s.text}</p>
                <ul className={`mt-8 space-y-3 border-t pt-8 ${s.featured ? "border-ivory/15" : "border-border"}`}>
                  {s.items.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span className={s.featured ? "text-ivory/85" : "text-foreground/80"}>{i}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Growth360 */}
      <section id="approach" className="bg-navy-radial py-20 text-ivory sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow light>Our Approach</Eyebrow>
              <h2 className="mt-6 text-3xl font-medium leading-tight sm:text-5xl">The Growventra <span className="text-gold-gradient italic">Growth360™</span></h2>
              <p className="mt-6 text-lg text-ivory/70">A structured approach to understanding, planning, executing and improving your digital growth.</p>
            </div>
            <div className="img-frame group relative aspect-[16/10] overflow-hidden rounded-3xl">
              <img src={growthImg} alt="Marketing performance dashboards" loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-tr from-navy-deep/70 to-transparent" />
              <div className="absolute bottom-5 left-5 flex h-20 w-20 items-center justify-center rounded-full border border-gold/60 bg-navy-deep/70 backdrop-blur-sm">
                <span className="animate-spin-slow absolute inset-1 rounded-full border-t-2 border-gold" />
                <span className="font-display text-xl text-gold">360°</span>
              </div>
            </div>
          </div>
          <div data-stagger="zoom" className="mt-12 grid gap-px overflow-hidden sm:mt-16 rounded-2xl border border-ivory/10 bg-ivory/10 md:grid-cols-2 lg:grid-cols-4">
            {growth.map((g, i) => (
              <div key={g.k} className="group bg-navy-deep p-7 transition-colors sm:p-9 hover:bg-navy">
                <span className="font-display text-5xl text-gold/40 transition-colors group-hover:text-gold">0{i + 1}</span>
                <h3 className="mt-8 text-2xl font-medium">{g.k}</h3>
                <p className="mt-3 text-ivory/65">{g.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="text-center">
          <div className="flex justify-center"><Eyebrow>Why Growventra?</Eyebrow></div>
          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-medium leading-tight text-navy sm:text-5xl">A partner invested in your growth.</h2>
        </div>
        <div data-stagger className="mt-12 grid gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <div key={w.k} className="group border-t-2 border-gold pt-8">
              <w.icon className="h-7 w-7 text-navy transition-transform duration-500 group-hover:-translate-y-1 group-hover:text-gold" />
              <h3 className="mt-6 text-xl font-medium text-navy">{w.k}</h3>
              <p className="mt-3 text-muted-foreground">{w.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:items-center">
            <div>
              <Eyebrow>How We Work</Eyebrow>
              <p className="mt-6 text-lg text-muted-foreground">A clear and collaborative process from the first conversation to ongoing optimisation.</p>
              <div className="img-frame group relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
                <img src={howImg} alt="The team planning a marketing strategy" loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
              </div>
            </div>
            <ol data-stagger className="grid gap-4 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s} className="glow-card relative rounded-2xl border border-border bg-card p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
                  <span className="text-xs font-bold tracking-widest text-gold">STEP {i + 1}</span>
                  <span className="absolute right-6 top-4 font-display text-6xl text-gold/15">0{i + 1}</span>
                  <p className="mt-3 font-display text-2xl font-medium text-navy">{s}</p>
                  <span className="mt-6 block h-0.5 w-10 bg-gold transition-all duration-500 group-hover:w-20" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Who */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div className="img-frame group relative aspect-square overflow-hidden rounded-3xl shadow-2xl">
          <img src={whoImg} alt="A business owner in her store" loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
        </div>
        <div>
        <Eyebrow>Who We Work With</Eyebrow>
        <h2 className="mt-6 text-3xl font-medium leading-tight text-navy sm:text-5xl">Businesses ready to <span className="italic text-gold">grow.</span></h2>
        <div data-stagger="zoom" className="mt-10 flex flex-wrap gap-3">
          {clients.map((c) => (
            <span key={c} className="rounded-full border border-navy/15 bg-card px-4 py-2.5 font-display text-base text-navy transition-colors sm:px-6 sm:py-3 hover:border-gold hover:bg-gold/10 sm:text-xl">{c}</span>
          ))}
        </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-6 text-3xl font-medium leading-tight text-navy sm:text-5xl">Frequently Asked Questions</h2>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button onClick={() => setFaq(faq === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="font-display text-lg text-navy sm:text-xl">{f.q}</span>
                  <Plus className={`h-5 w-5 shrink-0 text-gold transition-transform ${faq === i ? "rotate-45" : ""}`} />
                </button>
                {faq === i && <p className="fade-up pb-6 pr-10 leading-relaxed text-muted-foreground">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="bg-navy-radial mx-auto max-w-7xl overflow-hidden rounded-3xl px-5 py-14 text-ivory sm:px-16 sm:py-20">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow light>Contact Us</Eyebrow>
              <h2 className="mt-6 text-3xl font-medium leading-tight sm:text-5xl">Ready to Take Your Business <span className="text-gold-gradient italic">Forward?</span></h2>
              <p className="mt-6 text-lg text-ivory/70">Let's discuss your business goals and find the right digital growth approach.</p>
              <ContactForm />
            </div>
            <ul data-stagger className="grid min-w-0 gap-4 self-start">
              {[
                { icon: Mail, l: "Email", v: "growventra@gmail.com", h: "mailto:growventra@gmail.com" },
                { icon: Phone, l: "Phone", v: "+91 93448 52866", h: "tel:+919344852866" },
                { icon: Mail, l: "Email", v: EMAIL2, h: `mailto:${EMAIL2}` },
                { icon: Instagram, l: "Instagram", v: "@growventra", h: "https://instagram.com/growventra" },
                { icon: Linkedin, l: "LinkedIn", v: "Growventra", h: LINKEDIN },
                { icon: MessageCircle, l: "WhatsApp", v: "Chat with us", h: WHATSAPP },
                { icon: MapPin, l: "Location", v: "Hosur, Tamil Nadu, India" },
              ].map((c) => {
                const inner = (
                  <>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold"><c.icon className="h-5 w-5" /></div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-widest text-ivory/50">{c.l}</p>
                      <p className="truncate text-lg font-medium">{c.v}</p>
                    </div>
                  </>
                );
                const cls = "flex items-center gap-4 rounded-2xl border border-ivory/10 bg-ivory/5 p-4 transition-all duration-300 hover:translate-x-1 hover:border-gold/50 sm:gap-5 sm:p-5";
                return <li key={c.l + c.v}>{c.h ? <a href={c.h} target={c.h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>{inner}</a> : <div className={cls}>{inner}</div>}</li>;
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-deep text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div>
              <div className="flex items-center gap-3">
                <img src={mark.url} alt="" className="h-12 w-12 object-contain" />
                <span className="font-display text-2xl font-semibold tracking-[0.12em]">GROWVENTRA</span>
              </div>
              <p className="mt-6 font-display text-xl italic text-gold">Beyond Posting. Focused on Growth.</p>
              <p className="mt-2 text-ivory/60">Your Business. Your Strategy. Our Partnership.</p>
            </div>
            <div className="text-sm text-ivory/60 md:text-right">
              <p>Digital Marketing &nbsp;|&nbsp; Social Media Management &nbsp;|&nbsp; Integrated Growth Package</p>
              <div className="mt-6 flex gap-3 md:justify-end">
                {[
                  { I: Mail, h: "mailto:growventra@gmail.com", l: "Email" },
                  { I: Instagram, h: "https://instagram.com/growventra", l: "Instagram" },
                  { I: Linkedin, h: LINKEDIN, l: "LinkedIn" },
                  { I: MessageCircle, h: WHATSAPP, l: "WhatsApp" },
                ].map(({ I, h, l }) => (
                  <a key={l} href={h} aria-label={l} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-gold hover:text-navy-deep"><I className="h-4 w-4" /></a>
                ))}
              </div>
              <p className="mt-4"><a href={`mailto:${EMAIL2}`} className="hover:text-gold">{EMAIL2}</a></p>
            </div>
          </div>
          <div className="mt-12 border-t border-ivory/10 pt-8 text-sm text-ivory/40">© Growventra. All Rights Reserved.</div>
        </div>
      </footer>
    </div>
  );
}

function ContactForm() {
  const [error, setError] = useState<string | null>(null);
  const field = "w-full rounded-xl border border-ivory/15 bg-ivory/5 px-4 py-3 text-ivory placeholder:text-ivory/35 outline-hidden transition-colors focus:border-gold focus:bg-ivory/10";
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = get("name"), service = get("service"), req = get("requirement"), time = get("time");
    if (!name || !service || !req || !time) return setError("Please fill in all fields.");
    if (name.length > 100 || req.length > 1000 || time.length > 100) return setError("Some entries are too long.");
    setError(null);
    const text = `Hi Growventra,\n\nName: ${name}\nService: ${service}\nRequirement: ${req}\nBest time to talk: ${time}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };
  return (
    <form onSubmit={onSubmit} className="mt-10 grid gap-4 rounded-2xl border border-gold/20 bg-navy-deep/40 p-5 sm:p-6 backdrop-blur-sm" noValidate>
      <label className="grid gap-2 text-sm text-ivory/70">Your Name
        <input name="name" maxLength={100} placeholder="Full name" className={field} />
      </label>
      <label className="grid gap-2 text-sm text-ivory/70">Service You're Interested In
        <select name="service" defaultValue="" className={`${field} [&>option]:bg-navy-deep`}>
          <option value="" disabled>Choose a service</option>
          {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
      <label className="grid gap-2 text-sm text-ivory/70">Your Requirement
        <textarea name="requirement" rows={3} maxLength={1000} placeholder="Tell us about your business and goals" className={field} />
      </label>
      <label className="grid gap-2 text-sm text-ivory/70">Best Time to Talk
        <input name="time" maxLength={100} placeholder="e.g. Weekdays, 4–6 PM" className={field} />
      </label>
      {error && <p className="text-sm text-gold-soft">{error}</p>}
      <button type="submit" className="btn-sweep mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 font-semibold text-navy-deep shadow-[0_10px_40px_-10px_var(--gold)] transition-transform hover:-translate-y-0.5">
        <MessageCircle className="h-5 w-5" /> Send on WhatsApp
      </button>
    </form>
  );
}
