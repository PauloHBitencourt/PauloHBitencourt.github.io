import { BrandMark } from '@/components/brand-mark';

type ProjectPlaceholderProps = {
  title: string;
  status: string;
};

export function ProjectPlaceholder({ title, status }: ProjectPlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[8/5] h-full w-full flex-col justify-between bg-brand-dark p-7 text-white sm:p-12 lg:aspect-auto"
    >
      <BrandMark className="w-12 sm:w-20" />
      <div>
        <p className="text-4xl heading-display sm:text-6xl">{title}</p>
        <p className="mt-2 text-lg font-semibold text-lime">{status}</p>
      </div>
    </div>
  );
}
