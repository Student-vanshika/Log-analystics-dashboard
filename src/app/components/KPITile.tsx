

import { Card } from "./ui/card";
import { LucideIcon } from "lucide-react";

interface KPITileProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  isAlert?: boolean;
  onClick: () => void;
}

export function KPITile({ title, value, icon: Icon, isAlert = false, onClick }: KPITileProps) {
  return (
    <Card
      onClick={onClick}
      className={`p-4 cursor-pointer transition-all bg-card border shadow-sm hover:shadow-md hover:-translate-y-0.5 rounded-xl group ${
        isAlert ? 'border-destructive/30 hover:border-destructive' : 'border-border hover:border-accent'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2.5 rounded-lg ${isAlert ? 'bg-destructive/10' : 'bg-accent/10'}`}> 
          <Icon className={`w-5 h-5 ${isAlert ? 'text-destructive' : 'text-accent'}`} />
        </div>
        {isAlert && (
          <div className="px-2 py-0.5 bg-destructive/10 rounded">
            <span className="text-[9px] font-bold text-destructive uppercase tracking-wide">Alert</span>
          </div>
        )}
      </div>
      <div className="space-y-1">
        <div className={`text-2xl font-bold ${isAlert ? 'text-destructive' : 'text-foreground'}`}> 
          {value}
        </div>
        <div className="text-xs text-muted-foreground font-medium">{title}</div>
      </div>
    </Card>
  );
}