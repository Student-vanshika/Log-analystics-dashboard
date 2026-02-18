import { Card } from '@/app/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { SeverityBadge } from '@/app/components/SeverityBadge';

interface Anomaly {
  id: number;
  type: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  user: string;
  timestamp: string;
}

interface AnomalyDetectionPanelProps {
  onAnomalyClick: (anomaly: Anomaly) => void;
  focusRef?: React.RefObject<HTMLDivElement>;
}

export function AnomalyDetectionPanel({ onAnomalyClick, focusRef }: AnomalyDetectionPanelProps) {
  const anomalies: Anomaly[] = [
    {
      id: 1,
      type: 'Off-hours access',
      severity: 'HIGH',
      user: 'john.smith@company.com',
      timestamp: '2 min ago'
    },
    {
      id: 2,
      type: 'Unusual volume',
      severity: 'HIGH',
      user: 'emma.davis@company.com',
      timestamp: '8 min ago'
    },
    {
      id: 3,
      type: 'Repeated blocks',
      severity: 'MEDIUM',
      user: 'mike.wilson@company.com',
      timestamp: '12 min ago'
    },
    {
      id: 4,
      // type: 'Policy violation',
      severity: 'MEDIUM',
      user: 'sarah.jones@company.com',
      timestamp: '18 min ago'
    },
    {
      id: 5,
      type: 'Abnormal pattern',
      severity: 'LOW',
      user: 'alex.brown@company.com',
      timestamp: '25 min ago'
    }
  ];

  return (
    <Card ref={focusRef} className="p-3 h-full flex flex-col bg-card border border-border shadow-md rounded-xl">
      <div className="flex items-center gap-2 mb-2 shrink-0">
        <AlertTriangle className="w-4 h-4 text-warning" />
        <h3 className="text-sm font-semibold text-foreground">Anomaly Detection</h3>
      </div>

      <div className="flex-1 space-y-1.5 overflow-y-auto min-h-0">
        {anomalies.map((anomaly) => (
          <div
            key={anomaly.id}
            onClick={() => onAnomalyClick(anomaly)}
            className="p-2 bg-secondary/40 rounded-lg cursor-pointer transition-all hover:bg-secondary hover:border-accent/50 border border-transparent"
          >
            <div className="flex items-start justify-between gap-2 mb-0.5">
              <span className="text-xs font-medium text-foreground">{anomaly.type}</span>
              <SeverityBadge severity={anomaly.severity} />
            </div>
            <div className="text-[10px] text-muted-foreground mb-0.5 font-mono truncate">
              {anomaly.user}
            </div>
            <div className="text-[10px] text-muted-foreground">{anomaly.timestamp}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}