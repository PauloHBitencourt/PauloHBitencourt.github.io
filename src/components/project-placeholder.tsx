import Image from 'next/image';
import type {
  ProjectColors,
  ProjectLogo,
  ProjectStatus,
} from '@/data/projects';

type ProjectPlaceholderProps = {
  title: string;
  status: ProjectStatus;
  logo?: ProjectLogo;
  colors?: ProjectColors;
};

const defaultColors: ProjectColors = {
  background: '#0e2e20',
  accent: '#ccf235',
};

export function ProjectPlaceholder({
  title,
  status,
  logo,
  colors = defaultColors,
}: ProjectPlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[8/5] w-full flex-col justify-end gap-5 p-7 text-white sm:gap-8 sm:p-12 lg:aspect-auto"
      style={{ backgroundColor: colors.background }}
    >
      {logo && (
        <Image
          {...logo}
          alt=""
          sizes="(min-width: 640px) 176px, 96px"
          className="mb-auto w-24 rounded-xl bg-white sm:w-44"
        />
      )}
      <div>
        <p className="text-4xl heading-display sm:text-6xl">{title}</p>
        <p
          className="mt-2 text-lg font-semibold"
          style={{ color: colors.accent }}
        >
          {status}
        </p>
      </div>
    </div>
  );
}
