import { useState } from "react";
import { ROUTES } from "../config/routes";
import { useRouter } from "../router/routerContext";
import { Avatar, BrandLogo, Button, Icon, Input, Modal, Select } from "../../components";

const WORKSPACE_NAV = [
  { label: "Dashboard", path: ROUTES.DASHBOARD, icon: "dashboard" },
  { label: "Content Studio", path: ROUTES.CONTENT_STUDIO, icon: "sparkles" },
  { label: "Idea Discovery", path: ROUTES.CONTENT_RESEARCH, icon: "lightbulb" },
  { label: "Calendar", path: ROUTES.CONTENT_CALENDAR, icon: "calendar" },
  { label: "Posts", path: ROUTES.POSTS, icon: "fileText" },
  { label: "Publishing", path: ROUTES.PUBLISHING, icon: "send" },
  { label: "Analytics", path: ROUTES.ANALYTICS, icon: "barChart" },
  { label: "Recommendations", path: ROUTES.RECOMMENDATIONS, icon: "target" },
  { label: "Weekly Reports", path: ROUTES.REPORTS, icon: "layers" },
  { label: "Brand Profile", path: ROUTES.BRAND_PROFILE, icon: "user" },
  { label: "Connected Accounts", path: ROUTES.SOCIAL_ACCOUNTS, icon: "link" },
];

function AppLayout({ children, pageTitle = "Dashboard" }) {
  const { pathname, navigate } = useRouter();
  const [search, setSearch] = useState("");
  const [wsModalOpen, setWsModalOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [workspaceName, setWorkspaceName] = useState("Meridian Labs");
  const [newWsName, setNewWsName] = useState("");
  const [newWsIndustry, setNewWsIndustry] = useState("B2B SaaS");

  const isActive = (path) => pathname === path || pathname.startsWith(`${path}/`);

  const handleCreateWorkspace = (e) => {
    e.preventDefault();
    if (newWsName.trim()) {
      setWorkspaceName(newWsName.trim());
      setNewWsName("");
    }
    setWsModalOpen(false);
  };

  const handleNav = (path) => {
    setMobileNavOpen(false);
    navigate(path);
  };

  return (
    <div id="agm-app-shell" className="flex min-h-screen bg-surface">
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <aside
        id="agm-sidebar"
        className={`fixed inset-y-0 left-0 z-50 w-62 flex-col border-r border-border bg-background lg:z-30 lg:flex ${
          mobileNavOpen ? "flex" : "hidden"
        }`}
      >
        <div className="flex h-15 items-center border-b border-border px-4">
          <BrandLogo theme="light" size="sm" />
        </div>

        <div className="border-b border-border p-3">
          <button
            type="button"
            onClick={() => setWsModalOpen(true)}
            className="flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-background px-2.5 py-2 text-left hover:bg-surface"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">
                {workspaceName.slice(0, 1).toUpperCase()}
              </span>
              <div className="min-w-0">
                <div className="truncate text-[13px] font-semibold text-slate-900">{workspaceName}</div>
                <div className="text-[11.5px] text-slate-500">Growth • 4 members</div>
              </div>
            </div>
            <Icon name="chevronDown" size={14} className="text-muted" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-3" aria-label="Workspace navigation">
          <div className="px-2.5 pt-2 pb-1 text-[10.5px] font-semibold tracking-wider text-muted uppercase">
            Workspace
          </div>
          {WORKSPACE_NAV.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] font-medium transition-colors ${
                  active
                    ? "bg-indigo-50 text-primary font-semibold"
                    : "text-slate-600 hover:bg-surface hover:text-slate-900"
                }`}
              >
                <Icon name={item.icon} size={15} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="px-2.5 pt-4 pb-1 text-[10.5px] font-semibold tracking-wider text-muted uppercase">
            System
          </div>
          <button
            type="button"
            onClick={() => handleNav(ROUTES.ADMIN)}
            className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] font-medium transition-colors ${
              isActive(ROUTES.ADMIN)
                ? "bg-indigo-50 text-primary font-semibold"
                : "text-slate-600 hover:bg-surface hover:text-slate-900"
            }`}
          >
            <Icon name="shield" size={15} />
            <span>Admin Panel</span>
          </button>
        </nav>

        <div className="flex flex-col gap-1.5 border-t border-border p-3">
          <button
            type="button"
            onClick={() => handleNav(ROUTES.SETTINGS)}
            className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] font-medium transition-colors ${
              isActive(ROUTES.SETTINGS)
                ? "bg-indigo-50 text-primary font-semibold"
                : "text-slate-600 hover:bg-surface hover:text-slate-900"
            }`}
          >
            <Icon name="settings" size={15} />
            <span>Settings</span>
          </button>

          <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
            <Avatar initials="AK" size="sm" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-slate-900">Ayesha Khan</div>
              <div className="truncate text-[11.5px] text-slate-500">ayesha@meridianlabs.io</div>
            </div>
            <button
              type="button"
              title="Sign out"
              onClick={() => navigate(ROUTES.AUTH.LOGIN)}
              className="rounded-md p-1.5 text-muted hover:bg-surface hover:text-text"
            >
              <Icon name="logOut" size={14} />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-62">
        <header
          id="agm-topbar"
          className="sticky top-0 z-20 flex h-15 items-center justify-between gap-4 border-b border-border bg-background px-6"
        >
          <div className="flex items-center gap-2 text-[13.5px] text-slate-500">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation"
              className="rounded-md p-1.5 text-slate-600 hover:bg-surface lg:hidden"
            >
              <Icon name="layers" size={16} />
            </button>
            <span>{workspaceName}</span>
            <span>/</span>
            <strong className="font-semibold text-slate-900">{pageTitle}</strong>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden w-64 sm:block">
              <Input
                id="global-search"
                leftIcon="search"
                placeholder="Search posts, ideas, reports..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              aria-label="Notifications"
              onClick={() => handleNav(ROUTES.SETTINGS)}
            >
              <Icon name="bell" size={15} />
            </Button>
            <Avatar initials="AK" size="sm" />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-6">{children}</main>
      </div>

      <Modal
        open={wsModalOpen}
        onClose={() => setWsModalOpen(false)}
        title="Create your workspace"
        subtitle="Set up a new brand workspace for your team or startup."
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setWsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="create-workspace-form" size="sm">
              Create workspace
            </Button>
          </>
        }
      >
        <form id="create-workspace-form" className="flex flex-col gap-4" onSubmit={handleCreateWorkspace}>
          <Input
            id="ws-name"
            label="Workspace name"
            placeholder="e.g. Meridian Labs"
            value={newWsName}
            onChange={(e) => setNewWsName(e.target.value)}
            required
          />
          <Select
            id="ws-industry"
            label="Industry"
            value={newWsIndustry}
            onChange={(e) => setNewWsIndustry(e.target.value)}
            options={[
              { label: "B2B SaaS & Developer Tools", value: "B2B SaaS" },
              { label: "AI & Data Infrastructure", value: "AI" },
              { label: "Fintech & Payments", value: "Fintech" },
              { label: "Creator & Consulting", value: "Creator" },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
}

export default AppLayout;
