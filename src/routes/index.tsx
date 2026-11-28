import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Check, Compass, Instagram, Layers, LineChart, Mail, MapPin,
  Megaphone, MessageCircle, Phone, Plus, Sparkles, Target, Handshake, Menu, X,
} from "lucide-react";
import mark from "@/assets/growventra-mark.png.asset.json";
import logo from "@/assets/growventra-logo.png.asset.json";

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

const nav = [
  { href: "#about", label: "About" },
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
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-3">
          <img src={mark.url} alt="" className="h-11 w-11 rounded-md object-cover" />
          <span className="font-display text-xl font-semibold tracking-[0.12em] text-ivory">GROWVENTRA</span>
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
  return (
    <div id="top" className="bg-background text-foreground">
      <Header />

      {/* Hero */}
      <section className="bg-navy-radial relative overflow-hidden pt-20 text-ivory">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(var(--ivory) 1px, transparent 1px), linear-gradient(90deg, var(--ivory) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-[1.25fr_1fr] lg:py-32">
          <div>
            <Eyebrow light>Business Growth Partner</Eyebrow>
            <h1 className="mt-8 text-5xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl">
              Beyond Posting.<br />
              <span className="text-gold-gradient italic">Focused on Growth.</span>
            </h1>
            <p className="mt-8 text-lg font-medium text-gold-soft">Your Business. Your Strategy. Our Partnership.</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ivory/70">
              We help businesses strengthen their digital presence through strategic digital marketing and professional social media management.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 font-semibold text-navy-deep shadow-[0_10px_40px_-10px_var(--gold)] transition-transform hover:-translate-y-0.5">
                Let's Grow Together <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-7 py-4 font-semibold text-ivory transition-colors hover:border-gold hover:text-gold">
                Explore Our Services
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl border border-gold/25 shadow-2xl">
              <img src={logo.url} alt="Growventra — Business Growth & Digital Solutions" className="w-full" />
            </div>
          </div>
        </div>
        <div className="relative border-t border-ivory/10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-6 md:grid-cols-4">
            {["Meta Ads", "Google Ads", "Social Media", "Content & Reels"].map((x) => (
              <div key={x} className="flex items-center gap-3 py-6 text-sm font-medium text-ivory/60">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {x}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-2">
        <div>
          <Eyebrow>About Growventra</Eyebrow>
          <h2 className="mt-6 text-4xl font-medium leading-tight text-navy sm:text-5xl">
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

      {/* Services */}
      <section id="services" className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Our Services</Eyebrow>
              <h2 className="mt-6 max-w-2xl text-4xl font-medium leading-tight text-navy sm:text-5xl">Everything your brand needs to grow online.</h2>
            </div>
            <p className="max-w-sm text-muted-foreground">Choose a single service or bring everything together under one coordinated strategy.</p>
          </div>
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className={`group relative flex flex-col rounded-2xl p-9 transition-all hover:-translate-y-1 ${s.featured ? "bg-navy text-ivory shadow-2xl" : "border border-border bg-card shadow-sm hover:shadow-xl"}`}>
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
      <section id="approach" className="bg-navy-radial py-28 text-ivory">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <Eyebrow light>Our Approach</Eyebrow>
            <h2 className="mt-6 text-4xl font-medium leading-tight sm:text-5xl">The Growventra <span className="text-gold-gradient italic">Growth360™</span></h2>
            <p className="mt-6 text-lg text-ivory/70">A structured approach to understanding, planning, executing and improving your digital growth.</p>
          </div>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-ivory/10 bg-ivory/10 md:grid-cols-2 lg:grid-cols-4">
            {growth.map((g, i) => (
              <div key={g.k} className="group bg-navy-deep p-9 transition-colors hover:bg-navy">
                <span className="font-display text-5xl text-gold/40 transition-colors group-hover:text-gold">0{i + 1}</span>
                <h3 className="mt-8 text-2xl font-medium">{g.k}</h3>
                <p className="mt-3 text-ivory/65">{g.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <div className="flex justify-center"><Eyebrow>Why Growventra?</Eyebrow></div>
          <h2 className="mx-auto mt-6 max-w-2xl text-4xl font-medium leading-tight text-navy sm:text-5xl">A partner invested in your growth.</h2>
        </div>
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <div key={w.k} className="border-t-2 border-gold pt-8">
              <w.icon className="h-7 w-7 text-navy" />
              <h3 className="mt-6 text-xl font-medium text-navy">{w.k}</h3>
              <p className="mt-3 text-muted-foreground">{w.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:items-center">
            <div>
              <Eyebrow>How We Work</Eyebrow>
              <p className="mt-6 text-lg text-muted-foreground">A clear and collaborative process from the first conversation to ongoing optimisation.</p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s} className="relative rounded-xl border border-border bg-card p-6">
                  <span className="text-xs font-bold tracking-widest text-gold">STEP {i + 1}</span>
                  <p className="mt-3 font-display text-lg font-medium text-navy">{s}</p>
                  {i < steps.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-gold p-0.5 text-navy-deep lg:block" />}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Who */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <Eyebrow>Who We Work With</Eyebrow>
        <div className="mt-10 flex flex-wrap gap-3">
          {clients.map((c) => (
            <span key={c} className="rounded-full border border-navy/15 bg-card px-6 py-3 font-display text-lg text-navy transition-colors hover:border-gold hover:bg-gold/10 sm:text-xl">{c}</span>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-28 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-6 text-4xl font-medium leading-tight text-navy sm:text-5xl">Frequently Asked Questions</h2>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button onClick={() => setFaq(faq === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="font-display text-xl text-navy">{f.q}</span>
                  <Plus className={`h-5 w-5 shrink-0 text-gold transition-transform ${faq === i ? "rotate-45" : ""}`} />
                </button>
                {faq === i && <p className="pb-6 pr-10 leading-relaxed text-muted-foreground">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 pb-28">
        <div className="bg-navy-radial mx-auto max-w-7xl overflow-hidden rounded-3xl px-8 py-20 text-ivory sm:px-16">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow light>Contact Us</Eyebrow>
              <h2 className="mt-6 text-4xl font-medium leading-tight sm:text-5xl">Ready to Take Your Business <span className="text-gold-gradient italic">Forward?</span></h2>
              <p className="mt-6 text-lg text-ivory/70">Let's discuss your business goals and find the right digital growth approach.</p>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 font-semibold text-navy-deep shadow-[0_10px_40px_-10px_var(--gold)] transition-transform hover:-translate-y-0.5">
                <MessageCircle className="h-5 w-5" /> Let's Talk on WhatsApp
              </a>
            </div>
            <ul className="grid gap-4 self-center">
              {[
                { icon: Mail, l: "Email", v: "growventra@gmail.com", h: "mailto:growventra@gmail.com" },
                { icon: Phone, l: "Phone", v: "+91 93448 52866", h: "tel:+919344852866" },
                { icon: Instagram, l: "Instagram", v: "@growventra", h: "https://instagram.com/growventra" },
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
                const cls = "flex items-center gap-5 rounded-2xl border border-ivory/10 bg-ivory/5 p-5 transition-colors hover:border-gold/50";
                return <li key={c.l}>{c.h ? <a href={c.h} target={c.h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>{inner}</a> : <div className={cls}>{inner}</div>}</li>;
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
                <img src={mark.url} alt="" className="h-12 w-12 rounded-md object-cover" />
                <span className="font-display text-2xl font-semibold tracking-[0.12em]">GROWVENTRA</span>
              </div>
              <p className="mt-6 font-display text-xl italic text-gold">Beyond Posting. Focused on Growth.</p>
              <p className="mt-2 text-ivory/60">Your Business. Your Strategy. Our Partnership.</p>
            </div>
            <div className="text-sm text-ivory/60 md:text-right">
              <p>Digital Marketing &nbsp;|&nbsp; Social Media Management &nbsp;|&nbsp; Integrated Growth Package</p>
              <div className="mt-6 flex gap-6 md:justify-end">
                <a href="mailto:growventra@gmail.com" className="hover:text-gold">Email</a>
                <a href="https://instagram.com/growventra" target="_blank" rel="noreferrer" className="hover:text-gold">Instagram</a>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="hover:text-gold">WhatsApp</a>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-ivory/10 pt-8 text-sm text-ivory/40">© Growventra. All Rights Reserved.</div>
        </div>
      </footer>
    </div>
  );
}
