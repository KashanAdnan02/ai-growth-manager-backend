import AppLayout from "../../../app/layouts/AppLayout";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Badge, Button, Card, DataTable, Icon, PageHeader, ProgressBar, StatCard } from "../../../components";

const RECENT_POSTS = [
  { id: "1", title: "Why founder-led distribution beats paid ads in 2026", platform: "LinkedIn", status: "Published", engagement: "4.8%" },
  { id: "2", title: "How we reduced onboarding drop-off by 31%", platform: "Reddit", status: "Scheduled", engagement: "—" },
  { id: "3", title: "3 lessons from 50 customer discovery calls", platform: "LinkedIn", status: "Published", engagement: "6.1%" },
  { id: "4", title: "Stop shipping features nobody asked for (AMA)", platform: "Reddit", status: "Draft", engagement: "—" },
];

const STATUS_TONE = { Published: "success", Scheduled: "info", Draft: "neutral" };

function DashboardPage() {
  const { navigate } = useRouter();

  return (
    <AppLayout pageTitle="Dashboard">
      <PageHeader
        title="Growth Dashboard"
        subtitle="Track your AI Growth Score, publishing velocity, and evidence-backed recommendations."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => navigate(ROUTES.CONTENT_RESEARCH)}>
              <Icon name="lightbulb" size={14} /> Discover Ideas
            </Button>
            <Button variant="primary" size="sm" onClick={() => navigate(ROUTES.CONTENT_STUDIO)}>
              <Icon name="sparkles" size={14} /> Generate Post
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="AI Growth Score" value="84 / 100" delta="+6 pts" deltaTone="success" helper="Internal explainable score" />
        <StatCard label="Published Posts (30d)" value="24" delta="+18%" deltaTone="success" helper="16 LinkedIn • 8 Reddit" />
        <StatCard label="Avg. Engagement Rate" value="4.9%" delta="+0.7%" deltaTone="info" helper="Above 3.2% workspace baseline" />
        <StatCard label="Scheduled Queue" value="7" delta="On track" deltaTone="warning" helper="Next post: Tomorrow 9:00 AM" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card
            title="Recent & Upcoming Posts"
            subtitle="Live snapshot across your connected channels."
            actions={
              <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.POSTS)}>
                View all
              </Button>
            }
          >
            <DataTable
              rows={RECENT_POSTS}
              columns={[
                { key: "title", header: "Post" },
                { key: "platform", header: "Platform" },
                {
                  key: "status",
                  header: "Status",
                  render: (row) => <Badge variant={STATUS_TONE[row.status]}>{row.status}</Badge>,
                },
                { key: "engagement", header: "Engagement" },
              ]}
            />
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card title="Growth Score Breakdown" subtitle="Based on consistency, clarity, and audience fit.">
            <div className="flex flex-col gap-4">
              <div>
                <div className="mb-1.5 flex justify-between text-[13px] font-medium text-slate-700">
                  <span>Hook Effectiveness</span>
                  <span className="tabular-nums text-slate-900">88%</span>
                </div>
                <ProgressBar value={88} tone="success" />
              </div>
              <div>
                <div className="mb-1.5 flex justify-between text-[13px] font-medium text-slate-700">
                  <span>Publishing Cadence</span>
                  <span className="tabular-nums text-slate-900">76%</span>
                </div>
                <ProgressBar value={76} tone="primary" />
              </div>
              <div>
                <div className="mb-1.5 flex justify-between text-[13px] font-medium text-slate-700">
                  <span>Brand Voice Consistency</span>
                  <span className="tabular-nums text-slate-900">91%</span>
                </div>
                <ProgressBar value={91} tone="success" />
              </div>
            </div>
          </Card>

          <Card title="Top AI Recommendation" subtitle="Generated from your last 14 posts.">
            <p className="text-[13.5px] leading-relaxed text-slate-600">
              Posts opening with a concrete metric outperform generic advice by{" "}
              <strong className="font-semibold text-slate-900">2.3x</strong> on LinkedIn. Schedule 2
              founder-case-study posts this week.
            </p>
            <div className="mt-4">
              <Button variant="outline" size="sm" className="w-full" onClick={() => navigate(ROUTES.RECOMMENDATIONS)}>
                View all recommendations
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}

export default DashboardPage;
