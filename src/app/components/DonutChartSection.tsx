import { Card } from '@/app/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export function DonutChartSection() {
  const data = [
    { name: 'Blocked', value: 2341, color: '#14b8a6' },
    { name: 'Allowed', value: 22226, color: '#1e3a5f' }
  ];

  const blockRate = ((2341 / 24567) * 100).toFixed(1);

  return (
    <Card className="p-6 cursor-pointer hover:border-accent/50 transition-all">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-foreground">Block Success Rate</h3>
        <p className="text-xs text-muted-foreground">Threat prevention effectiveness</p>
      </div>

      <div className="h-64 min-h-[256px] w-full flex items-center justify-center">
        <div className="relative w-full h-full">
          <ResponsiveContainer width="100%" height="100%" minHeight={256}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#132f4c',
                  border: '1px solid #1e3a5f',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#e3e8ef'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          
          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="text-3xl font-bold text-accent">{blockRate}%</div>
            <div className="text-xs text-muted-foreground">Block Rate</div>
          </div>
        </div>
      </div>
    </Card>
  );
}