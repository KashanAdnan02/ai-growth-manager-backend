import { ROUTES } from "../../../app/config/routes";
import { useRouter } from "../../../app/router/routerContext";
import { Badge, Button, Icon } from "../../../components";
import MarketingNavbar from "../components/MarketingNavbar";
import MarketingFooter from "../components/MarketingFooter";

const HERO_STATS = [
  { value: "84 / 100", label: "Explainable Growth Score" },
  { value: "2.3x", label: "Hook Engagement Lift" },
  { value: "100%", label: "User-Approved OAuth" },
];

const ECOSYSTEM_ITEMS = [
  { name: "LinkedIn OAuth", icon: "link" },
  { name: "Reddit Communities", icon: "users" },
  { name: "AI Content Studio", icon: "sparkles" },
  { name: "Growth Score", icon: "barChart" },
  { name: "Weekly Reports", icon: "layers" },
];

const HIGHLIGHT_CARDS = [
  {
    title: "AI Content Studio",
    desc: "Platform-native LinkedIn posts & Reddit drafts tuned to your brand voice.",
    icon: "sparkles",
    cardClass:
      "border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/70 hover:border-indigo-300",
    iconBoxClass: "bg-gradient-to-br from-[#635bff] to-[#2563eb] text-white shadow-indigo-500/25",
    arrowClass: "text-indigo-600",
    targetId: "features",
  },
  {
    title: "Smart Scheduling",
    desc: "Automated background publishing with calendar views and OAuth safety.",
    icon: "calendar",
    cardClass:
      "border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/60 hover:border-emerald-300",
    iconBoxClass: "bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-emerald-500/25",
    arrowClass: "text-emerald-600",
    targetId: "workflow",
  },
  {
    title: "Growth Intelligence",
    desc: "Explainable AI Growth Score, hook diagnostics, and weekly reports.",
    icon: "target",
    cardClass:
      "border-amber-200/80 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 hover:border-amber-300",
    iconBoxClass: "bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-amber-500/25",
    arrowClass: "text-amber-600",
    targetId: "platforms",
  },
];

const PLATFORM_MODULES = [
  {
    icon: "user",
    title: "Brand Profile & Optimization",
    desc: "Capture your positioning, target audience, tone, and content pillars. Get AI-suggested LinkedIn headlines and bios you approve before applying.",
    tag: "Identity",
  },
  {
    icon: "lightbulb",
    title: "Idea Discovery & Research",
    desc: "Surface timely industry topics, audience questions, and high-leverage content angles aligned with your product and pillars.",
    tag: "Research",
  },
  {
    icon: "sparkles",
    title: "Platform-Native Content Studio",
    desc: "Draft educational posts, founder stories, product updates, and Reddit discussions adapted to each platform's norms—never copy-pasted.",
    tag: "Creation",
  },
  {
    icon: "calendar",
    title: "Calendar & Automated Publishing",
    desc: "Manage monthly, weekly, and daily queues with timezone handling, background execution, retry policies, and transparent publishing logs.",
    tag: "Execution",
  },
  {
    icon: "barChart",
    title: "Post Analysis & AI Growth Score",
    desc: "Evaluate hook effectiveness, clarity, and cadence alongside real engagement metrics without ever inventing missing data.",
    tag: "Analytics",
  },
  {
    icon: "layers",
    title: "Weekly AI Growth Reports",
    desc: "Receive recurring summaries highlighting top posts, underperformers, topic trends, and a recommended content plan for next week.",
    tag: "Strategy",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Define your brand profile",
    desc: "Add your startup details, expertise, audience, and preferred voice so AI builds your content pillars.",
  },
  {
    step: "02",
    title: "Connect official channels",
    desc: "Authorize LinkedIn and Reddit securely via OAuth 2.0 with encrypted tokens and explicit scope control.",
  },
  {
    step: "03",
    title: "Generate, review & schedule",
    desc: "Turn discovered topics into tailored drafts, refine hooks, and approve posts into your calendar.",
  },
  {
    step: "04",
    title: "Measure & compound",
    desc: "Track your explainable AI Growth Score and apply weekly recommendations backed by post history.",
  },
];

function LandingPage() {
  const { navigate } = useRouter();

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingNavbar />

      {/* Hero Section (Inspired by reference visual architecture) */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-slate-50 via-[#f3f4ff] to-[#eef2ff]/80">
        {/* Subtle decorative grid lines and soft ambient radial glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(99,91,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,91,255,0.045)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_70%_at_75%_40%,#000_25%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-gradient-to-br from-[#635bff]/20 via-[#8b5cf6]/20 to-emerald-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-[340px] w-[340px] rounded-full bg-indigo-200/30 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-6 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Brand Value Prop + CTAs + KPI Stats */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs backdrop-blur-xs">
                <Icon name="sparkles" size={13} className="text-primary" />
                <span>AI-Powered Brand &amp; Growth Engine</span>
              </div>

              <h1 className="mt-5 text-[42px] leading-[1.08] font-bold tracking-tight text-slate-950 sm:text-[54px]">
                Grow Your Brand{" "}
                <span className="bg-gradient-to-r from-[#635bff] via-[#7c3aed] to-[#2563eb] bg-clip-text text-transparent">
                  On Evidence.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-slate-600">
                AI Growth Manager helps founders, creators, and startups turn brand positioning into
                platform-native LinkedIn and Reddit content, automate approved publishing, and learn
                what actually drives engagement.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate(ROUTES.AUTH.REGISTER)}
                  className="cursor-pointer rounded-xl bg-gradient-to-r from-[#635bff] to-[#8b5cf6] px-6 py-3 text-[15px] font-semibold text-white shadow-lg shadow-indigo-500/25 hover:opacity-95"
                >
                  Sign up free
                  <span aria-hidden="true">→</span>
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate(ROUTES.AUTH.LOGIN)}
                  className="cursor-pointer rounded-xl border-slate-200 bg-white px-5 py-3 text-[15px] font-semibold text-slate-800 shadow-xs hover:bg-slate-50"
                >
                  <Icon name="user" size={16} className="text-primary" />
                  Log in
                </Button>

                <button
                  type="button"
                  onClick={() => navigate(ROUTES.PRICING)}
                  className="cursor-pointer px-2 py-2 text-[14px] font-semibold text-primary transition-colors hover:text-indigo-700"
                >
                  View Pricing →
                </button>
              </div>

              {/* 3 Metrics Row */}
              <div className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-slate-200/90 pt-2">
                {HERO_STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={idx === 0 ? "pr-4" : idx === 1 ? "px-4" : "pl-4"}
                  >
                    <div className="text-2xl font-bold tracking-tight text-slate-950 tabular-nums sm:text-[26px]">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs leading-snug font-medium text-slate-500">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Floating Glassmorphic Product Preview Card */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[500px]">
                {/* Soft glowing backdrop circles matching reference */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 right-8 h-60 w-60 rounded-full bg-gradient-to-tr from-[#635bff]/35 via-[#8b5cf6]/30 to-sky-300/35 blur-xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-4 left-6 h-44 w-44 rounded-full bg-gradient-to-tr from-emerald-300/30 to-indigo-300/30 blur-xl"
                />

                {/* Tilted background glass accent card */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rotate-3 rounded-3xl border border-white/60 bg-white/40 shadow-xl backdrop-blur-md"
                />

                {/* Main Glassmorphic Analytics Card */}
                <div className="relative rounded-3xl border border-white/90 bg-white/85 p-6 shadow-2xl shadow-indigo-900/10 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                    </div>
                    <Badge variant="info">AI Growth Score • Live</Badge>
                  </div>

                  <div className="mt-5 grid grid-cols-12 items-end gap-4">
                    <div className="col-span-5">
                      <div className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                        Growth Lift
                      </div>
                      <div className="mt-1 text-3xl font-bold tracking-tight text-slate-950 tabular-nums">
                        +28.5%
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-slate-500">
                        This Month • 84 / 100
                      </div>

                      <div className="mt-4 space-y-2">
                        <div className="flex items-center justify-between rounded-lg bg-slate-100/80 px-2.5 py-1.5 text-[11px]">
                          <span className="font-medium text-slate-700">Hook Quality</span>
                          <span className="font-bold text-emerald-600">88%</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg bg-slate-100/80 px-2.5 py-1.5 text-[11px]">
                          <span className="font-medium text-slate-700">Brand Voice</span>
                          <span className="font-bold text-primary">91%</span>
                        </div>
                      </div>
                    </div>

                    {/* Crisp SVG Growth Bar + Trend Chart */}
                    <div className="col-span-7 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3.5">
                      <svg
                        viewBox="0 0 220 120"
                        className="h-28 w-full overflow-visible"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="agmBarGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#635bff" stopOpacity="0.92" />
                            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.35" />
                          </linearGradient>
                        </defs>
                        <line x1="8" y1="100" x2="212" y2="100" stroke="#e2e8f0" strokeWidth="1" />
                        <line x1="8" y1="68" x2="212" y2="68" stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth="1" />
                        <line x1="8" y1="36" x2="212" y2="36" stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth="1" />

                        <rect x="20" y="74" width="20" height="26" rx="5" fill="url(#agmBarGrad)" />
                        <rect x="54" y="62" width="20" height="38" rx="5" fill="url(#agmBarGrad)" />
                        <rect x="88" y="67" width="20" height="33" rx="5" fill="url(#agmBarGrad)" />
                        <rect x="122" y="45" width="20" height="55" rx="5" fill="url(#agmBarGrad)" />
                        <rect x="156" y="34" width="20" height="66" rx="5" fill="url(#agmBarGrad)" />
                        <rect x="190" y="18" width="20" height="82" rx="5" fill="#2563eb" />

                        <path
                          d="M30 68 L64 56 L98 60 L132 39 L166 28 L200 14"
                          fill="none"
                          stroke="#2563eb"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="200" cy="14" r="4" fill="#2563eb" stroke="#fff" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>

                  {/* Mini Channel Snapshot */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-white/90 px-3 py-2">
                      <div>
                        <div className="text-[11.5px] font-semibold text-slate-800">LinkedIn Post</div>
                        <div className="text-[10.5px] text-slate-500">4.8% engagement</div>
                      </div>
                      <Badge variant="success">Published</Badge>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-white/90 px-3 py-2">
                      <div>
                        <div className="text-[11.5px] font-semibold text-slate-800">Reddit Thread</div>
                        <div className="text-[10.5px] text-slate-500">r/SaaS • 9:00 AM</div>
                      </div>
                      <Badge variant="info">Scheduled</Badge>
                    </div>
                  </div>
                </div>

                {/* Floating Bottom-Right Glass Card (Matches ref image callout) */}
                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white bg-white/92 px-4 py-3 shadow-xl shadow-indigo-900/10 backdrop-blur-md sm:absolute sm:-right-4 sm:-bottom-5 sm:mt-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#635bff] to-[#8b5cf6] text-white shadow-sm">
                    <Icon name="barChart" size={18} />
                  </span>
                  <div>
                    <div className="text-[13px] font-bold text-slate-900">Evidence-Backed</div>
                    <div className="text-[11.5px] text-slate-500">Weekly Strategy &amp; Hooks</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ecosystem / Trust Strip */}
          <div className="mt-14 border-t border-slate-200/70 pt-8 text-center">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Built for founders, creators &amp; B2B teams across your growth workflow
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-9 gap-y-3">
              {ECOSYSTEM_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600/90"
                >
                  <Icon name={item.icon} size={15} className="text-slate-400" />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Tinted Feature Highlight Cards (Matching reference image bottom trio) */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {HIGHLIGHT_CARDS.map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => scrollToSection(card.targetId)}
                className={`group flex cursor-pointer items-start justify-between gap-4 rounded-2xl border p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md ${card.cardClass}`}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm ${card.iconBoxClass}`}
                  >
                    <Icon name={card.icon} size={20} />
                  </span>
                  <div>
                    <h2 className="text-[15.5px] font-bold text-slate-900">{card.title}</h2>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{card.desc}</p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`text-base font-semibold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${card.arrowClass}`}
                >
                  ↗
                </span>
              </button>
            ))}
          </div>

          {/* Dark Gradient Bottom CTA Banner (Matches reference image footer bar) */}
          <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-r from-slate-950 via-[#1b1848] to-[#312e81] px-7 py-6 text-white shadow-xl shadow-indigo-950/15 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold tracking-tight sm:text-xl">
                Evidence-backed branding. Measurable growth.
              </h2>
              <p className="mt-1 text-sm text-indigo-100/80">
                Create your brand workspace in minutes or explore flexible plans for your team.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate(ROUTES.PRICING)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
              >
                See Pricing
              </button>
              <button
                type="button"
                onClick={() => navigate(ROUTES.AUTH.REGISTER)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-950 shadow-sm transition-all hover:bg-indigo-50"
              >
                Get Started ↗
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Section (Website Info) */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold tracking-wider text-primary uppercase">
            Platform Capabilities
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            An AI growth advisor—not just another post scheduler.
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">
            Every module inside AI Growth Manager works together: brand positioning informs content
            research, publishing logs feed performance diagnostics, and historical results shape next
            week&apos;s plan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORM_MODULES.map((mod) => (
            <div
              key={mod.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-indigo-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-primary">
                    <Icon name={mod.icon} size={18} />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {mod.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-[16.5px] font-bold text-slate-900">{mod.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{mod.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="border-y border-slate-200/80 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="text-xs font-semibold tracking-wider text-primary uppercase">
                How It Works
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                From brand strategy to published results in 4 steps.
              </h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(ROUTES.PRICING)}
              className="cursor-pointer self-start rounded-xl bg-white"
            >
              Compare plans →
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
              >
                <div className="text-xs font-bold tracking-wider text-primary">STEP {item.step}</div>
                <h3 className="mt-2.5 text-[15.5px] font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms & Security Section */}
      <section id="platforms" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
              <Icon name="link" size={14} />
              <span>Official Social Integrations</span>
            </div>
            <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-950">
              Built natively for LinkedIn and Reddit first.
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Each network uses an independent adapter tailored to platform formatting, community
              norms, rate limits, and official API permissions—with modular expansion planned for X,
              Facebook, and Instagram.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
                <div>
                  <div className="text-sm font-bold text-slate-900">LinkedIn</div>
                  <div className="text-xs text-slate-500">
                    Founder posts, thought leadership &amp; profile optimization
                  </div>
                </div>
                <Badge variant="success">OAuth Ready</Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
                <div>
                  <div className="text-sm font-bold text-slate-900">Reddit</div>
                  <div className="text-xs text-slate-500">
                    Community-native AMAs, discussions &amp; topic discovery
                  </div>
                </div>
                <Badge variant="success">OAuth Ready</Badge>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-950 p-7 text-white">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-400 uppercase">
              <Icon name="shield" size={14} />
              <span>Security &amp; Control</span>
            </div>
            <h3 className="mt-2.5 text-2xl font-bold tracking-tight">
              Your accounts stay in your hands. Always.
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              AI Growth Manager never asks for social passwords, never auto-edits external bios, and
              only publishes drafts you explicitly approve.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {[
                "OAuth 2.0 with state validation, PKCE & encrypted token storage",
                "Human-in-the-loop review before any post or profile suggestion goes live",
                "Clear separation between observed metrics and AI hypotheses",
                "One-click account disconnect and token revocation anytime",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300">
                    <Icon name="check" size={12} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate(ROUTES.AUTH.REGISTER)}
                className="cursor-pointer rounded-xl bg-gradient-to-r from-[#635bff] to-[#8b5cf6] px-5 font-semibold"
              >
                Create free account
              </Button>
              <button
                type="button"
                onClick={() => navigate(ROUTES.AUTH.LOGIN)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                Log in
              </button>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}

export default LandingPage;
