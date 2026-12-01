import { ClientProjectCard } from '@/components/client-project-card';
import { PersonalProjectCard } from '@/components/personal-project-card';
import { projects } from '@/data/projects';

const clientProjects = projects.filter(({ category }) => category === 'client');
const personalProjects = projects.filter(
  ({ category }) => category === 'personal',
);

export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="bg-surface py-16 md:py-24"
    >
      <div className="container-page">
        <h2
          id="titulo-projetos"
          className="text-4xl heading-display sm:text-5xl"
        >
          Projetos
        </h2>
        <h3 className="mt-10 mb-5 text-xl font-bold text-brand">
          Experiência com clientes reais
        </h3>
        <ul className="grid grid-cols-1 gap-12 lg:auto-rows-fr">
          {clientProjects.map((project) => (
            <li key={project.slug}>
              <ClientProjectCard project={project} />
            </li>
          ))}
        </ul>
        <h3 className="mt-14 mb-5 text-xl font-bold text-brand">
          Pessoais e de estudo
        </h3>
        <ul className="grid gap-6 md:grid-cols-2">
          {personalProjects.map((project) => (
            <li key={project.slug}>
              <PersonalProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
