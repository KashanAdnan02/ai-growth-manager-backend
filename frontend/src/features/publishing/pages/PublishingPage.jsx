import AppLayout from "../../../app/layouts/AppLayout";
import { Badge, Button, Card, DataTable, Icon, PageHeader } from "../../../components";

const LOGS = [
  { id: "pub-104", post: "Why founder-led distribution beats paid ads", platform: "LinkedIn", status: "Succeeded", attempts: "1 / 3", time: "Today, 09:00 AM" },
  { id: "pub-103", post: "How we reduced onboarding drop-off", platform: "Reddit", status: "Queued", attempts: "0 / 3", time: "Tomorrow, 02:00 PM" },
  { id: "pub-102", post: "Building an AI growth loop on real metrics", platform: "LinkedIn", status: "Failed", attempts: "3 / 3", time: "Dec 1, 08:00 AM" },
];

const STATUS_VARIANT = { Succeeded: "success", Queued: "info", Failed: "danger" };

function PublishingPage() {
  return (
    <AppLayout pageTitle="Publishing">
      <PageHeader
        title="Publishing Queue & Logs"
        subtitle="Monitor background worker execution, API responses, retries, and rate-limit status."
      />

      <Card title="Execution History" subtitle="BullMQ publishing worker logs across connected adapters.">
        <DataTable
          rows={LOGS}
          columns={[
            { key: "id", header: "Job ID" },
            { key: "post", header: "Post" },
            { key: "platform", header: "Adapter" },
            {
              key: "status",
              header: "Status",
              render: (row) => <Badge variant={STATUS_VARIANT[row.status]}>{row.status}</Badge>,
            },
            { key: "attempts", header: "Attempts" },
            { key: "time", header: "Timestamp" },
            {
              key: "action",
              header: "",
              render: (row) =>
                row.status === "Failed" ? (
                  <Button variant="outline" size="sm">
                    <Icon name="refresh" size={13} /> Retry
                  </Button>
                ) : null,
            },
          ]}
        />
      </Card>
    </AppLayout>
  );
}

export default PublishingPage;
