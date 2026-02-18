

import { Card } from '@/app/components/ui/card';
import { SeverityBadge } from '@/app/components/SeverityBadge';

interface Event {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  category: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  status: string;
}

interface EventSummaryTableProps {
  onEventClick: (event: Event) => void;
}

export function EventSummaryTable({ onEventClick }: EventSummaryTableProps) {
  const events: Event[] = [
    {
      id: 'EVT-1234',
      timestamp: '2026-02-04 14:32:15',
      user: 'john.smith@company.com',
      action: 'Screenshot blocked',
      category: 'Screen Capture',
      severity: 'HIGH',
      status: 'Blocked'
    },
    {
      id: 'EVT-1235',
      timestamp: '2026-02-04 14:28:43',
      user: 'emma.davis@company.com',
      action: 'Clipboard copy detected',
      category: 'Clipboard',
      severity: 'MEDIUM',
      status: 'Logged'
    },
    {
      id: 'EVT-1236',
      timestamp: '2026-02-04 14:25:10',
      user: 'mike.wilson@company.com',
      action: 'Off-hours access',
      category: 'Access Log',
      severity: 'HIGH',
      status: 'Alert'
    },
    {
      id: 'EVT-1237',
      timestamp: '2026-02-04 14:20:05',
      user: 'sarah.jones@company.com',
      action: 'Policy violation',
      category: 'Compliance',
      severity: 'MEDIUM',
      status: 'Review'
    },
    {
      id: 'EVT-1238',
      timestamp: '2026-02-04 14:15:22',
      user: 'alex.brown@company.com',
      action: 'File download',
      category: 'Data Transfer',
      severity: 'LOW',
      status: 'Logged'
    }
  ];

  return (
    <Card className="p-5 bg-card border border-border shadow-sm rounded-xl flex flex-col" style={{ minHeight: '280px' }}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Recent Security Events</h3>
          <p className="text-xs text-muted-foreground">Click any row for detailed analysis</p>
        </div>
      </div>

      <div className="flex-1 overflow-auto min-h-0">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-card border-b border-border">
            <tr>
              <th className="text-left py-3 px-3 font-semibold text-muted-foreground">Event ID</th>
              <th className="text-left py-3 px-3 font-semibold text-muted-foreground">Timestamp</th>
              <th className="text-left py-3 px-3 font-semibold text-muted-foreground">User</th>
              <th className="text-left py-3 px-3 font-semibold text-muted-foreground">Action</th>
              <th className="text-left py-3 px-3 font-semibold text-muted-foreground">Category</th>
              <th className="text-center py-3 px-3 font-semibold text-muted-foreground">Severity</th>
              <th className="text-center py-3 px-3 font-semibold text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr
                key={event.id}
                onClick={() => onEventClick(event)}
                className="border-b border-border/50 hover:bg-secondary cursor-pointer transition-colors"
              >
                <td className="py-3 px-3 font-mono text-accent font-medium">{event.id}</td>
                <td className="py-3 px-3 font-mono text-foreground">{event.timestamp}</td>
                <td className="py-3 px-3 font-mono text-foreground truncate max-w-[200px]">
                  {event.user}
                </td>
                <td className="py-3 px-3 text-foreground">{event.action}</td>
                <td className="py-3 px-3 text-foreground">
                  <span className="px-2 py-1 bg-muted rounded text-xs">
                    {event.category}
                  </span>
                </td>
                <td className="py-3 px-3 text-center">
                  <div className="flex justify-center">
                    <SeverityBadge severity={event.severity} />
                  </div>
                </td>
                <td className="py-3 px-3 text-center">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      event.status === 'Blocked'
                        ? 'bg-destructive/10 text-destructive'
                        : event.status === 'Alert'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {event.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}