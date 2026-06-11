'use client';

import { useQuery } from '@tanstack/react-query';
import { ordersService } from '@/features/orders/services/orders.service';
import { QUERY_KEYS } from '@/constants';
import { OrderStatus } from '@/types/enums';
import type { OrderStats } from '@/types';

export function useDashboardStats() {
  return useQuery({
    queryKey: QUERY_KEYS.dashboardStats,
    queryFn: async (): Promise<OrderStats> => {
      // Fetch all orders to derive stats client-side
      // (no dedicated stats endpoint per requirements)
      const response = await ordersService.getAll({ limit: 100 });
      const responseData = response.data as any;
      const orders = responseData?.items || responseData;

      return {
        total: orders.length,
        pending: orders.filter((o: any) => o.status === OrderStatus.PENDING).length,
        processing: orders.filter((o: any) => o.status === OrderStatus.PROCESSING).length,
        shipped: orders.filter((o: any) => o.status === OrderStatus.SHIPPED).length,
        delivered: orders.filter((o: any) => o.status === OrderStatus.DELIVERED).length,
        cancelled: orders.filter((o: any) => o.status === OrderStatus.CANCELLED).length,
      };
    },
    staleTime: 60 * 1000, // 1 minute
  });
}
