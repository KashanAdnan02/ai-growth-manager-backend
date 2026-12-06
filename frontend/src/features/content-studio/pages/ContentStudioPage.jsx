import { useState } from "react";
import AppLayout from "../../../app/layouts/AppLayout";
import { Badge, Button, Card, Icon, Input, PageHeader, Select, Tabs, Textarea } from "../../../components";

const DEFAULT_DRAFT = `Most B2B teams don't have a content volume problem — they have an evidence problem.

After auditing 40+ founder LinkedIn accounts, 3 patterns stood out:
1. Specific metrics beat generic frameworks 2.3x.
2. Customer objections make stronger hooks than product announcements.
3. Consistency on 2 pillars beats random posting across 6.

Which pillar is driving your best inbound right now?`;

function ContentStudioPage() {
  const [platform, setPlatform] = useState("linkedin");
  const [pillar, setPillar] = useState("Founder Lessons");
  const [topic, setTopic] = useState("Why evidence-led distribution outperforms guesswork");
  const [draft, setDraft] = useState(DEFAULT_DRAFT);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setDraft(
        `[${platform.toUpperCase()} • ${pillar}]\n\n${topic}:\n\nWe stopped writing abstract thought-leadership and started turning weekly customer calls into 3-minute breakdowns. Engagement rose 41% in 30 days.\n\nKey takeaway: lead with the real friction your buyer felt yesterday.`
      );
      setIsGenerating(false);
    }, 350);
  };

  return (
    <AppLayout pageTitle="Content Studio">
      <PageHeader
        title="AI Content Studio"
        subtitle="Generate platform-native posts adapted to your brand voice and content pillars."
        actions={
          <Tabs
            activeKey={platform}
            onChange={setPlatform}
            items={[
              { key: "linkedin", label: "LinkedIn" },
              { key: "reddit", label: "Reddit" },
              { key: "x", label: "X (Soon)" },
            ]}
          />
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[360px_1fr]">
        <Card title="Generation Brief" subtitle="Configure topic, pillar, and format.">
          <div className="flex flex-col gap-4">
            <Select
              id="studio-pillar"
              label="Content pillar"
              value={pillar}
              onChange={(e) => setPillar(e.target.value)}
              options={[
                { label: "Founder Lessons", value: "Founder Lessons" },
                { label: "Product Engineering", value: "Product Engineering" },
                { label: "Customer Proof", value: "Customer Proof" },
                { label: "AI Workflows", value: "AI Workflows" },
              ]}
            />
            <Input
              id="studio-topic"
              label="Topic or angle"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
            <Select
              id="studio-format"
              label="Post format"
              defaultValue="insight"
              options={[
                { label: "Insight / Case Study", value: "insight" },
                { label: "Founder Story", value: "story" },
                { label: "Product Update", value: "update" },
                { label: "Community Question / AMA", value: "ama" },
              ]}
            />
            <Button variant="primary" size="md" isLoading={isGenerating} onClick={handleGenerate}>
              <Icon name="sparkles" size={15} /> Generate draft
            </Button>
          </div>
        </Card>

        <Card
          title="Draft Editor"
          subtitle={`Tailored for ${platform === "linkedin" ? "LinkedIn feed" : "Reddit discussion"}`}
          actions={<Badge variant="info">Brand voice: 92% match</Badge>}
          footer={
            <>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleGenerate}>
                  <Icon name="refresh" size={14} /> Rewrite hook
                </Button>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Save draft</Button>
                <Button variant="primary" size="sm">Approve &amp; Schedule</Button>
              </div>
            </>
          }
        >
          <Textarea
            id="studio-draft"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="min-h-64 font-normal"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="neutral">#B2BSaaS</Badge>
            <Badge variant="neutral">#FounderLedGrowth</Badge>
            <Badge variant="neutral">#Distribution</Badge>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}

export default ContentStudioPage;
