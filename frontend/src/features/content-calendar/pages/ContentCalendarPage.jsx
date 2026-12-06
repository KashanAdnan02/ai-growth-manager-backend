import { useState } from "react";
import AppLayout from "../../../app/layouts/AppLayout";
import { useRouter } from "../../../app/router/routerContext";
import { ROUTES } from "../../../app/config/routes";
import { Badge, Button, Card, Icon, PageHeader, Tabs } from "../../../components";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const CALENDAR_SLOTS = [
  { day: 1, events: [{ title: "LinkedIn: Founder distribution", status: "Published" }] },
  { day: 2, events: [] },
  { day: 3, events: [{ title: "Reddit: r/SaaS onboarding AMA", status: "Scheduled" }] },
  { day: 4, events: [] },
  { day: 5, events: [{ title: "LinkedIn: 3 discovery lessons", status: "Scheduled" }] },
  { day: 6, events: [] },
  { day: 7, events: [{ title: "Weekly AI Growth Report", status: "Info" }] },
];

function ContentCalendarPage() {
  const { navigate } = useRouter();
  const [view, setView] = useState("week");

  return (
    <AppLayout pageTitle="Calendar">
      <PageHeader
        title="Content Calendar"
        subtitle="Schedule, approve, and manage upcoming posts across your connected platforms."
        actions={
          <>
            <Tabs
              activeKey={view}
              onChange={setView}
              items={[
                { key: "month", label: "Month" },
                { key: "week", label: "Week" },
                { key: "day", label: "Day" },
              ]}
            />
            <Button variant="primary" size="sm" onClick={() => navigate(ROUTES.CONTENT_STUDIO)}>
              <Icon name="plus" size={14} /> Schedule post
            </Button>
          </>
        }
      />

      <Card title="December 2026 • Publishing Schedule" subtitle="Timezone: Asia/Karachi (PKT)">
        <div className="grid grid-cols-7 border-t border-l border-border">
          {DAYS.map((d) => (
            <div key={d} className="border-r border-b border-border bg-surface px-3 py-2 text-xs font-semibold text-muted">
              {d}
            </div>
          ))}
          {CALENDAR_SLOTS.map((slot) => (
            <div key={slot.day} className="min-h-32 border-r border-b border-border p-2.5">
              <div className="mb-2 text-xs font-semibold text-muted">Dec {slot.day}</div>
              <div className="flex flex-col gap-1.5">
                {slot.events.map((ev) => (
                  <div
                    key={ev.title}
                    className="rounded-md border-l-3 border-primary bg-indigo-50 px-2 py-1.5 text-[11px] font-medium text-text"
                  >
                    <div>{ev.title}</div>
                    <Badge variant={ev.status === "Published" ? "success" : "info"} className="mt-1">
                      {ev.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </AppLayout>
  );
}

export default ContentCalendarPage;
