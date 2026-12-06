import { useState } from "react";
import AppLayout from "../../../app/layouts/AppLayout";
import {
  Avatar,
  Badge,
  Button,
  Card,
  DataTable,
  Icon,
  Input,
  Modal,
  PageHeader,
  ProgressBar,
  Select,
  Textarea,
  Toggle,
} from "../../../components";

const NAV_GROUPS = [
  {
    group: "Account",
    items: [
      { key: "profile", label: "Profile" },
      { key: "security", label: "Security" },
      { key: "notifications", label: "Notifications" },
    ],
  },
  {
    group: "Workspace",
    items: [
      { key: "workspace", label: "Workspace" },
      { key: "team", label: "Team" },
      { key: "integrations", label: "Integrations" },
      { key: "billing", label: "Billing" },
    ],
  },
];

const INITIAL_NOTIFS = [
  { id: "pub", group: "Publishing", label: "Post published", desc: "When a scheduled post goes live on a connected account.", inApp: true, email: false },
  { id: "fail", group: "Publishing", label: "Post failed to publish", desc: "Immediate alert when an adapter returns an error.", inApp: true, email: true },
  { id: "draft", group: "Publishing", label: "Draft needs your approval", desc: "When AI or a teammate submits a post for review.", inApp: true, email: true },
  { id: "weekly", group: "Insights", label: "Weekly growth report", desc: "Monday summary of reach, top posts, and next week plan.", inApp: true, email: true },
  { id: "idea", group: "Insights", label: "New research opportunity", desc: "High-priority topics matching your content pillars.", inApp: true, email: false },
  { id: "login", group: "Account & Security", label: "New login alert", desc: "When your account is accessed from a new device.", inApp: true, email: true },
];

const TEAM_MEMBERS = [
  { id: "1", name: "Ayesha Khan", email: "ayesha@meridianlabs.io", role: "Owner", status: "Active", joined: "Jan 12, 2026" },
  { id: "2", name: "Zain Malik", email: "zain@meridianlabs.io", role: "Admin", status: "Active", joined: "Feb 03, 2026" },
  { id: "3", name: "Sara Ahmed", email: "sara@meridianlabs.io", role: "Editor", status: "Active", joined: "Mar 18, 2026" },
  { id: "4", name: "Omar Tariq", email: "omar@meridianlabs.io", role: "Viewer", status: "Pending", joined: "Invited" },
];

const INVOICES = [
  { id: "inv-1", date: "Dec 01, 2026", amount: "$49.00", status: "Paid" },
  { id: "inv-2", date: "Nov 01, 2026", amount: "$49.00", status: "Paid" },
  { id: "inv-3", date: "Oct 01, 2026", amount: "$49.00", status: "Paid" },
];

function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [notifs, setNotifs] = useState(INITIAL_NOTIFS);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Editor");
  const [digestCommunity, setDigestCommunity] = useState(false);
  const [digestUpdates, setDigestUpdates] = useState(true);

  const toggleNotif = (id, channel) => {
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, [channel]: !n[channel] } : n)));
  };

  return (
    <AppLayout pageTitle="Settings">
      <PageHeader
        title="Settings"
        subtitle="Manage your account, security, notifications, team, and workspace billing."
      />

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-[200px_1fr]">
        <nav className="flex flex-col gap-1" aria-label="Settings sections">
          {NAV_GROUPS.map((grp) => (
            <div key={grp.group} className="mb-2">
              <div className="px-3 py-1.5 text-[11px] font-semibold tracking-wider text-muted uppercase">
                {grp.group}
              </div>
              <div className="flex flex-col gap-0.5">
                {grp.items.map((item) => {
                  const active = activeTab === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveTab(item.key)}
                      className={`w-full rounded-lg px-3 py-2 text-left text-[13.5px] font-medium transition-colors ${
                        active
                          ? "bg-background text-slate-900 font-semibold shadow-xs border border-border"
                          : "text-slate-600 hover:bg-background/60 hover:text-slate-900"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-5">
          {activeTab === "profile" && (
            <>
              <Card
                title="Personal information"
                subtitle="This appears across your workspaces and AI-generated author signatures."
                footer={
                  <>
                    <span className="text-xs text-muted">Last saved 10 minutes ago</span>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Cancel</Button>
                      <Button variant="primary" size="sm">Save changes</Button>
                    </div>
                  </>
                }
              >
                <div className="mb-5 flex items-center gap-4">
                  <Avatar initials="AK" size="lg" />
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Icon name="upload" size={13} /> Upload photo
                    </Button>
                    <Button variant="ghost" size="sm">Remove</Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input id="prof-name" label="Full name" defaultValue="Ayesha Khan" />
                  <Input id="prof-title" label="Job title" defaultValue="Founder & CEO" />
                  <Input id="prof-email" label="Email" type="email" defaultValue="ayesha@meridianlabs.io" />
                  <Input id="prof-company" label="Company" defaultValue="Meridian Labs" />
                  <div className="sm:col-span-2">
                    <Textarea
                      id="prof-bio"
                      label="Short bio"
                      defaultValue="Building Meridian Labs. Writing about B2B distribution, founder-led growth, and AI workflows."
                    />
                  </div>
                  <Select
                    id="prof-tz"
                    label="Timezone"
                    defaultValue="UTC+5"
                    options={[
                      { label: "Asia/Karachi (UTC+5)", value: "UTC+5" },
                      { label: "America/New_York (UTC-5)", value: "UTC-5" },
                      { label: "Europe/London (UTC+0)", value: "UTC+0" },
                    ]}
                  />
                  <Select
                    id="prof-lang"
                    label="Language"
                    defaultValue="en"
                    options={[
                      { label: "English (US)", value: "en" },
                      { label: "English (UK)", value: "en-gb" },
                    ]}
                  />
                </div>
              </Card>

              <Card variant="danger" title="Delete account" subtitle="Permanently delete your personal data and workspace access.">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[13px] text-slate-600">
                    Once deleted, your account cannot be recovered. Export any reports before continuing.
                  </p>
                  <Button variant="outline" size="sm" className="border-red-300 text-red-700 hover:bg-red-50">
                    Delete account
                  </Button>
                </div>
              </Card>
            </>
          )}

          {activeTab === "security" && (
            <>
              <Card
                title="Password"
                subtitle="Use at least 8 characters including a number and a symbol."
                footer={
                  <>
                    <span className="text-xs text-muted">Last changed 42 days ago</span>
                    <Button variant="primary" size="sm">Update password</Button>
                  </>
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Input id="sec-cur" label="Current password" type="password" defaultValue="••••••••••••" />
                  </div>
                  <Input id="sec-new" label="New password" type="password" placeholder="Enter new password" />
                  <Input id="sec-conf" label="Confirm new password" type="password" placeholder="Re-enter new password" />
                </div>
              </Card>

              <Card
                title="Active sessions"
                subtitle="Devices currently signed in to your account."
                footer={
                  <>
                    <span className="text-xs text-muted">3 active sessions</span>
                    <Button variant="outline" size="sm">Sign out all other sessions</Button>
                  </>
                }
              >
                <div className="flex flex-col divide-y divide-border">
                  {[
                    { device: "Chrome on Windows", loc: "Lahore, PK • 192.168.1.14", current: true },
                    { device: "Safari on iPhone", loc: "Lahore, PK • 2 hours ago", current: false },
                    { device: "Firefox on macOS", loc: "London, UK • 3 days ago", current: false },
                  ].map((s) => (
                    <div key={s.device} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-medium text-text">
                          {s.device}
                          {s.current && <Badge variant="success">Current session</Badge>}
                        </div>
                        <div className="text-xs text-muted">{s.loc}</div>
                      </div>
                      {!s.current && (
                        <Button variant="outline" size="sm">Revoke</Button>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}

          {activeTab === "notifications" && (
            <>
              <Card title="Notification preferences" subtitle="Choose what you hear about, and where.">
                <div className="divide-y divide-border">
                  {notifs.map((n) => (
                    <div key={n.id} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                      <div>
                        <div className="text-sm font-medium text-slate-900">{n.label}</div>
                        <div className="text-[13px] text-slate-500">{n.desc}</div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                          <span>In-App</span>
                          <Toggle checked={n.inApp} onChange={() => toggleNotif(n.id, "inApp")} label={`${n.label} in-app`} />
                        </div>
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                          <span>Email</span>
                          <Toggle checked={n.email} onChange={() => toggleNotif(n.id, "email")} label={`${n.label} email`} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card title="Email digest" subtitle="Low-volume summaries of community and product news.">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-text">Community digest</div>
                      <div className="text-xs text-muted">Weekly highlights from founder growth benchmarks.</div>
                    </div>
                    <Toggle checked={digestCommunity} onChange={setDigestCommunity} label="Community digest" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-text">Product updates &amp; tips</div>
                      <div className="text-xs text-muted">Occasional notes about new adapters and AI features.</div>
                    </div>
                    <Toggle checked={digestUpdates} onChange={setDigestUpdates} label="Product updates" />
                  </div>
                </div>
              </Card>
            </>
          )}

          {activeTab === "workspace" && (
            <Card
              title="Workspace details"
              subtitle="General settings for Meridian Labs."
              footer={
                <>
                  <span className="text-xs text-muted">Workspace ID: ws_meridian_01</span>
                  <Button variant="primary" size="sm">Save changes</Button>
                </>
              }
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input id="ws-set-name" label="Workspace name" defaultValue="Meridian Labs" />
                <Input id="ws-set-slug" label="Workspace URL slug" defaultValue="meridian-labs" />
                <Select
                  id="ws-set-ind"
                  label="Industry"
                  defaultValue="B2B SaaS"
                  options={[
                    { label: "B2B SaaS", value: "B2B SaaS" },
                    { label: "AI & Data", value: "AI" },
                  ]}
                />
                <Select
                  id="ws-set-tz"
                  label="Default publishing timezone"
                  defaultValue="UTC+5"
                  options={[
                    { label: "Asia/Karachi (UTC+5)", value: "UTC+5" },
                    { label: "America/New_York (UTC-5)", value: "UTC-5" },
                  ]}
                />
              </div>
            </Card>
          )}

          {activeTab === "team" && (
            <Card
              title="Team members"
              subtitle="Invite teammates and manage workspace permissions."
              actions={
                <Button variant="primary" size="sm" onClick={() => setInviteOpen(true)}>
                  <Icon name="plus" size={14} /> Invite member
                </Button>
              }
            >
              <DataTable
                rows={TEAM_MEMBERS}
                columns={[
                  {
                    key: "name",
                    header: "Member",
                    render: (row) => (
                      <div>
                        <div className="font-medium text-text">{row.name}</div>
                        <div className="text-xs text-muted">{row.email}</div>
                      </div>
                    ),
                  },
                  { key: "role", header: "Role" },
                  {
                    key: "status",
                    header: "Status",
                    render: (row) => (
                      <Badge variant={row.status === "Active" ? "success" : "warning"}>{row.status}</Badge>
                    ),
                  },
                  { key: "joined", header: "Joined" },
                ]}
              />
            </Card>
          )}

          {activeTab === "integrations" && (
            <Card title="Social & API Integrations" subtitle="Connected OAuth channels and webhook endpoints.">
              <div className="flex flex-col gap-3">
                {[
                  { name: "LinkedIn", desc: "Connected as Ayesha Khan • w_member_social", status: "Connected" },
                  { name: "Reddit", desc: "Connected as u/meridian_founder • submit, read", status: "Connected" },
                ].map((int) => (
                  <div key={int.name} className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-text">
                        {int.name} <Badge variant="success">{int.status}</Badge>
                      </div>
                      <div className="mt-0.5 text-xs text-muted">{int.desc}</div>
                    </div>
                    <Button variant="outline" size="sm">Manage</Button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === "billing" && (
            <>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Card variant="dark" title="Growth Plan" subtitle="Billed monthly • Renews Jan 1, 2027" actions={<Badge variant="success">Active</Badge>}>
                  <div className="text-3xl font-bold text-white">$49<span className="text-sm font-normal text-slate-400"> / month</span></div>
                  <div className="mt-4 flex gap-2">
                    <Button variant="primary" size="sm">Upgrade plan</Button>
                    <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">Manage billing</Button>
                  </div>
                </Card>

                <Card title="Payment method" subtitle="Used for monthly workspace renewals.">
                  <div className="flex items-center justify-between rounded-lg border border-border p-3.5">
                    <div className="flex items-center gap-3">
                      <Icon name="creditCard" size={18} className="text-primary" />
                      <div>
                        <div className="text-sm font-medium text-text">Visa ending in 4242</div>
                        <div className="text-xs text-muted">Expires 08 / 2028</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Update</Button>
                  </div>
                </Card>
              </div>

              <Card title="Usage & Limits" subtitle="Current billing cycle consumption.">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <div className="mb-1.5 flex justify-between text-xs font-medium">
                      <span>AI Content Generations</span>
                      <span>142 / 300</span>
                    </div>
                    <ProgressBar value={142} max={300} tone="primary" />
                  </div>
                  <div>
                    <div className="mb-1.5 flex justify-between text-xs font-medium">
                      <span>Team Seats</span>
                      <span>4 / 5</span>
                    </div>
                    <ProgressBar value={4} max={5} tone="warning" />
                  </div>
                </div>
              </Card>

              <Card title="Invoices">
                <DataTable
                  rows={INVOICES}
                  columns={[
                    { key: "date", header: "Date" },
                    { key: "amount", header: "Amount" },
                    {
                      key: "status",
                      header: "Status",
                      render: (row) => <Badge variant="success">{row.status}</Badge>,
                    },
                    {
                      key: "dl",
                      header: "",
                      render: () => <Button variant="ghost" size="sm">Download</Button>,
                    },
                  ]}
                />
              </Card>
            </>
          )}
        </div>
      </div>

      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite team member"
        subtitle="Send an email invitation to join Meridian Labs."
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setInviteEmail("");
                setInviteOpen(false);
              }}
            >
              Send invite
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input
            id="invite-email"
            label="Email address"
            type="email"
            placeholder="teammate@company.com"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
          />
          <Select
            id="invite-role"
            label="Role"
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value)}
            options={[
              { label: "Admin — Full workspace & billing access", value: "Admin" },
              { label: "Editor — Create, edit, and schedule posts", value: "Editor" },
              { label: "Viewer — Read analytics & reports", value: "Viewer" },
            ]}
          />
        </div>
      </Modal>
    </AppLayout>
  );
}

export default SettingsPage;
