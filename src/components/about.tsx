import { technologyGroups } from '@/data/technologies';

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="titulo-sobre"
      className="container-page grid gap-x-20 gap-y-14 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]"
    >
      <div>
        <h2 id="titulo-sobre" className="text-4xl heading-display sm:text-5xl">
          Como eu trabalho
        </h2>
        <div className="mt-6 grid max-w-xl gap-4 text-muted">
          <p>
            Busco estágio ou vaga júnior em TI, em um time onde eu possa
            entregar desde o começo e continuar aprendendo.
          </p>
          <p>
            Com clientes reais, pratico o que um time também pede: ouvir,
            perguntar antes de supor, explicar escolhas técnicas sem complicar e
            mostrar o andamento.
          </p>
          <p>
            Como freelancer, trabalho em parceria com um profissional de
            marketing, alinhando a parte técnica com a identidade e os objetivos
            de cada projeto.
          </p>
          <p>
            No código, trabalho em etapas pequenas, com issues, branches e pull
            requests.
          </p>
        </div>
      </div>
      <div>
        <h3 className="text-xl font-bold text-brand">Tecnologias</h3>
        <dl className="mt-2 divide-y divide-line">
          {technologyGroups.map((group) => (
            <div key={group.title} className="py-4 max-md:last:pb-0">
              <dt className="font-bold">{group.title}</dt>
              <dd className="mt-1 text-muted">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
