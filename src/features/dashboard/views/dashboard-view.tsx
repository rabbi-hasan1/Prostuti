import { PageHeader } from '@/components/common/page-header';
import DashboardTopContent from '../components/dashboard-top-content';
import LeaderboardCard from '../components/leader-board-card';
import { DailyStreakCard } from '../components/streak-card';

function DashboardView() {
  return (
    <div className='relative'>
      <PageHeader title='Dashboard' className='' />

      <div className='flex flex-col md:flex-row w-full lg:max-w-7xl mx-auto gap-3 p-3'>
        <DashboardTopContent />
        <DailyStreakCard />

        {/* <LeaderboardCard /> */}
      </div>
    </div>
  );
}

export default DashboardView;





