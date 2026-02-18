import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { SeverityBadge } from '@/app/components/SeverityBadge';
import { X, AlertTriangle, Clock, User, FileText } from 'lucide-react';
import { Anomaly } from '@/app/components/AnomalyDetectionPanel';

interface AnomalyDetailPanelProps {
  anomaly: Anomaly | null;
  onClose: () => void;
}

export function AnomalyDetailPanel({ anomaly, onClose }: AnomalyDetailPanelProps) {
  if (!anomaly) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto m-4">
        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-warning" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-1">Anomaly Details</h2>
                <SeverityBadge severity={anomaly.severity} />
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">ANOMALY TYPE</h3>
              <p className="text-base font-medium">{anomaly.type}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">DESCRIPTION</h3>
              <p className="text-base">{anomaly.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <h3 className="text-sm font-semibold text-muted-foreground">AFFECTED USER</h3>
                </div>
                <p className="text-base font-medium">{anomaly.user}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <h3 className="text-sm font-semibold text-muted-foreground">TIMESTAMP</h3>
                </div>
                <p className="text-base font-medium">{anomaly.timestamp}</p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <h3 className="text-sm font-semibold text-muted-foreground">ADDITIONAL DETAILS</h3>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Event Count:</span>
                  <span className="font-medium">47 events</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">2h 15m</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">IP Address:</span>
                  <span className="font-medium">192.168.1.45</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Location:</span>
                  <span className="font-medium">Remote (VPN)</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3">RECOMMENDED ACTIONS</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-accent mt-0.5">•</span>
                  <span>Immediately notify security team for investigation</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-accent mt-0.5">•</span>
                  <span>Review user access permissions and recent activity log</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-accent mt-0.5">•</span>
                  <span>Consider temporary access restriction pending review</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-accent mt-0.5">•</span>
                  <span>Document incident for compliance reporting</span>
                </li>
              </ul>
            </div>

            <div className="flex gap-3 pt-4">
              <Button className="flex-1 bg-accent hover:bg-accent/90">Investigate</Button>
              <Button variant="outline" className="flex-1">Mark as Resolved</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
