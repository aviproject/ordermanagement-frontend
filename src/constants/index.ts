import { OrderStatus } from '@/types/enums';

// ─── Query Keys ──────────────────────────────────────────
export const QUERY_KEYS = {
  orders: ['orders'] as const,
  order: (id: string) => ['orders', id] as const,
  dashboardStats: ['dashboard-stats'] as const,
} as const;

// ─── Route Paths ─────────────────────────────────────────
export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  ORDERS: '/orders',
  ORDER_DETAIL: (id: string) => `/orders/${id}`,
  ORDER_CREATE: '/orders/create',
} as const;

// ─── Status Config ───────────────────────────────────────
export const STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; color: string; bgColor: string; dotColor: string }
> = {
  [OrderStatus.PENDING]: {
    label: 'Pending',
    color: 'text-amber-700 dark:text-amber-400',
    bgColor: 'bg-amber-50 dark:bg-amber-950/50',
    dotColor: 'bg-amber-500',
  },
  [OrderStatus.PROCESSING]: {
    label: 'Processing',
    color: 'text-blue-700 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-950/50',
    dotColor: 'bg-blue-500',
  },
  [OrderStatus.SHIPPED]: {
    label: 'Shipped',
    color: 'text-purple-700 dark:text-purple-400',
    bgColor: 'bg-purple-50 dark:bg-purple-950/50',
    dotColor: 'bg-purple-500',
  },
  [OrderStatus.DELIVERED]: {
    label: 'Delivered',
    color: 'text-emerald-700 dark:text-emerald-400',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/50',
    dotColor: 'bg-emerald-500',
  },
  [OrderStatus.CANCELLED]: {
    label: 'Cancelled',
    color: 'text-red-700 dark:text-red-400',
    bgColor: 'bg-red-50 dark:bg-red-950/50',
    dotColor: 'bg-red-500',
  },
};

// ─── Status Flow (allowed transitions) ──────────────────
export const STATUS_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  [OrderStatus.PENDING]: [OrderStatus.PROCESSING, OrderStatus.CANCELLED],
  [OrderStatus.PROCESSING]: [OrderStatus.SHIPPED, OrderStatus.CANCELLED],
  [OrderStatus.SHIPPED]: [OrderStatus.DELIVERED],
  [OrderStatus.DELIVERED]: [],
  [OrderStatus.CANCELLED]: [],
};

// ─── Pagination ──────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50] as const;

// ─── Socket Events ───────────────────────────────────────
export const SOCKET_EVENTS = {
  ORDER_CREATED: 'order.created',
  ORDER_UPDATED: 'order.updated',
} as const;
