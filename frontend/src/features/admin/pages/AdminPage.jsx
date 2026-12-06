import { useState } from "react";
import AppLayout from "../../../app/layouts/AppLayout";
import { Badge, Button, Card, DataTable, PageHeader, StatCard, Tabs } from "../../../components";

const WORKSPACES = [
  { id: "ws-1", name: "Meridian Labs", owner: "ayesha@meridianlabs.io", plan: "Growth", status: "Active", posts: 24 },
  { id: "ws-2", name: "Northstar AI", owner: "ali@northstar.dev", plan: "Pro", status: "Active", posts: 61 },
  { id: "ws-3", name: "Kestrel Studio", owner: "maya@kestrel.co", plan: "Starter", status: "Trial", posts: 8 },
];

const SYSTEM_LOGS = [
  { id: "log-1", service: "BullMQ Publishing", event: "LinkedIn adapter rate-limit backoff (30s)", level: "Warning", time: "12m ago" },
  { id: "log-2", service: "AI Content Engine", event: "Generated 48 drafts • avg latency 1.4s", level: "Healthy", time: "28m ago" },
  { id: "log-3", service: "OAuth Refresh Worker", event: "Refreshed 14 Reddit tokens", level: "Healthy", time: "1h ago" },
];

function AdminPage() {
  const [tab, setTab] = useState("workspaces");

  return (
    <AppLayout pageTitle="Admin Panel">
      <PageHeader
        title="Platform Administration"
        subtitle="Monitor workspaces, AI usage, social adapter health, and background job queues."
        actions={
          <Tabs
            activeKey={tab}
            onChange={setTab}
            items={[
              { key: "workspaces", label: "Workspaces" },
              { key: "logs", label: "System Logs" },
            ]}
          />
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Workspaces" value="128" delta="+12%" deltaTone="success" />
        <StatCard label="AI Tokens Used (24h)" value="1.8M" delta="Normal" deltaTone="info" />
        <StatCard label="Publishing Success Rate" value="99.2%" delta="Healthy" deltaTone="success" />
        <StatCard label="Failed Jobs (24h)" value="2" delta="Actionable" deltaTone="warning" />
      </div>

      {tab === "workspaces" ? (
        <Card title="Registered Workspaces">
          <DataTable
            rows={WORKSPACES}
            columns={[
              { key: "name", header: "Workspace" },
              { key: "owner", header: "Owner" },
              { key: "plan", header: "Plan" },
              {
                key: "status",
                header: "Status",
                render: (row) => <Badge variant={row.status === "Active" ? "success" : "warning"}>{row.status}</Badge>,
              },
              { key: "posts", header: "Posts (30d)" },
              {
                key: "action",
                header: "",
                render: () => <Button variant="ghost" size="sm">Inspect</Button>,
              },
            ]}
          />
        </Card>
      ) : (
        <Card title="System & Worker Logs">
          <DataTable
            rows={SYSTEM_LOGS}
            columns={[
              { key: "service", header: "Service" },
              { key: "event", header: "Event" },
              {
                key: "level",
                header: "Level",
                render: (row) => <Badge variant={row.level === "Healthy" ? "success" : "warning"}>{row.level}</Badge>,
              },
              { key: "time", header: "Time" },
            ]}
          />
        </Card>
      )}
    </AppLayout>
  );
}

export default AdminPage;
