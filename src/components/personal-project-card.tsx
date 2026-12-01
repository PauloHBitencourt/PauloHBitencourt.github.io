import Image from 'next/image';
import { ProjectDetails } from '@/components/project-details';
import { ProjectHighlights } from '@/components/project-highlights';
import type { Project } from '@/data/projects';

type PersonalProjectCardProps = {
  project: Project;
};

export function PersonalProjectCard({ project }: PersonalProjectCardProps) {
  return (
    <article className="h-full overflow-hidden rounded-xl border border-line bg-white">
      {project.image && (
        <Image
          {...project.image}
          alt={project.image.alt}
          sizes="(min-width: 768px) 570px, 100vw"
          className="aspect-[5/2] w-full object-cover object-[left_30%]"
        />
      )}
      <div className="p-7 sm:p-9">
        <ProjectDetails project={project} />
        {project.highlights && (
          <div className="mt-6">
            <ProjectHighlights {...project.highlights} />
          </div>
        )}
      </div>
    </article>
  );
}
