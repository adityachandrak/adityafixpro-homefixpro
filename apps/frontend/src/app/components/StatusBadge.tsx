interface StatusBadgeProps {
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const statusConfig = {
    pending: {
      label: 'Pending',
      color: 'bg-[var(--warning)]/20 text-[var(--warning)] border-[var(--warning)]/30',
    },
    confirmed: {
      label: 'Confirmed',
      color: 'bg-[var(--primary)]/20 text-[var(--primary)] border-[var(--primary)]/30',
    },
    'in-progress': {
      label: 'In Progress',
      color: 'bg-[var(--accent)]/20 text-[var(--accent)] border-[var(--accent)]/30',
    },
    completed: {
      label: 'Completed',
      color: 'bg-[var(--success)]/20 text-[var(--success)] border-[var(--success)]/30',
    },
    cancelled: {
      label: 'Cancelled',
      color: 'bg-[var(--destructive)]/20 text-[var(--destructive)] border-[var(--destructive)]/30',
    },
  };

  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium glass border ${config.color} ${className}`}
    >
      {config.label}
    </span>
  );
}
