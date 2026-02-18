import { Card } from '@/app/components/ui/card';

export function HeatmapSection() {
  const hours = ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22'];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Mock heatmap data (0-100 intensity)
  const data = [
    [5, 3, 2, 8, 45, 67, 89, 92, 78, 56, 34, 12],
    [4, 2, 3, 12, 56, 78, 92, 95, 82, 61, 38, 15],
    [3, 2, 4, 10, 52, 71, 88, 91, 76, 54, 32, 11],
    [6, 4, 3, 15, 61, 82, 95, 98, 85, 67, 42, 18],
    [8, 5, 4, 18, 68, 88, 98, 99, 91, 73, 48, 21],
    [2, 1, 1, 3, 12, 18, 25, 28, 22, 15, 8, 4],
    [1, 1, 1, 2, 8, 12, 18, 21, 16, 11, 6, 3]
  ];

  const getIntensityColor = (value: number) => {
    if (value >= 80) return 'bg-warning';
    if (value >= 60) return 'bg-accent';
    if (value >= 40) return 'bg-accent/70';
    if (value >= 20) return 'bg-accent/40';
    if (value >= 10) return 'bg-accent/20';
    return 'bg-secondary';
  };

  return (
    <Card className="p-6 cursor-pointer hover:border-accent/50 transition-all">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-foreground">Activity Heatmap</h3>
        <p className="text-xs text-muted-foreground">Hourly activity patterns across the week</p>
      </div>

      <div className="space-y-2">
        {/* Hours Header */}
        <div className="flex gap-2 pl-12">
          {hours.map((hour) => (
            <div key={hour} className="flex-1 text-center text-[10px] text-muted-foreground">
              {hour}
            </div>
          ))}
        </div>

        {/* Heatmap Grid */}
        {days.map((day, dayIndex) => (
          <div key={day} className="flex gap-2 items-center">
            <div className="w-10 text-xs text-muted-foreground">{day}</div>
            {data[dayIndex].map((value, hourIndex) => (
              <div
                key={hourIndex}
                className={`flex-1 h-8 rounded ${getIntensityColor(value)} transition-all hover:scale-110 hover:ring-2 hover:ring-accent cursor-pointer`}
                title={`${day} ${hours[hourIndex]}:00 - ${value} events`}
              />
            ))}
          </div>
        ))}

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 pt-2 text-xs text-muted-foreground">
          <span>Low</span>
          <div className="flex gap-1">
            <div className="w-4 h-4 rounded bg-secondary" />
            <div className="w-4 h-4 rounded bg-accent/20" />
            <div className="w-4 h-4 rounded bg-accent/40" />
            <div className="w-4 h-4 rounded bg-accent/70" />
            <div className="w-4 h-4 rounded bg-accent" />
            <div className="w-4 h-4 rounded bg-warning" />
          </div>
          <span>High</span>
        </div>
      </div>
    </Card>
  );
}
