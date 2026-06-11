'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ordersService } from '@/features/orders/services/orders.service';
import { QUERY_KEYS, ROUTES } from '@/constants';
import type { CreateOrderDto, Order, OrderStatus } from '@/types';

export function useCreateOrder() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (dto: CreateOrderDto) => ordersService.create(dto),
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.orders });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboardStats });
      toast.success('Order Created', {
        description: `Order "${order.title}" has been created successfully.`,
      });
      router.push(ROUTES.ORDERS);
    },
    onError: (error: Error & { response?: { data?: { message?: string } } }) => {
      toast.error('Failed to create order', {
        description: error.response?.data?.message ?? 'Please try again.',
      });
    },
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      ordersService.updateStatus(id, status),

    // ─── Optimistic Update ─────────────────────────────
    onMutate: async ({ id, status }) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.order(id) });
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.orders });

      // Snapshot previous value
      const previousOrder = queryClient.getQueryData<Order>(
        QUERY_KEYS.order(id)
      );

      // Optimistically update the detail cache
      if (previousOrder) {
        queryClient.setQueryData<Order>(QUERY_KEYS.order(id), {
          ...previousOrder,
          status,
          updatedAt: new Date().toISOString(),
        });
      }

      return { previousOrder };
    },

    onError: (error, { id }, context) => {
      // Rollback on failure
      if (context?.previousOrder) {
        queryClient.setQueryData(
          QUERY_KEYS.order(id),
          context.previousOrder
        );
      }
      toast.error('Failed to update status', {
        description:
          (error as Error & { response?: { data?: { message?: string } } })
            .response?.data?.message ?? 'Please try again.',
      });
    },

    onSuccess: (order) => {
      toast.success('Status Updated', {
        description: `Order status changed to ${order.status}.`,
      });
    },

    onSettled: (_data, _error, { id }) => {
      // Always refetch to ensure consistency
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.order(id) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.orders });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboardStats });
    },
  });
}
