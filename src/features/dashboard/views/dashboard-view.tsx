import { PageHeader } from '@/components/common/page-header';
import DashboardTopContent from '../components/dashboard-top-content';
import LeaderboardCard from '../components/leader-board-card';

function DashboardView() {
  return (
    <div className='relative'>
      <PageHeader title='Dashboard' className='' />

      <div className='flex flex-col md:flex-row w-full lg:max-w-7xl mx-auto gap-3 p-3'>
        <DashboardTopContent />

        <div className='h-screen w-full overflow-y-auto overflow-x-hidden p-6 no-scrollbar space-y-3'>
          {Array.from({ length: 12 }).map((_, index) => (
            <LeaderboardCard key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default DashboardView;





