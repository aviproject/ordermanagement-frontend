import { PageHeader } from '@/components/shared/page-header';
import { CreateOrderForm } from '@/features/orders/components/create-order-form';

export const metadata = {
  title: 'Create Order',
};

export default function CreateOrderPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Order"
        description="Submit a new order to the system"
      />
      <CreateOrderForm />
    </div>
  );
}
