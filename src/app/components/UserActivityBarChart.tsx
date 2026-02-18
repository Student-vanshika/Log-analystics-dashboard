import { Card } from '@/app/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface UserActivityBarChartProps {
  onBarClick?: (data: any) => void;
}

export function UserActivityBarChart({ onBarClick }: UserActivityBarChartProps) {
  const data = [
    { user: 'J.Smith', events: 234, risk: 'HIGH' },
    { user: 'E.Davis', events: 189, risk: 'HIGH' },
    { user: 'M.Wilson', events: 145, risk: 'MEDIUM' },
    { user: 'S.Jones', events: 98, risk: 'LOW' },
    { user: 'A.Brown', events: 76, risk: 'LOW' }
  ];

  return (
    <Card className="p-4 bg-card border border-border shadow-md rounded-xl">
      <div className="mb-2">
        <h3 className="text-sm font-semibold text-foreground">User Activity Distribution</h3>
        <p className="text-xs text-muted-foreground">Top 5 active users</p>
      </div>

      <div className="h-32 min-h-[128px] w-full">
        <ResponsiveContainer width="100%" height="100%" minHeight={128}>
          <BarChart data={data} onClick={onBarClick} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E4976" opacity={0.3} />
            <XAxis
              dataKey="user"
              tick={{ fill: '#9CA3AF', fontSize: 10 }}
              stroke="#1E4976"
            />
            <YAxis
              tick={{ fill: '#9CA3AF', fontSize: 10 }}
              stroke="#1E4976"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#102E5E',
                border: '1px solid #1E4976',
                borderRadius: '8px',
                fontSize: '11px',
                color: '#E5E7EB'
              }}
            />
            <Bar
              dataKey="events"
              fill="#1BA6A6"
              radius={[6, 6, 0, 0]}
              cursor="pointer"
              onClick={onBarClick}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}