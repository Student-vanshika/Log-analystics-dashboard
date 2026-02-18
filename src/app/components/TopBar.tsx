interface TopBarProps {
  alertCount: number;
  onAlertClick: () => void;
}

interface TimeRangeButtonProps {
  timeRange: string;
  setTimeRange: (range: string) => void;
  options?: string[];
}

function TimeRangeButtons({ timeRange, setTimeRange, options = ["24h", "1w", "1m", "1y"] }: TimeRangeButtonProps) {
  return (
    <div className="flex gap-1">
      {options.map((range) => (
        <button
          key={range}
          onClick={() => setTimeRange(range)}
          className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
            timeRange === range
              ? 'bg-accent text-accent-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
        >
          {range === '24h' ? '24 Hours' :
           range === '1w' ? '1 Week' :
           range === '1m' ? '1 Month' :
           range === '1y' ? 'Year' : range}
        </button>
      ))}
    </div>
  );
}

export function TopBar({ alertCount, onAlertClick, timeRange, setTimeRange }: TopBarProps & { timeRange: string, setTimeRange: (range: string) => void }) {
  return (
    <div className="h-14 bg-card border-b border-border flex items-center justify-between px-6 shrink-0">
      {/* Left: Dashboard Title */}
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-semibold text-foreground">Analytics Dashboard</h1>
      </div>
      {/* Right: Time Range Buttons */}
      <div className="flex items-center gap-4">
        <TimeRangeButtons timeRange={timeRange} setTimeRange={setTimeRange} />
      </div>
    </div>
  );
}
