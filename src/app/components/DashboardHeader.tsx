import { Shield, Clock, User } from 'lucide-react';

interface DashboardHeaderProps {
  timeRange: string;
  setTimeRange: (range: string) => void;
  selectedUser: string;
  setSelectedUser: (user: string) => void;
}

export function DashboardHeader({
  timeRange,
  setTimeRange,
  selectedUser,
  setSelectedUser
}: DashboardHeaderProps) {
  const timeRanges = ['1h', '24h', '7d', '30d'];
  const users = ['all', 'high-risk', 'recent-activity'];

  return (
    <header className="bg-card border-b border-border px-6 py-4 shrink-0">
      <div className="flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10">
            <Shield className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">Security Intelligence Dashboard</h1>
            <p className="text-xs text-muted-foreground">Watermark & DLP Monitoring System</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-6">
          {/* Time Range Selector */}
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <div className="flex gap-1 bg-secondary rounded-lg p-1">
              {timeRanges.map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                    timeRange === range
                      ? 'bg-accent text-accent-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* User Filter */}
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-muted-foreground" />
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="px-3 py-1.5 text-xs font-medium bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="all">All Users</option>
              <option value="high-risk">High Risk Users</option>
              <option value="recent-activity">Recent Activity</option>
            </select>
          </div>

          {/* Live Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary rounded-lg">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-medium text-foreground">Live</span>
          </div>
        </div>
      </div>
    </header>
  );
}
