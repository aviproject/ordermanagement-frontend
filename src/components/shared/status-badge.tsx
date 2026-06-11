'use client';

import { cn } from '@/lib/utils';
import { STATUS_CONFIG } from '@/constants';
import { OrderStatus } from '@/types/enums';

interface StatusBadgeProps {
  status: OrderStatus;
  className?: string;
  showDot?: boolean;
}

export function StatusBadge({ status, className, showDot = true }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
        config.bgColor,
        config.color,
        className
      )}
    >
      {showDot && (
        <span
          className={cn('h-1.5 w-1.5 rounded-full', config.dotColor)}
          aria-hidden="true"
        />
      )}
      {config.label}
    </span>
  );
}
