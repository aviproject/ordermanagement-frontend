'use client';

import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { Socket } from 'socket.io-client';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getSocket, connectSocket, disconnectSocket } from '@/lib/socket';
import { useAuthStore } from '@/store/auth-store';
import { SOCKET_EVENTS, QUERY_KEYS } from '@/constants';
import type { Order } from '@/types';

interface SocketContextValue {
  socket: Socket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextValue>({
  socket: null,
  isConnected: false,
});

export function useSocket() {
  return useContext(SocketContext);
}

export function SocketProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  const queryClient = useQueryClient();

  const handleOrderCreated = useCallback(
    (order: Order) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.orders });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboardStats });
      toast.success('New Order Created', {
        description: `Order "${order.title}" has been created.`,
      });
    },
    [queryClient]
  );

  const handleOrderUpdated = useCallback(
    (order: Order) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.orders });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.order(order.id),
      });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboardStats });
      toast.info('Order Updated', {
        description: `Order "${order.title}" status changed to ${order.status}.`,
      });
    },
    [queryClient]
  );

  useEffect(() => {
    if (!isAuthenticated) {
      disconnectSocket();
      return;
    }

    connectSocket();
    const socket = getSocket();

    socket.on(SOCKET_EVENTS.ORDER_CREATED, handleOrderCreated);
    socket.on(SOCKET_EVENTS.ORDER_UPDATED, handleOrderUpdated);

    return () => {
      socket.off(SOCKET_EVENTS.ORDER_CREATED, handleOrderCreated);
      socket.off(SOCKET_EVENTS.ORDER_UPDATED, handleOrderUpdated);
      disconnectSocket();
    };
  }, [isAuthenticated, handleOrderCreated, handleOrderUpdated]);

  const socket = isAuthenticated ? getSocket() : null;

  return (
    <SocketContext.Provider
      value={{ socket, isConnected: socket?.connected ?? false }}
    >
      {children}
    </SocketContext.Provider>
  );
}
