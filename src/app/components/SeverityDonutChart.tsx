import { Card } from '@/app/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Label } from 'recharts';

interface SeverityDonutChartProps {
  onClick?: (data: any) => void;
}

export function SeverityDonutChart({ onClick }: SeverityDonutChartProps) {
  const data = [
    { name: 'High', value: 47, color: '#DC2626' },
    { name: 'Medium', value: 123, color: '#F59E0B' },
    { name: 'Low', value: 234, color: '#10B981' },
    { name: 'Info', value: 567, color: '#64748B' }
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);

  const renderCustomLabel = (entry: any) => {
    const percent = ((entry.value / total) * 100).toFixed(1);
    return `${percent}%`;
  };

  return (
    <Card className="p-5 bg-card border border-border shadow-sm rounded-xl h-full flex flex-col">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">Event Severity Overview</h3>
        <p className="text-xs text-muted-foreground">Distribution of events by severity classification</p>
      </div>

      <div className="flex-1 min-h-0 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="80%"
              paddingAngle={3}
              dataKey="value"
              onClick={onClick}
              cursor="pointer"
              label={renderCustomLabel}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '12px',
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
                padding: '8px 12px'
              }}
              formatter={(value: number) => [
                `${value} events (${((value / total) * 100).toFixed(1)}%)`,
                ''
              ]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Custom Legend */}
      <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-border">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full ring-2 ring-white"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-foreground font-medium">{item.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-foreground font-bold">{item.value}</span>
              <span className="text-[10px] text-muted-foreground">
                ({((item.value / total) * 100).toFixed(1)}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}