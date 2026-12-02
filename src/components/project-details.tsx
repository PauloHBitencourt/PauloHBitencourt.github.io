import { ExternalLink } from '@/components/external-link';
import { StatusBadge } from '@/components/status-badge';
import type { Project } from '@/data/projects';

type ProjectDetailsProps = {
  project: Project;
};

export function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base">
        <StatusBadge status={project.status} />
        <span className="text-subtle">{project.context}</span>
      </p>
      <h4 className="text-2xl leading-tight font-extrabold sm:text-[1.75rem]">
        {project.title}
      </h4>
      <p className="text-muted">{project.description}</p>
      <p className="text-base text-subtle">
        <span className="sr-only">Tecnologias: </span>
        {project.technologies.join(', ')}
      </p>
      {project.links && (
        <ul className="flex flex-wrap gap-x-6 font-bold">
          {project.links.map((link) => (
            <li key={link.href}>
              <ExternalLink
                href={link.href}
                className="inline-block py-2 text-brand underline underline-offset-4 hover:text-brand-dark"
              >
                {link.label}
                <span className="sr-only">: {project.title}</span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
