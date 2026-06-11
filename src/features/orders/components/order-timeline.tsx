'use client';

import { StatusBadge } from '@/components/shared/status-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate, formatRelativeDate } from '@/utils/format-date';
import type { AuditEntry } from '@/types';
import { History } from 'lucide-react';

interface OrderTimelineProps {
  auditLog: AuditEntry[];
}

export function OrderTimeline({ auditLog }: OrderTimelineProps) {
  if (!auditLog?.length) {
    return null;
  }

  // Show newest first
  const sortedLog = [...auditLog].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <History className="h-5 w-5 text-muted-foreground" />
          Audit Timeline
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="relative space-y-0">
          {/* Vertical line */}
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />

          {sortedLog.map((entry, index) => (
            <div key={index} className="relative flex gap-4 pb-6 last:pb-0">
              {/* Dot */}
              <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center">
                <div
                  className={`h-2.5 w-2.5 rounded-full ring-4 ring-background ${
                    index === 0 ? 'bg-primary' : 'bg-muted-foreground/30'
                  }`}
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 -mt-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={entry.status} />
                  <span className="text-xs text-muted-foreground">
                    {formatRelativeDate(entry.timestamp)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatDate(entry.timestamp)}
                  {entry.updatedBy && ` · by ${entry.updatedBy}`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
