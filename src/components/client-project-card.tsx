import Image from 'next/image';
import { ProjectDetails } from '@/components/project-details';
import { ProjectHighlights } from '@/components/project-highlights';
import { ProjectPlaceholder } from '@/components/project-placeholder';
import type { Project } from '@/data/projects';

type ClientProjectCardProps = {
  project: Project;
};

export function ClientProjectCard({ project }: ClientProjectCardProps) {
  return (
    <article className="grid grid-cols-1 overflow-hidden rounded-xl bg-white lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      {project.image ? (
        <Image
          {...project.image}
          alt={project.image.alt}
          sizes="(min-width: 1024px) 660px, 100vw"
          className="aspect-[8/5] h-full w-full object-cover object-left-top"
        />
      ) : (
        <ProjectPlaceholder
          title={project.title}
          status={project.status}
          logo={project.logo}
          colors={project.colors}
        />
      )}
      <div className="flex flex-col justify-center gap-6 p-7 sm:p-9">
        <ProjectDetails project={project} />
        {project.highlights && <ProjectHighlights {...project.highlights} />}
      </div>
    </article>
  );
}
