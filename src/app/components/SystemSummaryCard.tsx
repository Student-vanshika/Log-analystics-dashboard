import { Card } from '@/app/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface SystemSummaryCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  onClick: () => void;
}

export function SystemSummaryCard({ title, value, subtitle, icon: Icon, onClick }: SystemSummaryCardProps) {
  return (
    <Card
      onClick={onClick}
      className="p-3 cursor-pointer transition-all bg-card border border-border shadow-md hover:border-accent hover:shadow-lg hover:shadow-accent/10 rounded-xl"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="p-2 bg-accent/20 rounded-lg">
          <Icon className="w-4 h-4 text-accent" />
        </div>
      </div>

      <div className="space-y-0.5">
        <div className="text-xl font-bold text-foreground">{value}</div>
        <div className="text-xs font-semibold text-foreground">{title}</div>
        <div className="text-[10px] text-muted-foreground">{subtitle}</div>
      </div>
    </Card>
  );
}