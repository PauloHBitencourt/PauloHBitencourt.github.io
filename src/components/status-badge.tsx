import type { ProjectStatus } from '@/data/projects';

type StatusBadgeProps = {
  status: ProjectStatus;
};

const styles: Record<ProjectStatus, string> = {
  'No ar': 'bg-brand text-white',
  'Em desenvolvimento': 'bg-lime text-brand-dark',
  Concluído: 'bg-brand-soft text-brand-dark',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`rounded-full px-3 py-1 font-bold ${styles[status]}`}>
      {status}
    </span>
  );
}
