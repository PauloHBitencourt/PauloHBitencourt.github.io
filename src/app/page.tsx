import { About } from '@/components/about';
import { Hero } from '@/components/hero';
import { Projects } from '@/components/projects';

const sections = [{ id: 'formacao', title: 'Formação' }];

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="py-24 even:bg-surface"
        >
          <h2 className="container-page text-4xl heading-display sm:text-5xl">
            {section.title}
          </h2>
        </section>
      ))}
      <section id="contato" className="bg-brand-dark py-24 text-white">
        <h2 className="container-page text-4xl heading-display sm:text-6xl">
          Vamos conversar?
        </h2>
      </section>
    </>
  );
}
