import { useState } from "react";
import AppLayout from "../../../app/layouts/AppLayout";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Badge, Button, Card, Icon, Input, PageHeader } from "../../../components";

const IDEAS = [
  {
    id: "1",
    topic: "Why B2B founders are shifting from cold outbound to founder-led LinkedIn",
    source: "r/SaaS & LinkedIn industry threads",
    pillar: "Founder Lessons",
    priority: "High",
    angle: "Share your 30-day inbound vs outbound conversion comparison.",
  },
  {
    id: "2",
    topic: "How to structure customer discovery notes for AI content pipelines",
    source: "Product Hunt & founder discussions",
    pillar: "AI Workflows",
    priority: "High",
    angle: "Walk through a 3-step template founders can copy immediately.",
  },
  {
    id: "3",
    topic: "Common mistakes when cross-posting LinkedIn threads to Reddit",
    source: "r/Entrepreneurship",
    pillar: "Customer Proof",
    priority: "Medium",
    angle: "Explain why Reddit rewards vulnerability and dislikes promotional CTAs.",
  },
];

function ContentResearchPage() {
  const { navigate } = useRouter();
  const [query, setQuery] = useState("");

  const filtered = IDEAS.filter(
    (item) =>
      item.topic.toLowerCase().includes(query.toLowerCase()) ||
      item.pillar.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AppLayout pageTitle="Idea Discovery">
      <PageHeader
        title="AI Idea Discovery"
        subtitle="Prioritized content topics surfaced from public discussions, industry trends, and your brand pillars."
        actions={
          <Button variant="primary" size="sm">
            <Icon name="refresh" size={14} /> Refresh topics
          </Button>
        }
      />

      <div className="mb-5 max-w-md">
        <Input
          id="research-filter"
          leftIcon="search"
          placeholder="Filter ideas by topic or pillar..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {filtered.map((idea) => (
          <Card
            key={idea.id}
            title={idea.pillar}
            actions={<Badge variant={idea.priority === "High" ? "success" : "warning"}>{idea.priority} priority</Badge>}
            footer={
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                onClick={() => navigate(ROUTES.CONTENT_STUDIO)}
              >
                <Icon name="sparkles" size={14} /> Draft in Studio
              </Button>
            }
          >
            <h4 className="text-sm font-semibold text-text">{idea.topic}</h4>
            <p className="mt-2 text-xs leading-relaxed text-muted">{idea.angle}</p>
            <p className="mt-3 text-[11px] text-muted">Source: {idea.source}</p>
          </Card>
        ))}
      </div>
    </AppLayout>
  );
}

export default ContentResearchPage;
