'use client';

import { useOrderDetail } from '@/features/orders/hooks/use-orders';
import { OrderDetailsCard } from './order-details-card';
import { OrderTimeline } from './order-timeline';
import { OrderStatusUpdater } from './order-status-updater';
import { ErrorState } from '@/components/shared/error-state';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useAuthStore } from '@/store/auth-store';
import { UserRole } from '@/types/enums';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/constants';

function OrderDetailSkeleton() {
  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-24" />
          </div>
          <Skeleton className="h-7 w-24 rounded-full" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <div className="grid gap-4 sm:grid-cols-2 pt-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </CardContent>
      </Card>
      <Card className="border-border/50">
        <CardHeader>
          <Skeleton className="h-5 w-32" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              <Skeleton className="h-6 w-6 rounded-full" />
              <div className="space-y-1 flex-1">
                <Skeleton className="h-5 w-28 rounded-full" />
                <Skeleton className="h-3 w-40" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

interface OrderDetailViewProps {
  orderId: string;
}

export function OrderDetailView({ orderId }: OrderDetailViewProps) {
  const { data: order, isLoading, isError, refetch } = useOrderDetail(orderId);
  const user = useAuthStore((s) => s.user);

  const isAdmin = user?.role === UserRole.ADMIN;

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link href={ROUTES.ORDERS}>
        <Button variant="ghost" size="sm" className="gap-2 cursor-pointer -ml-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Orders
        </Button>
      </Link>

      {isLoading ? (
        <OrderDetailSkeleton />
      ) : isError || !order ? (
        <ErrorState
          title="Order not found"
          message="The order you're looking for doesn't exist or you don't have access."
          onRetry={() => refetch()}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <OrderDetailsCard order={order} />
            <OrderTimeline auditLog={order.auditLog ?? []} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {isAdmin && (
              <OrderStatusUpdater
                orderId={order.id}
                currentStatus={order.status}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
