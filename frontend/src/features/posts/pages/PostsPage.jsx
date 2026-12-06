import { useState } from "react";
import AppLayout from "../../../app/layouts/AppLayout";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Badge, Button, Card, DataTable, Icon, PageHeader, Tabs } from "../../../components";

const POSTS_DATA = [
  { id: "1", title: "Why founder-led distribution beats paid ads in 2026", platform: "LinkedIn", status: "Published", date: "Dec 4, 09:00" },
  { id: "2", title: "How we reduced onboarding drop-off by 31%", platform: "Reddit", status: "Scheduled", date: "Dec 6, 14:00" },
  { id: "3", title: "3 lessons from 50 customer discovery calls", platform: "LinkedIn", status: "Published", date: "Dec 2, 10:30" },
  { id: "4", title: "Stop shipping features nobody asked for", platform: "Reddit", status: "Draft", date: "—" },
  { id: "5", title: "Building an AI growth loop on real metrics", platform: "LinkedIn", status: "Failed", date: "Dec 1, 08:00" },
];

const TONE = { Published: "success", Scheduled: "info", Draft: "neutral", Failed: "danger" };

function PostsPage() {
  const { navigate } = useRouter();
  const [filter, setFilter] = useState("all");

  const rows = filter === "all" ? POSTS_DATA : POSTS_DATA.filter((p) => p.status.toLowerCase() === filter);

  return (
    <AppLayout pageTitle="Posts">
      <PageHeader
        title="Posts"
        subtitle="Manage drafts, approved posts, scheduled queue items, and published history."
        actions={
          <Button variant="primary" size="sm" onClick={() => navigate(ROUTES.CONTENT_STUDIO)}>
            <Icon name="plus" size={14} /> New post
          </Button>
        }
      />

      <Card
        title="All Workspace Posts"
        actions={
          <Tabs
            activeKey={filter}
            onChange={setFilter}
            items={[
              { key: "all", label: "All" },
              { key: "published", label: "Published" },
              { key: "scheduled", label: "Scheduled" },
              { key: "draft", label: "Drafts" },
            ]}
          />
        }
      >
        <DataTable
          rows={rows}
          columns={[
            { key: "title", header: "Post Title" },
            { key: "platform", header: "Platform" },
            {
              key: "status",
              header: "Status",
              render: (row) => <Badge variant={TONE[row.status]}>{row.status}</Badge>,
            },
            { key: "date", header: "Schedule / Published" },
            {
              key: "actions",
              header: "",
              render: () => (
                <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.CONTENT_STUDIO)}>
                  Edit
                </Button>
              ),
            },
          ]}
        />
      </Card>
    </AppLayout>
  );
}

export default PostsPage;
