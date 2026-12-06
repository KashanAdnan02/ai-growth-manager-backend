import { ROUTES } from "../../../app/config/routes";
import { useRouter } from "../../../app/router/routerContext";
import { BrandLogo } from "../../../components";

function MarketingFooter() {
  const { navigate } = useRouter();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <BrandLogo theme="light" size="sm" />
            <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-slate-500">
              AI-powered personal branding and startup growth automation. Built with official OAuth 2.0
              integrations, encrypted tokens, and human-approved publishing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[13.5px] font-medium text-slate-600">
            <button
              type="button"
              onClick={() => navigate(ROUTES.ROOT)}
              className="cursor-pointer transition-colors hover:text-slate-900"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate(ROUTES.PRICING)}
              className="cursor-pointer transition-colors hover:text-slate-900"
            >
              Pricing
            </button>
            <button
              type="button"
              onClick={() => navigate(ROUTES.AUTH.LOGIN)}
              className="cursor-pointer transition-colors hover:text-slate-900"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => navigate(ROUTES.AUTH.REGISTER)}
              className="cursor-pointer font-semibold text-primary transition-colors hover:opacity-85"
            >
              Sign up
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <span>© 2026 AI Growth Manager. All rights reserved.</span>
          <span>Official LinkedIn &amp; Reddit OAuth • Explainable AI Analytics</span>
        </div>
      </div>
    </footer>
  );
}

export default MarketingFooter;
