import { useState } from "react";
import AppLayout from "../../../app/layouts/AppLayout";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Badge, Button, Card, Icon, PageHeader } from "../../../components";

const INITIAL_RECS = [
  {
    id: "rec-1",
    category: "Hook Strategy",
    title: "Lead LinkedIn posts with a quantified outcome in the first 12 words",
    rationale: "Your last 5 metric-led posts averaged 6.1% engagement vs 2.7% for narrative openings.",
    impact: "High impact",
    applied: false,
  },
  {
    id: "rec-2",
    category: "Cadence",
    title: "Shift Reddit technical breakdowns to Tuesday & Thursday mornings",
    rationale: "r/SaaS comment velocity peaks between 9:00 AM and 11:30 AM EST.",
    impact: "Medium impact",
    applied: false,
  },
  {
    id: "rec-3",
    category: "Pillar Mix",
    title: "Increase Customer Proof posts from 15% to 30% of weekly mix",
    rationale: "Case-study posts drove 2.4x more profile visits than general product announcements.",
    impact: "High impact",
    applied: true,
  },
];

function RecommendationsPage() {
  const { navigate } = useRouter();
  const [recs, setRecs] = useState(INITIAL_RECS);

  const toggleApply = (id) => {
    setRecs((prev) => prev.map((r) => (r.id === id ? { ...r, applied: !r.applied } : r)));
  };

  return (
    <AppLayout pageTitle="Recommendations">
      <PageHeader
        title="AI Growth Recommendations"
        subtitle="Evidence-based strategy experiments derived from your historical post performance."
      />

      <div className="flex flex-col gap-4">
        {recs.map((rec) => (
          <Card
            key={rec.id}
            title={rec.title}
            subtitle={rec.category}
            actions={<Badge variant={rec.applied ? "success" : "info"}>{rec.applied ? "Applied" : rec.impact}</Badge>}
            footer={
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.CONTENT_STUDIO)}>
                  Draft experiment in Studio
                </Button>
                <Button variant={rec.applied ? "outline" : "primary"} size="sm" onClick={() => toggleApply(rec.id)}>
                  <Icon name="check" size={14} /> {rec.applied ? "Applied to strategy" : "Apply recommendation"}
                </Button>
              </>
            }
          >
            <p className="text-sm text-muted">{rec.rationale}</p>
          </Card>
        ))}
      </div>
    </AppLayout>
  );
}

export default RecommendationsPage;
