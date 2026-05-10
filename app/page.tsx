"use client";

import {
  Zap,
  Target,
  BarChart2,
  Mail,
  Download,
  Sparkles,
  Check,
  Menu,
  X,
  ArrowRight,
  Layers,
  Mic,
  SplitSquareVertical,
  Shield,
  TrendingUp,
  FileCode,
} from "lucide-react";
import { useState } from "react";

const EMAIL_CARDS = [
  { order: 1, subject: "Your first look inside is ready 👋", openRate: "62%" },
  { order: 2, subject: "The thing nobody tells you about", openRate: "48%" },
  { order: 3, subject: "A quick question (1 min read)", openRate: "41%" },
  { order: 4, subject: "Last chance — doors closing soon", openRate: "38%" },
  { order: 5, subject: "We miss you — here's a gift 🎁", openRate: "29%" },
];

const FEATURES = [
  {
    icon: Target,
    title: "Trigger Library",
    desc: "Welcome, abandoned cart, trial expiry, launch, re-engagement — pick the moment that fits your audience.",
  },
  {
    icon: Mic,
    title: "AI Brand Voice Training",
    desc: "Feed it your existing emails and it learns your tone. Every email sounds like you wrote it.",
  },
  {
    icon: SplitSquareVertical,
    title: "A/B Subject Line Variants",
    desc: "Get two subject line options per email so you can test what actually opens inboxes.",
  },
  {
    icon: Shield,
    title: "Unsubscribe-Friendly Copy",
    desc: "Compliant, clean copy that respects opt-outs. No tricks, no guilt — just value.",
  },
  {
    icon: TrendingUp,
    title: "Open Rate Predictions",
    desc: "AI estimates open rates before you send. Tweak subject lines and preview the impact.",
  },
  {
    icon: FileCode,
    title: "Plain Text & HTML Export",
    desc: "Export to Mailchimp, Klaviyo, ConvertKit, or raw HTML. Works with every platform.",
  },
];

const STEPS = [
  { num: 1, title: "Pick a Trigger", desc: "Choose from welcome, abandoned cart, trial ended, launch, or win-back." },
  { num: 2, title: "Answer Questions", desc: "Tell us about your product, audience, and goals. Takes about 2 minutes." },
  { num: 3, title: "AI Writes", desc: "Our model generates a complete 5-email sequence in your brand voice." },
  { num: 4, title: "Export & Send", desc: "Download in your preferred format and send — or connect directly to your ESP." },
];

const STATS = [
  { value: "50,000+", label: "Email sequences generated" },
  { value: "4.2x", label: "Average open rate improvement" },
  { value: "8 min", label: "Average time from prompt to export" },
];

const TESTIMONIALS = [
  {
    quote:
      "I used to spend weekends writing email sequences. Now I spend 10 minutes and the AI handles the rest. My open rates actually improved.",
    name: "Sarah Chen",
    title: "Founder, Bloom Skincare",
    avatar: "SC",
  },
  {
    quote:
      "The brand voice feature is legit. It genuinely sounds like me — not generic SaaS copy. My list grew 30% in two months.",
    name: "Marcus Reid",
    title: "Solo consultant, Reid & Co.",
    avatar: "MR",
  },
  {
    quote:
      "I run an agency and this saves me 20+ hours per client. The A/B subject lines alone are worth the subscription.",
    name: "Priya Nair",
    title: "Email strategist, Naire Campaigns",
    avatar: "PN",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "$19",
    period: "/mo",
    desc: "For solopreneurs just getting started with email.",
    features: ["3 sequences/mo", "500 subscribers", "Core trigger library", "Plain text export", "Subject line suggestions"],
    highlight: false,
  },
  {
    name: "Growth",
    price: "$49",
    period: "/mo",
    desc: "For growing businesses who email seriously.",
    features: ["Unlimited sequences", "5,000 subscribers", "Full trigger library", "HTML export", "Brand voice training", "A/B subject line variants", "Open rate predictions"],
    highlight: true,
  },
  {
    name: "Agency",
    price: "$129",
    period: "/mo",
    desc: "For agencies managing multiple client lists.",
    features: ["Unlimited sequences", "50,000 subscribers", "White-label export", "Priority support", "API access", "Client dashboard"],
    highlight: false,
  },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-text">
      {/* NavBar */}
      <header className="sticky top-0 z-50 bg-surface border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Mail className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-text">EmailSequence</span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#triggers" className="text-sm text-muted hover:text-text transition-colors">Triggers</a>
            <a href="#features" className="text-sm text-muted hover:text-text transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-muted hover:text-text transition-colors">Pricing</a>
            <a href="#" className="text-sm text-muted hover:text-text transition-colors">Login</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#"
              className="px-4 py-2 text-sm font-medium text-text rounded-lg border border-border hover:border-primary hover:text-primary transition-all"
            >
              Login
            </a>
            <a
              href="#"
              className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors shadow-sm"
            >
              Start Free
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-muted hover:text-text"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-surface border-t border-border px-4 py-4 flex flex-col gap-4">
            <a href="#triggers" className="text-sm text-muted hover:text-text" onClick={() => setMobileOpen(false)}>Triggers</a>
            <a href="#features" className="text-sm text-muted hover:text-text" onClick={() => setMobileOpen(false)}>Features</a>
            <a href="#pricing" className="text-sm text-muted hover:text-text" onClick={() => setMobileOpen(false)}>Pricing</a>
            <a href="#" className="text-sm text-muted hover:text-text">Login</a>
            <a href="#" className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg text-center">Start Free</a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
        {/* Gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            AI-powered email sequences
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-tight mb-6">
            Write a 5-email sequence in 5 minutes — not 5 hours.
          </h1>

          <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10">
            Pick a trigger, answer a few questions about your product, and get a complete, brand-voiced email sequence ready to export and send.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="w-full sm:w-auto px-6 py-3.5 text-base font-semibold text-white bg-secondary rounded-xl hover:bg-secondary/90 transition-all shadow-lg shadow-secondary/25 flex items-center justify-center gap-2"
            >
              Start writing for free
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-full sm:w-auto px-6 py-3.5 text-base font-semibold text-text bg-surface border border-border rounded-xl hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2"
            >
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* Sequence Preview */}
      <section id="triggers" className="py-16 sm:py-20 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">Your sequence, previewed</h2>
            <p className="text-muted">Every email in the sequence — subject line, open rate estimate, and send order.</p>
          </div>

          <div className="bg-background rounded-2xl border border-border p-4 sm:p-6 space-y-3">
            {EMAIL_CARDS.map((card) => (
              <div
                key={card.order}
                className="flex items-center gap-4 bg-surface rounded-xl border border-border p-4 hover:shadow-md hover:border-primary/30 transition-all"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center">
                  {card.order}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text truncate">{card.subject}</p>
                  <p className="text-xs text-muted mt-0.5">Send #{card.order} of 5</p>
                </div>
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-success/10 text-success text-xs font-medium">
                    <TrendingUp className="w-3 h-3" />
                    {card.openRate} open rate
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {["Welcome", "Abandoned Cart", "Trial Expiry", "Launch", "Re-engagement"].map((trigger) => (
              <span key={trigger} className="px-3 py-1.5 rounded-full border border-border text-sm text-muted bg-surface hover:border-primary hover:text-primary cursor-pointer transition-all">
                {trigger}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">Everything you need to email like a pro</h2>
            <p className="text-muted max-w-xl mx-auto">
              Built for small teams and solo operators who don't have a copywriter on staff but need copy that converts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group bg-surface border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/30 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-text mb-2">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-text mb-4">From prompt to sequence in 4 steps</h2>
            <p className="text-muted">No prompts to craft. No copy-pasting. Just answer questions and the AI does the rest.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, i) => (
              <div key={step.num} className="relative">
                {/* Connector line */}
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-border z-0" style={{ width: "calc(100% - 2rem)" }} />
                )}
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white font-bold text-2xl mb-4 shadow-lg shadow-primary/25">
                    {step.num}
                  </div>
                  <h3 className="font-semibold text-text mb-2">{step.title}</h3>
                  <p className="text-sm text-muted">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-14 bg-primary">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">Trusted by marketers who actually send email</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-surface border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/30 transition-all">
                <p className="text-text text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-text">{t.name}</div>
                    <div className="text-xs text-muted">{t.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-20 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">Simple, transparent pricing</h2>
            <p className="text-muted">Start free. Scale when you need to. No surprise charges.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border p-6 flex flex-col ${
                  plan.highlight
                    ? "bg-primary border-primary text-white shadow-xl shadow-primary/20"
                    : "bg-surface border-border text-text"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-secondary text-white text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="mb-4">
                  <h3 className={`text-xl font-bold ${plan.highlight ? "text-white" : "text-text"}`}>{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-text"}`}>{plan.price}</span>
                    <span className={`text-sm ${plan.highlight ? "text-white/70" : "text-muted"}`}>{plan.period}</span>
                  </div>
                  <p className={`text-sm mt-2 ${plan.highlight ? "text-white/70" : "text-muted"}`}>{plan.desc}</p>
                </div>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${plan.highlight ? "text-secondary" : "text-success"}`} />
                      <span className={plan.highlight ? "text-white/90" : "text-text"}>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={`w-full py-2.5 rounded-xl text-sm font-semibold text-center transition-all ${
                    plan.highlight
                      ? "bg-white text-primary hover:bg-white/90"
                      : "bg-primary text-white hover:bg-primary/90"
                  }`}
                >
                  Get started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-10 sm:p-14 shadow-2xl shadow-primary/20">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Your next email sequence is 5 minutes away.
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Stop putting it off. Start sending emails that actually get opened.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold bg-white text-primary rounded-xl hover:bg-white/90 transition-all shadow-lg"
            >
              Write my first sequence
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface border-t border-border py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                  <Mail className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="font-bold text-text">EmailSequence</span>
              </div>
              <p className="text-xs text-muted">AI-powered email sequences for small businesses and freelancers.</p>
            </div>

            <div>
              <h4 className="font-semibold text-text text-sm mb-3">Product</h4>
              <ul className="space-y-2">
                <li><a href="#triggers" className="text-xs text-muted hover:text-primary transition-colors">Triggers</a></li>
                <li><a href="#features" className="text-xs text-muted hover:text-primary transition-colors">Features</a></li>
                <li><a href="#pricing" className="text-xs text-muted hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="text-xs text-muted hover:text-primary transition-colors">Changelog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-text text-sm mb-3">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-xs text-muted hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="text-xs text-muted hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="text-xs text-muted hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="text-xs text-muted hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-text text-sm mb-3">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-xs text-muted hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="text-xs text-muted hover:text-primary transition-colors">Terms</a></li>
                <li><a href="#" className="text-xs text-muted hover:text-primary transition-colors">Security</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted">&copy; 2025 EmailSequence AI. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted hover:text-primary transition-colors">
                <X className="w-4 h-4" />
              </a>
              <a href="#" className="text-muted hover:text-primary transition-colors">
                <Zap className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
