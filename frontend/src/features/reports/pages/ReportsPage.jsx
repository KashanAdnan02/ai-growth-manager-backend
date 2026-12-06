import AppLayout from "../../../app/layouts/AppLayout";
import { Badge, Button, Card, DataTable, Icon, PageHeader } from "../../../components";

const REPORTS = [
  { id: "w49", week: "Nov 30 – Dec 6, 2026", posts: 6, impressions: "12,480", topPillar: "Founder Lessons", score: "84 / 100" },
  { id: "w48", week: "Nov 23 – Nov 29, 2026", posts: 5, impressions: "10,120", topPillar: "AI Workflows", score: "81 / 100" },
  { id: "w47", week: "Nov 16 – Nov 22, 2026", posts: 6, impressions: "9,450", topPillar: "Customer Proof", score: "78 / 100" },
];

function ReportsPage() {
  return (
    <AppLayout pageTitle="Weekly Reports">
      <PageHeader
        title="Weekly AI Growth Reports"
        subtitle="Automated weekly executive summaries, topic trends, and next-week content plans."
        actions={
          <Button variant="primary" size="sm">
            <Icon name="sparkles" size={14} /> Generate latest report
          </Button>
        }
      />

      <div className="flex flex-col gap-6">
        <Card
          variant="dark"
          title="Latest Digest • Nov 30 – Dec 6, 2026"
          subtitle="Prepared by AI Growth Advisor"
          actions={<Badge variant="success">Score: 84 / 100</Badge>}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <div className="text-xs text-slate-400">What Worked</div>
              <p className="mt-1 text-sm text-white">
                Metric-first LinkedIn hooks and transparent r/SaaS breakdowns drove +24% reach.
              </p>
            </div>
            <div>
              <div className="text-xs text-slate-400">Needs Improvement</div>
              <p className="mt-1 text-sm text-white">
                Weekend posts saw 40% lower comment depth; focus publishing Tue–Thu.
              </p>
            </div>
            <div>
              <div className="text-xs text-slate-400">Next Week Focus</div>
              <p className="mt-1 text-sm text-white">
                2 Customer Proof case studies + 1 technical architecture thread.
              </p>
            </div>
          </div>
        </Card>

        <Card title="Report Archive">
          <DataTable
            rows={REPORTS}
            columns={[
              { key: "week", header: "Period" },
              { key: "posts", header: "Published" },
              { key: "impressions", header: "Impressions" },
              { key: "topPillar", header: "Top Pillar" },
              {
                key: "score",
                header: "Growth Score",
                render: (row) => <Badge variant="info">{row.score}</Badge>,
              },
              {
                key: "action",
                header: "",
                render: () => (
                  <Button variant="outline" size="sm">
                    View PDF
                  </Button>
                ),
              },
            ]}
          />
        </Card>
      </div>
    </AppLayout>
  );
}

export default ReportsPage;
