import { Card } from '@/app/components/ui/card';
import { AlertTriangle, Clock } from 'lucide-react';

export function AnomalySection() {
  const anomalies = [
    {
      id: 1,
      user: 'john.smith@company.com',
      description: 'Unusual off-hours access pattern detected',
      severity: 'high' as const,
      timestamp: '2 min ago',
      details: '15 login attempts from unknown location'
    },
    {
      id: 2,
      user: 'emma.davis@company.com',
      description: 'Multiple clipboard copy operations',
      severity: 'high' as const,
      timestamp: '8 min ago',
      details: '47 clipboard events in 5 minutes'
    },
    {
      id: 3,
      user: 'mike.wilson@company.com',
      description: 'Screenshot attempt blocked',
      severity: 'medium' as const,
      timestamp: '12 min ago',
      details: '3 consecutive attempts'
    },
    {
      id: 4,
      user: 'sarah.jones@company.com',
      description: 'Abnormal file transfer volume',
      severity: 'medium' as const,
      timestamp: '18 min ago',
      details: '2.3 GB transferred to external device'
    },
    {
      id: 5,
      user: 'alex.brown@company.com',
      // description: 'Policy violation detected',
      severity: 'low' as const,
      timestamp: '25 min ago',
      details: 'Attempted print to unauthorized printer'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-warning/20 text-warning border-warning/30';
      case 'medium':
        return 'bg-accent/20 text-accent border-accent/30';
      case 'low':
        return 'bg-secondary text-muted-foreground border-border';
      default:
        return 'bg-secondary text-muted-foreground border-border';
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">Anomaly Detection</h3>
          <p className="text-xs text-muted-foreground">AI-powered threat identification</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-warning/10 rounded-lg">
          <AlertTriangle className="w-4 h-4 text-warning" />
          <span className="text-sm font-medium text-warning">{anomalies.length} Active</span>
        </div>
      </div>

      <div className="space-y-2">
        {anomalies.map((anomaly) => (
          <div
            key={anomaly.id}
            className="p-3 bg-secondary/50 rounded-lg border border-border hover:border-accent/50 cursor-pointer transition-all group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-medium rounded border uppercase ${getSeverityColor(
                      anomaly.severity
                    )}`}
                  >
                    {anomaly.severity}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">{anomaly.user}</span>
                </div>
                <p className="text-sm text-foreground mb-1">{anomaly.description}</p>
                <p className="text-xs text-muted-foreground">{anomaly.details}</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                <Clock className="w-3 h-3" />
                <span>{anomaly.timestamp}</span>
              </div>
            </div>
            <div className="text-[10px] text-accent opacity-0 group-hover:opacity-100 transition-opacity mt-2">
              Click to investigate →
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
