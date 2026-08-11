import apiClient from '@/lib/api-client';
import type {
  ApiResponse,
  PaginatedResponse,
  Order,
  CreateOrderDto,
  OrdersQueryParams,
  OrderStatus,
} from '@/types';

export const ordersService = {
  getAll: async (
    params: OrdersQueryParams
  ): Promise<PaginatedResponse<Order>> => {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<Order>>>(
      '/orders',
      { params }
    );
    return data.data;
  },

  getById: async (id: string): Promise<Order> => {
    const { data } = await apiClient.get<ApiResponse<Order>>(`/orders/${id}`);
    return data.data;
  },

  create: async (dto: CreateOrderDto): Promise<Order> => {
    const { data } = await apiClient.post<ApiResponse<Order>>('/orders', dto);
    return data.data;
  },

  updateStatus: async (id: string, status: OrderStatus): Promise<Order> => {
    const { data } = await apiClient.patch<ApiResponse<Order>>(
      `/orders/${id}/status`,
      { status }
    );
    return data.data;
  },
};
