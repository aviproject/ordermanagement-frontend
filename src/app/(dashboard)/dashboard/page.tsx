import { PageHeader } from '@/components/shared/page-header';
import { SummaryCards } from '@/features/dashboard/components/summary-cards';

export const metadata = {
  title: 'Dashboard',
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Overview of your order management system"
      />
      <SummaryCards />
    </div>
  );
}
