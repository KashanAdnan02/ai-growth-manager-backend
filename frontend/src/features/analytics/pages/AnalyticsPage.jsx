import AppLayout from "../../../app/layouts/AppLayout";
import { Badge, Card, DataTable, PageHeader, ProgressBar, StatCard } from "../../../components";

const TOP_POSTS = [
  { id: "1", title: "3 lessons from 50 customer discovery calls", platform: "LinkedIn", impressions: "14,280", engagement: "6.1%", assessment: "Strong hook & specific numbers" },
  { id: "2", title: "Why founder-led distribution beats paid ads", platform: "LinkedIn", impressions: "9,840", engagement: "4.8%", assessment: "Clear contrarian framing" },
  { id: "3", title: "How we cut onboarding drop-off by 31%", platform: "Reddit", impressions: "6,120", engagement: "5.4%", assessment: "High comment depth in r/SaaS" },
];

function AnalyticsPage() {
  return (
    <AppLayout pageTitle="Analytics">
      <PageHeader
        title="Analytics & Content Intelligence"
        subtitle="Observed platform metrics paired with AI post evaluations (clearly separated from raw telemetry)."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Impressions (30d)" value="38,420" delta="+24%" deltaTone="success" />
        <StatCard label="Reactions & Upvotes" value="1,490" delta="+19%" deltaTone="success" />
        <StatCard label="Comments" value="312" delta="+11%" deltaTone="info" />
        <StatCard label="Follower Growth" value="+418" delta="+8.4%" deltaTone="success" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title="Top Performing Posts" subtitle="Observed metrics + AI post assessment.">
            <DataTable
              rows={TOP_POSTS}
              columns={[
                { key: "title", header: "Post" },
                { key: "platform", header: "Platform" },
                { key: "impressions", header: "Impressions" },
                { key: "engagement", header: "Eng. Rate" },
                {
                  key: "assessment",
                  header: "AI Assessment",
                  render: (row) => <Badge variant="info">{row.assessment}</Badge>,
                },
              ]}
            />
          </Card>
        </div>

        <Card title="Platform Distribution" subtitle="Share of engagement by channel.">
          <div className="flex flex-col gap-4">
            <div>
              <div className="mb-1.5 flex justify-between text-xs font-medium">
                <span>LinkedIn</span>
                <span>68%</span>
              </div>
              <ProgressBar value={68} tone="primary" />
            </div>
            <div>
              <div className="mb-1.5 flex justify-between text-xs font-medium">
                <span>Reddit</span>
                <span>32%</span>
              </div>
              <ProgressBar value={32} tone="success" />
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}

export default AnalyticsPage;
