import { Card } from '@/app/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface TimelineChartProps {
  timeRange: string;
}

export function TimelineChart({ timeRange }: TimelineChartProps) {
  // Mock data based on time range
  const data24h = [
    { time: '00:00', events: 145, blocked: 89, anomalies: 3 },
    { time: '03:00', events: 67, blocked: 34, anomalies: 1 },
    { time: '06:00', events: 198, blocked: 112, anomalies: 4 },
    { time: '09:00', events: 456, blocked: 234, anomalies: 12 },
    { time: '12:00', events: 598, blocked: 289, anomalies: 8 },
    { time: '15:00', events: 487, blocked: 198, anomalies: 6 },
    { time: '18:00', events: 334, blocked: 145, anomalies: 5 },
    { time: '21:00', events: 212, blocked: 98, anomalies: 2 }
  ];

  const data7d = [
    { time: 'Mon', events: 3245, blocked: 1456, anomalies: 23 },
    { time: 'Tue', events: 3567, blocked: 1678, anomalies: 31 },
    { time: 'Wed', events: 3123, blocked: 1234, anomalies: 18 },
    { time: 'Thu', events: 3890, blocked: 1789, anomalies: 42 },
    { time: 'Fri', events: 4234, blocked: 1987, anomalies: 37 },
    { time: 'Sat', events: 1876, blocked: 876, anomalies: 12 },
    { time: 'Sun', events: 1456, blocked: 654, anomalies: 8 }
  ];

  const data = timeRange === '24h' || timeRange === '1h' ? data24h : data7d;

  return (
    <Card className="p-6 cursor-pointer hover:border-accent/50 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">Activity Timeline</h3>
          <p className="text-xs text-muted-foreground">Real-time event monitoring</p>
        </div>
      </div>

      <div className="h-64 min-h-[256px] w-full">
        <ResponsiveContainer width="100%" height="100%" minHeight={256}>
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
            <XAxis
              dataKey="time"
              tick={{ fill: '#8796a5', fontSize: 11 }}
              stroke="#1e3a5f"
            />
            <YAxis
              tick={{ fill: '#8796a5', fontSize: 11 }}
              stroke="#1e3a5f"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#132f4c',
                border: '1px solid #1e3a5f',
                borderRadius: '8px',
                fontSize: '12px',
                color: '#e3e8ef'
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: '11px' }}
              iconType="line"
            />
            <Line
              type="monotone"
              dataKey="events"
              stroke="#14b8a6"
              strokeWidth={2}
              name="Total Events"
              dot={{ fill: '#14b8a6', r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="blocked"
              stroke="#06b6d4"
              strokeWidth={2}
              name="Blocked"
              dot={{ fill: '#06b6d4', r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="anomalies"
              stroke="#f59e0b"
              strokeWidth={2}
              name="Anomalies"
              dot={{ fill: '#f59e0b', r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}