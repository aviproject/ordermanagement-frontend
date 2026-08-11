import { OrderStatus } from './enums';

export interface AuditEntry {
  status: OrderStatus;
  timestamp: string;
  updatedBy: string;
}

export interface Order {
  id: string;
  title: string;
  description: string;
  status: OrderStatus;
  userId: string;
  version?: number;
  auditLog?: AuditEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderDto {
  title: string;
  description: string;
}

export interface UpdateOrderStatusDto {
  status: OrderStatus;
}

export interface OrdersQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: OrderStatus;
  sortBy?: string;
  sortOrder?: 'asc' | 'DESC';
}

export interface OrderStats {
  total: number;
  pending: number;
  processing: number;
  shipped: number;
  delivered: number;
  cancelled: number;
}
