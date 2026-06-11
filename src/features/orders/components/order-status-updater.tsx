'use client';

import { useUpdateOrderStatus } from '@/features/orders/hooks/use-order-mutations';
import { STATUS_TRANSITIONS, STATUS_CONFIG } from '@/constants';
import { OrderStatus } from '@/types/enums';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Loader2, Settings2 } from 'lucide-react';

interface OrderStatusUpdaterProps {
  orderId: string;
  currentStatus: OrderStatus;
}

export function OrderStatusUpdater({
  orderId,
  currentStatus,
}: OrderStatusUpdaterProps) {
  const { mutate: updateStatus, isPending } = useUpdateOrderStatus();

  const allowedTransitions = STATUS_TRANSITIONS[currentStatus];

  if (!allowedTransitions?.length) {
    return (
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Settings2 className="h-5 w-5 text-muted-foreground" />
            Update Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            This order has reached its final status and cannot be updated.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Settings2 className="h-5 w-5 text-muted-foreground" />
          Update Status
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Move this order to the next stage:
          </p>

          <div className="flex flex-wrap gap-2">
            {allowedTransitions.map((status) => {
              const config = STATUS_CONFIG[status];
              return (
                <Button
                  key={status}
                  variant="outline"
                  size="sm"
                  disabled={isPending}
                  onClick={() => updateStatus({ id: orderId, status })}
                  className="cursor-pointer gap-2"
                >
                  {isPending ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5" />
                  )}
                  {config.label}
                </Button>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
