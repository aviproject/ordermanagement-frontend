'use client';

import { StatusBadge } from '@/components/shared/status-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Calendar, Clock, FileText, Hash } from 'lucide-react';
import { formatDate } from '@/utils/format-date';
import type { Order } from '@/types';

interface OrderDetailsCardProps {
  order: Order;
}

export function OrderDetailsCard({ order }: OrderDetailsCardProps) {
  return (
    <Card className="border-border/50">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1.5">
          <CardTitle className="text-xl">{order.title}</CardTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Hash className="h-3.5 w-3.5" />
            <span className="font-mono">{order.id.slice(-8).toUpperCase()}</span>
          </div>
        </div>
        <StatusBadge status={order.status} />
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Description */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <FileText className="h-4 w-4" />
            Description
          </div>
          <p className="text-sm leading-relaxed">{order.description}</p>
        </div>

        <Separator className="opacity-50" />

        {/* Timestamps */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Created
            </div>
            <p className="text-sm">{formatDate(order.createdAt)}</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Clock className="h-4 w-4" />
              Last Updated
            </div>
            <p className="text-sm">{formatDate(order.updatedAt)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
