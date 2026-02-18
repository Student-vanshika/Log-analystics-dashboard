import { Card } from '@/app/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function BarChartSection() {
  const data = [
    { category: 'Screenshot', count: 1243, blocked: 876 },
    { category: 'Clipboard', count: 8756, blocked: 2341 },
    { category: 'File Transfer', count: 3456, blocked: 1234 },
    { category: 'Print', count: 987, blocked: 654 },
    { category: 'USB Access', count: 432, blocked: 389 }
  ];

  return (
    <Card className="p-6 cursor-pointer hover:border-accent/50 transition-all">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-foreground">Events by Category</h3>
        <p className="text-xs text-muted-foreground">Breakdown of security events</p>
      </div>

      <div className="h-64 min-h-[256px] w-full">
        <ResponsiveContainer width="100%" height="100%" minHeight={256}>
          <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
            <XAxis
              dataKey="category"
              tick={{ fill: '#8796a5', fontSize: 10 }}
              stroke="#1e3a5f"
              angle={-15}
              textAnchor="end"
              height={60}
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
            <Bar dataKey="count" fill="#14b8a6" name="Total" radius={[4, 4, 0, 0]} />
            <Bar dataKey="blocked" fill="#f59e0b" name="Blocked" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}