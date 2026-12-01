import type { Project } from '@/data/projects';

type ProjectDetailsProps = {
  project: Project;
  tone?: 'light' | 'dark';
};

const tones = {
  light: {
    status: 'text-brand',
    description: 'text-muted',
    technologies: 'text-subtle',
    link: 'text-brand hover:text-brand-dark',
  },
  dark: {
    status: 'text-lime',
    description: 'text-brand-soft',
    technologies: 'text-brand-soft',
    link: 'text-lime hover:text-white',
  },
};

export function ProjectDetails({
  project,
  tone = 'light',
}: ProjectDetailsProps) {
  const colors = tones[tone];

  return (
    <div className="flex flex-col gap-3">
      <p className={`text-base font-bold ${colors.status}`}>{project.status}</p>
      <h4 className="text-2xl leading-tight font-extrabold sm:text-[1.75rem]">
        {project.title}
      </h4>
      <p className={colors.description}>{project.description}</p>
      <p className={`text-base ${colors.technologies}`}>
        <span className="sr-only">Tecnologias: </span>
        {project.technologies.join(', ')}
      </p>
      {project.links && (
        <ul className="flex flex-wrap gap-x-6 font-bold">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`inline-block py-2 underline underline-offset-4 ${colors.link}`}
              >
                {link.label}
                <span className="sr-only">: {project.title}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
