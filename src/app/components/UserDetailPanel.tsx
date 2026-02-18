import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { SeverityBadge } from '@/app/components/SeverityBadge';
import { X, User, Activity, BarChart3 } from 'lucide-react';
import { UserActivity } from '@/app/components/UserBehaviorTable';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface UserDetailPanelProps {
  user: UserActivity | null;
  onClose: () => void;
}

const timelineData = [
  { time: '00:00', activity: 2 },
  { time: '04:00', activity: 5 },
  { time: '08:00', activity: 45 },
  { time: '12:00', activity: 78 },
  { time: '16:00', activity: 92 },
  { time: '20:00', activity: 34 },
  { time: '23:59', activity: 12 },
];

export function UserDetailPanel({ user, onClose }: UserDetailPanelProps) {
  return (
    <div></div>
                      </Card>