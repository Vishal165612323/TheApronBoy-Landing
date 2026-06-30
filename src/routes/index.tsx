import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Monitor,
  BarChart3,
  MessageCircle,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Atom,
  FlaskConical,
  Leaf,
  ChevronDown,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "THE APRON BOY | CBT Portal — NEET CBT Simulator for the Doctor Series" },
      {
        name: "description",
        content:
          "Pixel-perfect NTA CBT simulator engineered for NEET aspirants. Zero lag, white-labeled, Android & PC optimized. Built by Brainiacs.",
      },
      { property: "og:title", content: "THE APRON BOY | CBT Portal" },
      {
        property: "og:description",
        content: "Master the screen. Own your NEET rank. Pure NTA replica engine.",
      },
    ],
  }),
  component: Landing,
});

const DEMO_URL =
  "https://apronboytest.vercel.app/";

function Landing() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-foreground">
      <TopStrip />
      <Header />
      <Hero />
      <ExamCoverage />
      <FeatureGrid />
      <FAQ />
      <Footer />
    </div>
  );
}

function TopStrip() {
  return (
    <div className="w-full bg-gradient-to-r from-[var(--teal)] via-[#0d6b63] to-[var(--teal)] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-[12px] font-semibold tracking-wide sm:text-sm">
        <span className="hidden sm:inline">⏳</span>
        <span>
          <span className="sm:hidden">⏳ </span>
          NEET Countdown: Every second matters.{" "}
          <span className="hidden sm:inline">NTA CBT format practice is now active.</span>
          <span className="sm:hidden">CBT practice now active.</span>
        </span>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:grid-cols-3 lg:px-8">
        {/* Left brand */}
        <a href="#" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--teal-soft)] ring-1 ring-[var(--teal)]/25">
            <img
              src="https://yt3.googleusercontent.com/qdo1xrlhfa82iLMS4yqWLJtgFt4-jizxXkvR_6HuYzYIv65nN0zg3-J3YDEwRK405xh_ASSgtQ=s160-c-k-c0x00ffffff-no-rj"
              alt="The Apron Boy logo"
              className="h-10 w-10 rounded-full object-cover"
              onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
            />
          </span>
          <span className="truncate text-base font-extrabold tracking-[0.02em] sm:text-lg">
            THE APRON BOY
          </span>
        </a>

        {/* Center nav */}
        <nav className="hidden items-center justify-center gap-8 text-sm font-medium text-muted-foreground lg:flex">
          <a href="#coverage" className="hover:text-foreground transition">Mock Exams</a>
          <a href="#features" className="hover:text-foreground transition">CBT Engine Specs</a>
          <a href="#faq" className="hover:text-foreground transition">Mentorship Funnel</a>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center justify-end">
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[var(--teal)]/30 bg-white px-4 py-2 text-xs font-bold text-[var(--teal)] transition hover:bg-[var(--teal-soft)] sm:text-sm"
          >
            Student Dashboard
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-20 -top-24 h-80 w-80 rounded-full bg-[var(--teal)]/10 blur-3xl" />
        <div className="absolute right-0 top-32 h-72 w-72 rounded-full bg-[var(--orange)]/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
        {/* Left */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--teal)]/20 bg-[var(--teal-soft)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--teal)] sm:text-xs">
            🩺 Powered by The Doctor Series Ecosystem
          </span>

          <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.5rem]">
            Master the Screen.{" "}
            <span className="text-[var(--teal)]">Own Your NEET Rank.</span>
          </h1>

          {/* Metric capsules */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {[
              { icon: "⚡", label: "1:1 NTA Replica" },
              { icon: "🚀", label: "0% Interface Lag" },
              { icon: "📱", label: "Android & PC Optimized" },
            ].map((m) => (
              <span
                key={m.label}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-2 text-[12px] font-bold text-[var(--ink)] shadow-card sm:text-sm"
              >
                <span>{m.icon}</span> {m.label}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted-foreground">
            Medical aspirants lose vital minutes purely due to computer-interface
            friction, chaotic palette navigation, and screen fatigue. Train your
            visual muscle memory on the{" "}
            <span className="font-semibold text-[var(--ink)]">exact testing layout</span>{" "}
            used by the NTA.
          </p>

          <div className="mt-8 flex flex-col items-start gap-3">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noreferrer"
              className="cta-pulse group relative inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--orange)] px-7 py-5 text-base font-bold text-white shadow-cta transition hover:translate-y-[-1px] hover:bg-[#d24a06] sm:w-auto sm:text-lg"
            >
              Launch Free Demo Test
              <Zap className="h-5 w-5 transition group-hover:translate-x-0.5" fill="currentColor" />
            </a>
            <p className="text-xs text-muted-foreground">
              No downloads or watermarks. Built by Brainiacs.
            </p>

          </div>
        </div>

        {/* Right visual */}
        <div className="relative">
          <BrowserMock />
          <CreatorCard />
        </div>
      </div>
    </section>
  );
}

function BrowserMock() {
  return (
    <div className="relative rounded-2xl border border-border bg-white shadow-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-green-400" />
        <div className="ml-3 hidden flex-1 sm:block">
          <div className="mx-auto w-2/3 rounded-md bg-[#f1f5f9] px-3 py-1 text-center text-[11px] text-muted-foreground">
            The Apron Boy - NEET CBT Simulator
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between bg-[var(--teal)] px-4 py-2.5 text-white">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <ShieldCheck className="h-4 w-4" /> NEET — Section A (Physics)
        </div>
        <div className="flex items-center gap-2 rounded-md bg-white/15 px-2.5 py-1 font-mono text-xs">
          <Clock className="h-3.5 w-3.5" /> 02:47:31
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-[1fr_180px]">
        <div className="rounded-lg border border-border p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--teal)]">
            Question 12 of 180
          </p>
          <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
            A particle moves along x-axis with velocity v = 4t − t². The displacement between t = 0 and t = 3s is:
          </p>
          <div className="mt-4 space-y-2 text-sm">
            {["9 m", "10.5 m", "12 m", "13.5 m"].map((opt, i) => (
              <label
                key={opt}
                className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2 transition ${
                  i === 1
                    ? "border-[var(--teal)] bg-[var(--teal-soft)]"
                    : "border-border bg-white hover:bg-[#f8fafc]"
                }`}
              >
                <span
                  className={`grid h-5 w-5 place-items-center rounded-full border text-[10px] font-bold ${
                    i === 1
                      ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </label>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded-md bg-[var(--teal)] px-3 py-1.5 text-xs font-semibold text-white">
              Save & Next
            </button>
            <button className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground">
              Mark for Review
            </button>
            <button className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground">
              Clear
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-border p-3">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Question Palette
          </p>
          <div className="grid grid-cols-5 gap-1.5">
            {Array.from({ length: 30 }).map((_, i) => {
              const styles = [
                "bg-emerald-500 text-white",
                "bg-red-400 text-white",
                "bg-purple-500 text-white",
                "bg-white text-muted-foreground border border-border",
              ];
              const pick = i < 8 ? 0 : i < 12 ? 1 : i < 15 ? 2 : 3;
              return (
                <div
                  key={i}
                  className={`grid h-7 w-7 place-items-center rounded text-[11px] font-bold ${styles[pick]}`}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>
          <div className="mt-3 space-y-1 text-[10px] text-muted-foreground">
            <Legend color="bg-emerald-500" label="Answered" />
            <Legend color="bg-red-400" label="Not Answered" />
            <Legend color="bg-purple-500" label="Marked" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded ${color}`} /> {label}
    </div>
  );
}

function CreatorCard() {
  return (
    <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-border bg-white px-3.5 py-2.5 shadow-card sm:-bottom-8 sm:left-8">
      <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--teal-soft)] ring-2 ring-white">
        <img
          src="https://yt3.googleusercontent.com/qdo1xrlhfa82iLMS4yqWLJtgFt4-jizxXkvR_6HuYzYIv65nN0zg3-J3YDEwRK405xh_ASSgtQ=s160-c-k-c0x00ffffff-no-rj"
          alt="Dr. Shashi Kumar avatar"
          className="h-11 w-11 rounded-full object-cover"
          onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
        />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-[var(--ink)]">Dr. Shashi Kumar</p>
        <p className="flex items-center gap-1 text-[11px] font-medium text-[var(--teal)]">
          <CheckCircle2 className="h-3 w-3" /> Verified Expert Mentorship
        </p>
      </div>
    </div>
  );
}

function ExamCoverage() {
  const subjects = [
    {
      Icon: Atom,
      tone: "teal",
      title: "Physics",
      count: "10 High-Yield Questions",
      desc: "Target mechanics, electrodynamics, and conceptual numerical pacing.",
    },
    {
      Icon: FlaskConical,
      tone: "orange",
      title: "Chemistry",
      count: "10 High-Yield Questions",
      desc: "Streamlined evaluation tracking physical, organic, and inorganic trends.",
    },
    {
      Icon: Leaf,
      tone: "green",
      title: "Biology",
      count: "10 High-Yield Questions",
      desc: "NCERT-centric core concepts to maximize speed and precision score weightage.",
    },
  ];

  const toneMap: Record<string, { bg: string; fg: string; ring: string }> = {
    teal: { bg: "bg-[var(--teal-soft)]", fg: "text-[var(--teal)]", ring: "ring-[var(--teal)]/15" },
    orange: { bg: "bg-orange-50", fg: "text-[var(--orange)]", ring: "ring-orange-200" },
    green: { bg: "bg-emerald-50", fg: "text-emerald-600", ring: "ring-emerald-200" },
  };

  return (
    <section id="coverage" className="mx-auto max-w-7xl px-4 pb-4 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--teal)]">
          The Subject Blueprint
        </p>
        <h2 className="mt-2 text-3xl font-black tracking-tight text-[var(--ink)] sm:text-4xl">
          Comprehensive Mock Architecture
        </h2>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {subjects.map(({ Icon, tone, title, count, desc }) => {
          const t = toneMap[tone];
          return (
            <div
              key={title}
              className="group rounded-2xl border border-border bg-white p-6 shadow-card transition hover:-translate-y-1"
            >
              <span className={`grid h-12 w-12 place-items-center rounded-xl ${t.bg} ${t.fg} ring-1 ${t.ring}`}>
                <Icon className="h-6 w-6" strokeWidth={2.25} />
              </span>
              <div className="mt-5 flex items-baseline justify-between">
                <h3 className="text-lg font-extrabold text-[var(--ink)]">{title}</h3>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${t.fg}`}>
                  30 Q
                </span>
              </div>
              <p className={`mt-1 text-sm font-bold ${t.fg}`}>{count}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function FeatureGrid() {
  const items = [
    {
      Icon: Monitor,
      t: "Eliminate Exam-Day Surprise",
      d: "Exact color-coded sidebar panels, countdown timers, and question grids to build immediate visual pacing memory.",
    },
    {
      Icon: BarChart3,
      t: "Instant Post-Exam Diagnostics",
      d: "Transitions the screen immediately upon submission to an itemized scoring report and subject accuracy sheets.",
    },
    {
      Icon: MessageCircle,
      t: "Direct Mentorship Funnel",
      d: "Integrated native WhatsApp and dialer protocols redirect students straight back into your premium guidance channels.",
    },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--teal)]">
          Why This Architecture Wins
        </p>
        <h2 className="mt-2 text-3xl font-black tracking-tight text-[var(--ink)] sm:text-4xl">
          Built like the real thing.{" "}
          <span className="text-[var(--teal)]">Tuned for rank.</span>
        </h2>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map(({ Icon, t, d }) => (
          <div
            key={t}
            className="rounded-2xl border border-border bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-[var(--teal)]/30"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--teal)] text-white">
              <Icon className="h-5 w-5" strokeWidth={2.25} />
            </span>
            <h3 className="mt-5 text-lg font-extrabold text-[var(--ink)]">{t}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "Is this identical to the official NTA layout?",
    a: "Yes, the question grids, palette colors, navigation flow, and timer structures are a pixel-perfect match.",
  },
  {
    q: "Can I take the test on my Android phone?",
    a: "Absolutely. The engine is fully responsive and optimized for zero-lag performance on mobile web browsers.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--teal)]">
            Student Trust
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-[var(--ink)] sm:text-4xl">
            Quick answers, zero friction.
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="overflow-hidden rounded-2xl border border-border bg-white shadow-card"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-bold text-[var(--ink)] sm:text-base">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--teal)] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-6 text-muted-foreground">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mini CTA */}
        <div className="mt-10 text-center">
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noreferrer"
            className="cta-pulse inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--orange)] px-7 py-4 text-base font-bold text-white shadow-cta transition hover:translate-y-[-1px] hover:bg-[#d24a06]"
          >
            Launch Free Demo Test
            <Zap className="h-5 w-5" fill="currentColor" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-white/80">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-white/10 ring-1 ring-white/20">
            <img
              src="https://yt3.googleusercontent.com/qdo1xrlhfa82iLMS4yqWLJtgFt4-jizxXkvR_6HuYzYIv65nN0zg3-J3YDEwRK405xh_ASSgtQ=s160-c-k-c0x00ffffff-no-rj"
              alt="logo"
              className="h-10 w-10 rounded-full object-cover"
              onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
            />
          </span>
          <div>
            <p className="text-sm font-extrabold text-white">THE APRON BOY</p>
            <p className="text-xs text-white/60">CBT Portal · Doctor Series</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/70 lg:justify-center">
          <a href="#coverage" className="hover:text-white">Mock Exams</a>
          <a href="#features" className="hover:text-white">Engine Specs</a>
          <a href="#faq" className="hover:text-white">Mentorship</a>
        </nav>

        <p className="text-xs text-white/60 lg:text-right">
          Engineered with absolute precision by{" "}
          <span className="font-semibold text-white">Brainiacs</span>.
        </p>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 text-center text-[11px] text-white/40 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} THE APRON BOY · All rights reserved.
        </div>
      </div>
    </footer>
  );
}
