

import { Card } from '@/app/components/ui/card';
import { SeverityBadge } from '@/app/components/SeverityBadge';

interface UserBehavior {
  user: string;
  screenCaptures: number;
  clipboardEvents: number;
  blocks: number;
  riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
}

interface UserBehaviorTableProps {
  onUserClick: (user: UserBehavior) => void;
}

export function UserBehaviorTable({ onUserClick }: UserBehaviorTableProps) {
  const users: UserBehavior[] = [
    { user: 'john.smith@company.com', screenCaptures: 23, clipboardEvents: 156, blocks: 12, riskLevel: 'HIGH' },
    { user: 'emma.davis@company.com', screenCaptures: 18, clipboardEvents: 134, blocks: 9, riskLevel: 'HIGH' },
    { user: 'mike.wilson@company.com', screenCaptures: 12, clipboardEvents: 89, blocks: 4, riskLevel: 'MEDIUM' },
    { user: 'sarah.jones@company.com', screenCaptures: 8, clipboardEvents: 67, blocks: 2, riskLevel: 'LOW' },
    { user: 'alex.brown@company.com', screenCaptures: 5, clipboardEvents: 45, blocks: 1, riskLevel: 'LOW' }
  ];

  return (
    <Card className="p-3 h-full flex flex-col bg-card border border-border shadow-md rounded-xl">
      <div className="mb-2 shrink-0">
        <h3 className="text-sm font-semibold text-foreground">User Behavior Analysis</h3>
        <p className="text-xs text-muted-foreground">Click user to view detailed activity</p>
      </div>

      <div className="flex-1 overflow-auto min-h-0">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-2 font-medium text-muted-foreground">User</th>
              <th className="text-center py-2 px-2 font-medium text-muted-foreground">Captures</th>
              <th className="text-center py-2 px-2 font-medium text-muted-foreground">Clipboard</th>
              <th className="text-center py-2 px-2 font-medium text-muted-foreground">Blocks</th>
              <th className="text-center py-2 px-2 font-medium text-muted-foreground">Risk</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={user.user} className="border-b border-border hover:bg-muted/50 cursor-pointer" onClick={() => onUserClick(user)}>
                <td className="py-2 px-2 font-medium text-foreground flex items-center gap-2">
                  <span className="inline-block w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                    {user.user.charAt(0).toUpperCase()}
                  </span>
                  {user.user}
                </td>
                <td className="text-center py-2 px-2 font-medium text-muted-foreground">
                  {user.screenCaptures + user.clipboardEvents}
                  <div className="text-xs text-muted-foreground">events</div>
                </td>
                <td className="text-center py-2 px-2 font-medium text-muted-foreground">
                  {user.screenCaptures}
                </td>
                <td className="text-center py-2 px-2 font-medium text-muted-foreground">
                  {user.blocks}
                </td>
                <td className="text-center py-2 px-2 font-medium text-muted-foreground">
                  <div className="flex justify-center">
                    <SeverityBadge severity={user.riskLevel} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}