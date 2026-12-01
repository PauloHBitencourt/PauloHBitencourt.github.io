import type { ProjectColors, ProjectStatus } from '@/data/projects';

type ProjectPlaceholderProps = {
  title: string;
  status: ProjectStatus;
  colors?: ProjectColors;
};

const defaultColors: ProjectColors = {
  background: '#0e2e20',
  accent: '#ccf235',
};

export function ProjectPlaceholder({
  title,
  status,
  colors = defaultColors,
}: ProjectPlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[8/5] h-full w-full flex-col justify-end p-7 text-white sm:p-12 lg:aspect-auto"
      style={{ backgroundColor: colors.background }}
    >
      <p className="text-4xl heading-display sm:text-6xl">{title}</p>
      <p
        className="mt-2 text-lg font-semibold"
        style={{ color: colors.accent }}
      >
        {status}
      </p>
    </div>
  );
}
