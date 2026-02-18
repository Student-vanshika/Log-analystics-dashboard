interface SeverityBadgeProps {
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
}

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const styles = {
    HIGH: 'bg-destructive/10 text-destructive border-destructive/30',
    MEDIUM: 'bg-warning/10 text-warning border-warning/30',
    LOW: 'bg-success/10 text-success border-success/30'
  };

  return (
    <span
      className={`px-2 py-0.5 text-[10px] font-bold rounded border uppercase ${styles[severity]}`}
    >
      {severity}
    </span>
  );
}