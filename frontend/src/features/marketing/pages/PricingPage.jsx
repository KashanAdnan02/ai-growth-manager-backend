import { useState } from "react";
import { ROUTES } from "../../../app/config/routes";
import { useRouter } from "../../../app/router/routerContext";
import { Badge, Button, Icon } from "../../../components";
import MarketingNavbar from "../components/MarketingNavbar";
import MarketingFooter from "../components/MarketingFooter";

const PLANS = [
  {
    name: "Starter",
    badge: null,
    monthlyPrice: 0,
    annualPrice: 0,
    description: "For solo founders & creators setting up their AI brand voice.",
    cta: "Get started free",
    ctaVariant: "outline",
    highlighted: false,
    features: [
      "1 Brand Profile & Content Pillar setup",
      "1 Connected Social Account (LinkedIn or Reddit)",
      "25 AI Content Generations / month",
      "Content Calendar & manual draft approval",
      "Core AI Growth Score snapshot",
    ],
  },
  {
    name: "Growth",
    badge: "Most Popular",
    monthlyPrice: 49,
    annualPrice: 39,
    description: "For growing startups automating consistent LinkedIn & Reddit output.",
    cta: "Start 14-day free trial",
    ctaVariant: "primary",
    highlighted: true,
    features: [
      "Up to 5 Team Seats & 1 full Workspace",
      "300 AI Content Generations / month",
      "LinkedIn & Reddit OAuth integrations",
      "AI Idea Discovery & topic recommendations",
      "Automated background scheduling & logs",
      "Post diagnostics & Weekly AI Growth Reports",
    ],
  },
  {
    name: "Scale",
    badge: null,
    monthlyPrice: 129,
    annualPrice: 103,
    description: "For multi-brand teams & agencies needing governance and scale.",
    cta: "Sign up for Scale",
    ctaVariant: "outline",
    highlighted: false,
    features: [
      "15 Team Seats & multiple Brand Workspaces",
      "Unlimited AI Content Generations",
      "Role-based approval workflows (Admin, Editor, Viewer)",
      "Priority background publishing queue",
      "Historical Brand Insights & exportable reports",
      "Admin monitoring & audit log visibility",
    ],
  },
];

const COMPARISON_ROWS = [
  { feature: "Brand Profiles", starter: "1", growth: "3", scale: "Unlimited" },
  { feature: "Connected Social Accounts", starter: "1", growth: "LinkedIn + Reddit", scale: "All Supported" },
  { feature: "AI Content Generations / mo", starter: "25", growth: "300", scale: "Unlimited" },
  { feature: "Team Seats", starter: "1", growth: "5", scale: "15" },
  { feature: "Automated Background Scheduling", starter: "Manual only", growth: "Included", scale: "Priority Queue" },
  { feature: "AI Post Analysis & Hooks", starter: "Basic", growth: "Full Evidence Audit", scale: "Full + Historical" },
  { feature: "Weekly AI Growth Reports", starter: "—", growth: "Dashboard + Email", scale: "Custom Cadence" },
  { feature: "Role-Based Access & Admin Panel", starter: "—", growth: "Workspace Roles", scale: "Full Admin Controls" },
];

const FAQS = [
  {
    q: "Does AI Growth Manager ever post without my approval?",
    a: "Never. Every generated post and profile optimization suggestion requires explicit user review and approval before scheduling or publishing through official OAuth APIs.",
  },
  {
    q: "Which social platforms are included right now?",
    a: "LinkedIn and Reddit are fully supported through official OAuth 2.0 integrations. Our adapter architecture is also built to add X, Facebook, and Instagram cleanly.",
  },
  {
    q: "How is the AI Growth Score calculated?",
    a: "It is an internal, explainable indicator combining hook effectiveness, publishing cadence, clarity, and brand voice consistency alongside observed engagement metrics.",
  },
  {
    q: "Can I upgrade, downgrade, or cancel anytime?",
    a: "Yes. You can switch between Starter, Growth, and Scale directly from Workspace Settings → Billing with no lock-in.",
  },
];

function PricingPage() {
  const { navigate } = useRouter();
  const [annual, setAnnual] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingNavbar />

      {/* Header Section */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-slate-50 via-[#f3f4ff] to-[#eef2ff]/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-10 h-72 w-72 rounded-full bg-indigo-300/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs">
              <Icon name="creditCard" size={13} className="text-primary" />
              <span>Simple, Transparent Pricing</span>
            </div>

            <h1 className="mt-4 text-4xl leading-[1.1] font-bold tracking-tight text-slate-950 sm:text-5xl">
              Plans Built for{" "}
              <span className="bg-gradient-to-r from-[#635bff] via-[#7c3aed] to-[#2563eb] bg-clip-text text-transparent">
                Measurable Growth.
              </span>
            </h1>

            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
              Start free to define your brand voice, and upgrade when your LinkedIn and Reddit
              publishing engine scales.
            </p>

            {/* Billing Cycle Toggle */}
            <div className="mt-8 inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  !annual
                    ? "bg-slate-950 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  annual
                    ? "bg-slate-950 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>Annual</span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          {/* 3 Pricing Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => {
              const price = annual ? plan.annualPrice : plan.monthlyPrice;
              return (
                <div
                  key={plan.name}
                  className={`relative flex flex-col justify-between rounded-2xl p-7 transition-all ${
                    plan.highlighted
                      ? "border-2 border-[#635bff] bg-white shadow-xl shadow-indigo-500/12"
                      : "border border-slate-200 bg-white/95 shadow-xs hover:border-indigo-200 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-bold text-slate-950">{plan.name}</h2>
                      {plan.badge && <Badge variant="info">{plan.badge}</Badge>}
                    </div>

                    <p className="mt-2 min-h-[42px] text-[13.5px] leading-relaxed text-slate-600">
                      {plan.description}
                    </p>

                    <div className="mt-5 flex items-baseline gap-1.5 border-b border-slate-100 pb-6">
                      <span className="text-4xl font-bold tracking-tight text-slate-950 tabular-nums">
                        ${price}
                      </span>
                      <span className="text-sm font-medium text-slate-500">
                        / month{annual && price > 0 ? " (billed annually)" : ""}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-[13.5px] text-slate-700">
                          <span className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-primary">
                            <Icon name="check" size={12} />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Button
                      variant={plan.highlighted ? "primary" : "outline"}
                      size="lg"
                      onClick={() => navigate(ROUTES.AUTH.REGISTER)}
                      className={`w-full cursor-pointer rounded-xl font-semibold ${
                        plan.highlighted
                          ? "bg-gradient-to-r from-[#635bff] to-[#8b5cf6] text-white shadow-md shadow-indigo-500/20 hover:opacity-95"
                          : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
        <div className="text-center">
          <div className="text-xs font-semibold tracking-wider text-primary uppercase">
            Plan Comparison
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Everything included across every tier
          </h2>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                <th className="px-5 py-4">Capability</th>
                <th className="px-5 py-4">Starter</th>
                <th className="px-5 py-4 text-primary">Growth</th>
                <th className="px-5 py-4">Scale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3.5 font-medium text-slate-900">{row.feature}</td>
                  <td className="px-5 py-3.5 text-slate-600">{row.starter}</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">{row.growth}</td>
                  <td className="px-5 py-3.5 text-slate-600">{row.scale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-slate-200/70 bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
          <div className="max-w-xl">
            <div className="text-xs font-semibold tracking-wider text-primary uppercase">FAQ</div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Common questions about plans &amp; security
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <h3 className="text-[15.5px] font-bold text-slate-900">{item.q}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>

          {/* Bottom Dark CTA Banner */}
          <div className="mt-12 flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-r from-slate-950 via-[#1b1848] to-[#312e81] px-7 py-6 text-white shadow-xl shadow-indigo-950/15 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                Ready to build your AI-powered growth engine?
              </h3>
              <p className="mt-1 text-sm text-indigo-100/80">
                Start free today or sign in to continue with your existing workspace.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate(ROUTES.AUTH.LOGIN)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => navigate(ROUTES.AUTH.REGISTER)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-950 shadow-sm transition-all hover:bg-indigo-50"
              >
                Sign up free ↗
              </button>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}

export default PricingPage;
