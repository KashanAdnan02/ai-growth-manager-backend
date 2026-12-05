import { useState } from "react";
import AppLayout from "../../../app/layouts/AppLayout";
import { Badge, Button, Card, Icon, PageHeader } from "../../../components";

const INITIAL_ACCOUNTS = [
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Ayesha Khan • Meridian Labs",
    scopes: "w_member_social, r_liteprofile",
    status: "Connected",
    expires: "Expires in 52 days",
  },
  {
    id: "reddit",
    name: "Reddit",
    handle: "u/meridian_founder",
    scopes: "submit, read, identity",
    status: "Connected",
    expires: "Auto-refresh enabled",
  },
  {
    id: "x",
    name: "X (Twitter)",
    handle: "Not connected",
    scopes: "Adapter planned for Phase 2",
    status: "Coming soon",
    expires: "—",
  },
];

function SocialAccountsPage() {
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);

  const toggleConnection = (id) => {
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id !== id || acc.status === "Coming soon") return acc;
        return {
          ...acc,
          status: acc.status === "Connected" ? "Disconnected" : "Connected",
        };
      })
    );
  };

  return (
    <AppLayout pageTitle="Connected Accounts">
      <PageHeader
        title="Connected Social Accounts"
        subtitle="Authorize official OAuth connections, inspect token scopes, and manage publishing permissions."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {accounts.map((acc) => (
          <Card
            key={acc.id}
            title={acc.name}
            subtitle={acc.handle}
            actions={
              <Badge
                variant={
                  acc.status === "Connected"
                    ? "success"
                    : acc.status === "Coming soon"
                    ? "neutral"
                    : "danger"
                }
              >
                {acc.status}
              </Badge>
            }
            footer={
              acc.status === "Coming soon" ? (
                <span className="text-xs text-muted">Adapter disabled in registry</span>
              ) : (
                <div className="flex w-full justify-between gap-2">
                  <Button variant="outline" size="sm">
                    <Icon name="refresh" size={13} /> Refresh
                  </Button>
                  <Button
                    variant={acc.status === "Connected" ? "ghost" : "primary"}
                    size="sm"
                    onClick={() => toggleConnection(acc.id)}
                  >
                    {acc.status === "Connected" ? "Disconnect" : "Connect"}
                  </Button>
                </div>
              )
            }
          >
            <div className="flex flex-col gap-2 text-xs text-muted">
              <div>
                <strong className="text-text">Scopes:</strong> {acc.scopes}
              </div>
              <div>
                <strong className="text-text">Token status:</strong> {acc.expires}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AppLayout>
  );
}

export default SocialAccountsPage;
