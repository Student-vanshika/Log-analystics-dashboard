import { Shield, Bell, Settings } from 'lucide-react';

interface NavigationBarProps {
  onAnomalyFocus: () => void;
  alertCount: number;
}

export function NavigationBar({ onAnomalyFocus, alertCount }: NavigationBarProps) {
  return (
    <nav className="h-16 bg-card border-b border-border shadow-lg flex items-center justify-between px-6 shrink-0">
      {/* Left: Logo and Product Name */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
          <Shield className="w-6 h-6 text-accent" />
        </div>
        <h1 className="text-lg font-semibold text-foreground">Security Intelligence Platform</h1>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-3">
        {/* Alerts Icon */}
        <button
          onClick={onAnomalyFocus}
          className="relative p-2 hover:bg-secondary/50 rounded-lg transition-colors"
        >
          <Bell className="w-5 h-5 text-muted-foreground" />
          {alertCount > 0 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center shadow-md">
              <span className="text-[10px] font-bold text-destructive-foreground">
                {alertCount > 9 ? '9+' : alertCount}
              </span>
            </div>
          )}
        </button>

        {/* Settings Icon */}
        <button className="p-2 hover:bg-secondary/50 rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>
    </nav>
  );
}