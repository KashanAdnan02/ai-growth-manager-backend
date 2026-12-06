import { useEffect, useState } from "react";
import { ROUTES } from "../../../app/config/routes";
import { useRouter } from "../../../app/router/routerContext";
import { BrandLogo, Button, Icon } from "../../../components";

const NAV_ITEMS = [
  { label: "Home", path: ROUTES.ROOT, sectionId: null },
  { label: "Features", path: ROUTES.ROOT, sectionId: "features" },
  { label: "Workflow", path: ROUTES.ROOT, sectionId: "workflow" },
  { label: "Platforms", path: ROUTES.ROOT, sectionId: "platforms" },
  { label: "Pricing", path: ROUTES.PRICING, sectionId: null },
];

const VALID_SECTIONS = new Set(["features", "workflow", "platforms"]);

function getInitialSection(pathname) {
  if (pathname !== ROUTES.ROOT && pathname !== "") return null;
  const hash = window.location.hash.replace(/^#/, "");
  return VALID_SECTIONS.has(hash) ? hash : null;
}

function MarketingNavbar() {
  const { pathname, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(() => getInitialSection(pathname));

  useEffect(() => {
    if (pathname !== ROUTES.ROOT && pathname !== "") return;
    const hash = window.location.hash.replace(/^#/, "");
    if (!VALID_SECTIONS.has(hash)) return;
    const timer = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
    return () => clearTimeout(timer);
  }, [pathname]);

  const isItemActive = (item) => {
    if (item.path === ROUTES.PRICING) {
      return pathname === ROUTES.PRICING;
    }
    if (pathname !== ROUTES.ROOT && pathname !== "") {
      return false;
    }
    if (item.sectionId) {
      return activeSection === item.sectionId;
    }
    return activeSection === null;
  };

  const handleNavClick = (item) => {
    setMobileOpen(false);
    if (item.sectionId) {
      setActiveSection(item.sectionId);
      if (pathname !== ROUTES.ROOT && pathname !== "") {
        navigate(ROUTES.ROOT);
        window.history.replaceState(null, "", `${ROUTES.ROOT}#${item.sectionId}`);
        return;
      }
      window.history.replaceState(null, "", `${ROUTES.ROOT}#${item.sectionId}`);
      document.getElementById(item.sectionId)?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setActiveSection(null);
    if (item.path === ROUTES.ROOT && (pathname === ROUTES.ROOT || pathname === "")) {
      window.history.replaceState(null, "", ROUTES.ROOT);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    navigate(item.path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-17 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <button
          type="button"
          onClick={() => handleNavClick(NAV_ITEMS[0])}
          className="cursor-pointer text-left focus:outline-none"
          aria-label="AI Growth Manager Home"
        >
          <BrandLogo theme="light" size="md" />
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = isItemActive(item);

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative cursor-pointer py-1 text-[14px] font-medium transition-colors ${
                  isActive ? "font-semibold text-slate-900" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-1 left-0 h-0.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(ROUTES.AUTH.LOGIN)}
            className="cursor-pointer rounded-lg border-slate-200 bg-white px-4 font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
          >
            Log in
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate(ROUTES.AUTH.REGISTER)}
            className="cursor-pointer rounded-lg bg-gradient-to-r from-[#635bff] to-[#8b5cf6] px-4 font-semibold text-white shadow-sm shadow-indigo-500/20 hover:opacity-95"
          >
            Sign up
            <span aria-hidden="true" className="text-xs">
              ↗
            </span>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 md:hidden"
        >
          <Icon name={mobileOpen ? "x" : "layers"} size={18} />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isItemActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`rounded-lg px-3 py-2 text-left text-sm font-medium ${
                    isActive
                      ? "bg-indigo-50 font-semibold text-primary"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => {
                setMobileOpen(false);
                navigate(ROUTES.AUTH.LOGIN);
              }}
            >
              Log in
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="w-full bg-gradient-to-r from-[#635bff] to-[#8b5cf6]"
              onClick={() => {
                setMobileOpen(false);
                navigate(ROUTES.AUTH.REGISTER);
              }}
            >
              Sign up ↗
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default MarketingNavbar;
