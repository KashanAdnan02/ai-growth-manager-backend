import { useState } from "react";
import AppLayout from "../../../app/layouts/AppLayout";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Badge, Button, Card, Icon, Input, PageHeader, Select, Textarea } from "../../../components";

const INITIAL_PILLARS = ["Founder Lessons", "Product Engineering", "Customer Proof", "AI Workflows"];

function BrandProfilePage() {
  const { navigate } = useRouter();
  const [company, setCompany] = useState("Meridian Labs");
  const [role, setRole] = useState("Founder & CEO");
  const [audience, setAudience] = useState("B2B SaaS founders, product leaders, and indie builders");
  const [tone, setTone] = useState("direct");
  const [bio, setBio] = useState(
    "Building Meridian Labs to help B2B teams turn customer evidence into high-converting distribution."
  );
  const [pillars, setPillars] = useState(INITIAL_PILLARS);
  const [newPillar, setNewPillar] = useState("");
  const [saved, setSaved] = useState(false);

  const addPillar = () => {
    if (!newPillar.trim()) return;
    setPillars((prev) => [...prev, newPillar.trim()]);
    setNewPillar("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppLayout pageTitle="Brand Profile">
      <PageHeader
        title="Brand Profile & Voice"
        subtitle="Define your positioning, target audience, and content pillars so AI writes like you."
        actions={
          <Button variant="outline" size="sm" onClick={() => navigate(ROUTES.PROFILE_OPTIMIZATION)}>
            <Icon name="sparkles" size={14} /> Profile Optimization
          </Button>
        }
      />

      <form onSubmit={handleSave} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card
            title="Core Brand Identity"
            subtitle="Used across Content Studio, Idea Discovery, and Profile Optimization."
            footer={
              <>
                <span className="text-xs text-muted">{saved ? "Changes saved to workspace." : "Last updated 2 hours ago"}</span>
                <Button type="submit" size="sm">Save brand profile</Button>
              </>
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input id="bp-company" label="Company / Brand name" value={company} onChange={(e) => setCompany(e.target.value)} />
              <Input id="bp-role" label="Your role / title" value={role} onChange={(e) => setRole(e.target.value)} />
              <div className="sm:col-span-2">
                <Input id="bp-audience" label="Target audience" value={audience} onChange={(e) => setAudience(e.target.value)} />
              </div>
              <Select
                id="bp-tone"
                label="Brand voice & tone"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                options={[
                  { label: "Direct, analytical & evidence-led", value: "direct" },
                  { label: "Conversational & founder-story", value: "story" },
                  { label: "Technical & builder-focused", value: "technical" },
                ]}
              />
              <Select
                id="bp-goal"
                label="Primary growth goal"
                defaultValue="pipeline"
                options={[
                  { label: "Inbound demos & pipeline", value: "pipeline" },
                  { label: "Audience & authority building", value: "authority" },
                  { label: "Community engagement", value: "community" },
                ]}
              />
              <div className="sm:col-span-2">
                <Textarea id="bp-bio" label="Brand positioning summary" value={bio} onChange={(e) => setBio(e.target.value)} />
              </div>
            </div>
          </Card>
        </div>

        <Card title="Content Pillars" subtitle="Core themes your brand owns.">
          <div className="flex flex-wrap gap-2">
            {pillars.map((pillar) => (
              <Badge key={pillar} variant="info">
                {pillar}
              </Badge>
            ))}
          </div>

          <div className="mt-4 flex gap-2">
            <div className="flex-1">
              <Input
                id="new-pillar"
                placeholder="Add content pillar..."
                value={newPillar}
                onChange={(e) => setNewPillar(e.target.value)}
              />
            </div>
            <Button variant="outline" size="sm" onClick={addPillar}>
              Add
            </Button>
          </div>
        </Card>
      </form>
    </AppLayout>
  );
}

export default BrandProfilePage;
