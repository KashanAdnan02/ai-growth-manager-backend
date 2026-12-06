import { useState } from "react";
import AppLayout from "../../../app/layouts/AppLayout";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Badge, Button, Card, Icon, PageHeader } from "../../../components";

const SUGGESTIONS = [
  {
    id: "headline",
    section: "LinkedIn Headline",
    current: "Founder & CEO at Meridian Labs",
    suggested: "Founder at Meridian Labs | Helping B2B SaaS teams turn customer evidence into pipeline",
    impact: "High impact",
  },
  {
    id: "about",
    section: "LinkedIn About Section",
    current: "We build AI marketing tools for startups.",
    suggested:
      "Most founders guess what to post. At Meridian Labs, we analyze your real customer conversations and past post performance to craft LinkedIn & Reddit content that compounds.",
    impact: "High impact",
  },
  {
    id: "keywords",
    section: "Positioning Keywords",
    current: "AI, Marketing, SaaS",
    suggested: "B2B Distribution, Founder-Led Growth, Product Positioning, AI Content Strategy",
    impact: "Medium impact",
  },
];

function ProfileOptimizationPage() {
  const { navigate } = useRouter();
  const [approved, setApproved] = useState({});

  const toggleApprove = (id) => {
    setApproved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <AppLayout pageTitle="Profile Optimization">
      <PageHeader
        title="AI Profile Optimization"
        subtitle="Review suggested LinkedIn bio, headline, and keyword improvements before applying them."
        actions={
          <Button variant="outline" size="sm" onClick={() => navigate(ROUTES.BRAND_PROFILE)}>
            <Icon name="arrowLeft" size={14} /> Back to Brand Profile
          </Button>
        }
      />

      <div className="flex flex-col gap-4">
        {SUGGESTIONS.map((item) => {
          const isApproved = Boolean(approved[item.id]);
          return (
            <Card
              key={item.id}
              title={item.section}
              actions={<Badge variant={isApproved ? "success" : "info"}>{isApproved ? "Approved" : item.impact}</Badge>}
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-border bg-surface p-3.5">
                  <div className="mb-1 text-[11px] font-semibold text-muted uppercase">Current</div>
                  <p className="text-xs leading-relaxed text-muted">{item.current}</p>
                </div>
                <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-3.5">
                  <div className="mb-1 text-[11px] font-semibold text-primary uppercase">AI Suggestion</div>
                  <p className="text-xs leading-relaxed text-text">{item.suggested}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <Button variant={isApproved ? "outline" : "primary"} size="sm" onClick={() => toggleApprove(item.id)}>
                  <Icon name="check" size={14} /> {isApproved ? "Approved for copy" : "Approve suggestion"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </AppLayout>
  );
}

export default ProfileOptimizationPage;
