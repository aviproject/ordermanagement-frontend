'use client';

import { useQuery } from '@tanstack/react-query';
import { ordersService } from '@/features/orders/services/orders.service';
import { QUERY_KEYS } from '@/constants';
import type { OrdersQueryParams } from '@/types';

export function useOrders(params: OrdersQueryParams) {
  return useQuery({
    queryKey: [...QUERY_KEYS.orders, params],
    queryFn: () => ordersService.getAll(params),
    placeholderData: (previousData) => previousData,
  });
}

export function useOrderDetail(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.order(id),
    queryFn: () => ordersService.getById(id),
    enabled: !!id,
  });
}
