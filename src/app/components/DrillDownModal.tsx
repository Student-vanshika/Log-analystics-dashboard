import { X, TrendingUp, AlertCircle, User } from 'lucide-react';

interface DrillDownModalProps {
  data: any;
  onClose: () => void;
}

export function DrillDownModal({ data, onClose }: DrillDownModalProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high':
        return 'text-destructive bg-destructive/10 border-destructive/30';
      case 'medium':
        return 'text-warning bg-warning/10 border-warning/30';
      case 'low':
        return 'text-muted-foreground bg-secondary border-border';
      default:
        return 'text-muted-foreground bg-secondary border-border';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'text-destructive';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-muted-foreground';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
      <div className="bg-card border border-border rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border bg-muted/30">
          <div>
            <h2 className="text-xl font-semibold text-foreground">{data.title} - Detailed View</h2>
            {/* Rectangle box for backend data */}
            <div className="mt-4 p-4 bg-secondary rounded-lg border border-border">
              <span className="block text-lg font-bold mb-2">{data.title}</span>
              <span className="text-muted-foreground">Backend data will appear here...</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
            title="Close"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-secondary rounded-lg">
              <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                <TrendingUp className="w-3 h-3" />
                <span>Total Events</span>
              </div>
              <div className="text-2xl font-semibold text-foreground">{data.summary.total}</div>
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <div className="text-xs text-muted-foreground mb-1">Affected Users</div>
              <div className="text-2xl font-semibold text-foreground">
                {data.detailsByUser.length}
              </div>
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <div className="text-xs text-muted-foreground mb-1">High Risk</div>
              <div className="text-2xl font-semibold text-warning">
                {data.detailsByUser.filter((u: any) => u.risk === 'high').length}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-border bg-secondary/30">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}