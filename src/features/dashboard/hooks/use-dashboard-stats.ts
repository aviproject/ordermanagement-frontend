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
      const orders = response.items;

      return {
        total: response.total,
        pending: orders.filter((o) => o.status === OrderStatus.PENDING).length,
        processing: orders.filter((o) => o.status === OrderStatus.PROCESSING).length,
        shipped: orders.filter((o) => o.status === OrderStatus.SHIPPED).length,
        delivered: orders.filter((o) => o.status === OrderStatus.DELIVERED).length,
        cancelled: orders.filter((o) => o.status === OrderStatus.CANCELLED).length,
      };
    },
    staleTime: 60 * 1000, // 1 minute
  });
}
