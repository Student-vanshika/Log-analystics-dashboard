import { Card } from '@/app/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ActivityChartProps {
  onPointClick?: (data: any) => void;
}

export function ActivityChart({ onPointClick }: ActivityChartProps) {
  // Each column is a KPI tile
  const data = [
    { name: 'Total Event', value: 24567, color: '#4F46E5' },
    { name: 'Screen Capture', value: 1243, color: '#0EA5E9' },
    { name: 'Clipboard Activity', value: 8756, color: '#F59E42' },
    { name: 'User Session', value: 3456, color: '#10B981' },
    { name: 'Policy Violation', value: 47, color: '#DC2626' },
    { name: 'Anomaly Detection', value: 12, color: '#A21CAF' }
  ];

  return (
    <Card className="p-5 bg-card border border-border shadow-sm rounded-xl h-full flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Activity Board</h3>
          <p className="text-xs text-muted-foreground">KPI Overview</p>
        </div>
      </div>
      <div className="flex-1 min-h-0 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 10, bottom: 60 }} onClick={onPointClick}>
              <CartesianGrid strokeDasharray="6 6" stroke="#F1F5F9" vertical={false} />
              <XAxis
                dataKey="name"
                tick={props => {
                  // Split name into two lines at the first space
                  const [first, ...rest] = props.payload.value.split(' ');
                  return (
                    <g transform={`translate(${props.x},${props.y + 18})`}>
                      <text x={0} y={0} textAnchor="middle" fill="#334155" fontSize={15} fontWeight="600" fontFamily="'Inter',sans-serif">
                        {first}
                      </text>
                      {rest.length > 0 && (
                        <text x={0} y={18} textAnchor="middle" fill="#334155" fontSize={15} fontWeight="600" fontFamily="'Inter',sans-serif">
                          {rest.join(' ')}
                        </text>
                      )}
                    </g>
                  );
                }}
                stroke="#E2E8F0"
                axisLine={{ stroke: '#E2E8F0' }}
                interval={0}
                height={70}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#64748B', fontSize: 13, fontWeight: 500, fontFamily: "'Inter',sans-serif" }}
                stroke="#E2E8F0"
                axisLine={{ stroke: '#E2E8F0' }}
                width={60}
                tickLine={false}
                domain={[0, 30000]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E2E8F0',
                  borderRadius: '10px',
                  fontSize: '14px',
                  color: '#1E293B',
                  boxShadow: '0 8px 24px 0 rgb(16 30 54 / 8%)',
                  padding: '10px 16px',
                  fontFamily: "'Inter',sans-serif"
                }}
                labelStyle={{ color: '#334155', fontWeight: 700, marginBottom: '6px', fontFamily: "'Inter',sans-serif" }}
                cursor={{ fill: '#F8FAFC' }}
              />
              <Bar
                dataKey="value"
                radius={[16, 16, 0, 0]}
                label={({ x, y, width, value }) => (
                  <text
                    x={x + width / 2}
                    y={y - 12}
                    fill="#0F172A"
                    fontSize={15}
                    fontWeight="700"
                    textAnchor="middle"
                    fontFamily="'Inter',sans-serif"
                  >
                    {value}
                  </text>
                )}
                isAnimationActive={true}
                onClick={onPointClick}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
      </div>
    </Card>
  );
}