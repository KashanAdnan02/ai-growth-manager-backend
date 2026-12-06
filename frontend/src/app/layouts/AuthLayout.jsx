import { Badge, BrandLogo } from "../../components";

const PREVIEW_ITEMS = [
  { title: "LinkedIn Post", sub: "Thought leadership • 4m ago", status: "Published", tone: "success" },
  { title: "Reddit Discussion", sub: "r/SaaS AMA • Tomorrow 9:00", status: "Scheduled", tone: "warning" },
  { title: "AI Growth Score", sub: "Weekly evidence audit", status: "84 / 100", tone: "info" },
];

function AuthLayout({ children }) {
  return (
    <div id="agm-auth-layout" className="grid min-h-screen grid-cols-1 lg:grid-cols-[440px_1fr]">
      <aside className="hidden flex-col justify-between bg-slate-950 p-10 text-white lg:flex">
        <BrandLogo theme="dark" />

        <div>
          <p className="mb-3 text-[11px] font-semibold tracking-widest text-indigo-400 uppercase">
            AI-Powered Growth
          </p>
          <h1 className="mb-3.5 text-[30px] leading-[1.2] font-bold tracking-tight text-white">
            Grow your brand on evidence, not guesswork.
          </h1>
          <p className="mb-7 text-sm leading-relaxed text-slate-300">
            Define your brand voice, generate platform-native content, and measure what actually moves the needle.
          </p>

          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
            {PREVIEW_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-3 rounded-lg bg-white/[0.04] px-3.5 py-2.5"
              >
                <div>
                  <div className="text-[13px] font-semibold text-white">{item.title}</div>
                  <div className="text-xs text-slate-400">{item.sub}</div>
                </div>
                <Badge variant={item.tone}>{item.status}</Badge>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-slate-500">© 2026 AI Growth Manager. Built for founders &amp; creators.</p>
      </aside>

      <main className="flex items-center justify-center bg-background px-6 py-10">
        <div className="w-full max-w-[400px]">{children}</div>
      </main>
    </div>
  );
}

export default AuthLayout;
