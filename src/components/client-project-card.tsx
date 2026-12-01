import Image from 'next/image';
import { ProjectDetails } from '@/components/project-details';
import { ProjectHighlights } from '@/components/project-highlights';
import type { Project } from '@/data/projects';

type ClientProjectCardProps = {
  project: Project;
};

export function ClientProjectCard({ project }: ClientProjectCardProps) {
  if (project.image) {
    return (
      <article className="grid overflow-hidden rounded-xl bg-white lg:grid-cols-[1.3fr_1fr]">
        <Image
          {...project.image}
          alt={project.image.alt}
          sizes="(min-width: 1024px) 660px, 100vw"
          className="aspect-[8/5] h-full w-full object-cover object-left-top"
        />
        <div className="flex items-center p-7 sm:p-9">
          <ProjectDetails project={project} />
        </div>
      </article>
    );
  }

  return (
    <article className="on-dark grid gap-x-16 gap-y-8 rounded-xl bg-brand-dark p-7 text-white sm:p-12 lg:grid-cols-[1.3fr_1fr]">
      <ProjectDetails project={project} tone="dark" />
      {project.highlights && (
        <ProjectHighlights items={project.highlights} tone="dark" />
      )}
    </article>
  );
}
