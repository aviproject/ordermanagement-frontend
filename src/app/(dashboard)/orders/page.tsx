import Link from 'next/link';
import { PageHeader } from '@/components/shared/page-header';
import { OrdersTable } from '@/features/orders/components/orders-table';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { ROUTES } from '@/constants';

export const metadata = {
  title: 'Orders',
};

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Orders"
        description="Manage and track all your orders"
      >
        <Link href={ROUTES.ORDER_CREATE}>
          <Button className="gap-2 cursor-pointer">
            <PlusCircle className="h-4 w-4" />
            New Order
          </Button>
        </Link>
      </PageHeader>

      <OrdersTable />
    </div>
  );
}
