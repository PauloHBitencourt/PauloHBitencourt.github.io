const sections = [
  { id: 'projetos', title: 'Projetos' },
  { id: 'sobre', title: 'Como eu trabalho' },
  { id: 'formacao', title: 'Formação' },
];

export default function Home() {
  return (
    <>
      <section className="container-page py-16">
        <h1 className="text-4xl heading-display sm:text-6xl">
          Desenvolvedor Front-End
        </h1>
        <p className="mt-4 text-xl font-semibold text-brand">
          React, Next.js e TypeScript
        </p>
      </section>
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
