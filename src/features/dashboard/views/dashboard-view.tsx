import { PageHeader } from "@/components/common/page-header";
import DashboardTopContent from "../components/dashboard-top-content";
import LeaderboardCard from "../components/leader-board-card";
import { Card } from "@/components/ui/card";

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <Card className="h-full rounded-lg  bg-card shadow-sm [--card-spacing:--spacing(5)]">
      <div className="flex flex-col items-center justify-center gap-1">
        <h2 className="text-sm font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="mt-4 flex min-h-32 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
        {children ?? "Nothing to show yet"}
      </div>
    </Card>
  );
}

function DashboardView() {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-background">
      <PageHeader title="Dashboard" className="shrink-0" />

      <main className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 p-3 lg:grid-cols-12 lg:gap-6 lg:p-6">
          {/* Main column */}
          <section className="flex min-w-0 flex-col gap-4 lg:col-span-8 lg:gap-6">
            <DashboardTopContent />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
              <SectionCard
                title="Personalized report"
                description="Insights based on your recent progress"
              />
              <SectionCard
                title="Recent activity"
                description="Your latest sessions and achievements"
              />
            </div>
          </section>

          {/* Sidebar */}
          <aside className="flex min-w-0 h-full flex-col gap-4 lg:col-span-4 lg:gap-6">
            <LeaderboardCard />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default DashboardView;
