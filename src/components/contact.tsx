import { email } from '@/data/site';

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="on-dark bg-brand-dark py-16 text-white md:py-24"
    >
      <div className="container-page">
        <h2
          id="titulo-contato"
          className="text-4xl heading-display sm:text-6xl"
        >
          Vamos conversar?
        </h2>
        <p className="mt-5 max-w-2xl text-xl text-brand-soft">
          Procuro estágio ou vaga júnior em um time onde eu possa contribuir e
          continuar aprendendo.
        </p>
        <p className="mt-3 max-w-2xl text-lg text-brand-soft">
          Moro em Tubarão e posso trabalhar em Florianópolis todos os dias, indo
          e voltando ou ficando lá de segunda a sexta.
        </p>
        <a
          href={`mailto:${email}`}
          className="mt-9 inline-block rounded-md bg-lime px-6 py-3.5 font-bold wrap-anywhere text-brand-dark transition-colors hover:bg-white"
        >
          {email}
        </a>
      </div>
    </section>
  );
}
