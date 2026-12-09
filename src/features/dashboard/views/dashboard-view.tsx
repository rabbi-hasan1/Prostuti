import { PageHeader } from "@/components/common/page-header";
import DashboardTopContent from "../components/dashboard-top-content";
import LeaderboardCard from "../components/leader-board-card";

import AccuracyCard from "../components/accuracy-card";

import RecentExamCard from "../components/recent-exam-acrd";


function DashboardView() {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-background">
      <PageHeader title="ড্যাশবোর্ড" className="shrink-0" />

      <main className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-3 p-3 lg:grid-cols-12 lg:gap-4 lg:p-4">
          {/* Main column */}
          <section className="flex min-w-0 flex-col gap-3 lg:col-span-8 lg:gap-4">
            <DashboardTopContent />

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:gap-4">
              <RecentExamCard />
              <AccuracyCard />
            </div>
          </section>

          {/* Sidebar */}
          <aside className="flex min-w-0 h-full flex-col gap-3 lg:col-span-4 lg:gap-6">
            <LeaderboardCard />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default DashboardView;
