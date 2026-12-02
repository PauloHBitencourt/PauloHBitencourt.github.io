import { courses, degrees, languages } from '@/data/education';

export function Education() {
  return (
    <section
      id="formacao"
      aria-labelledby="titulo-formacao"
      className="bg-surface py-16 md:py-24"
    >
      <div className="container-page grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2
            id="titulo-formacao"
            className="text-4xl heading-display sm:text-5xl"
          >
            Formação
          </h2>
          <ul className="mt-6 grid gap-6">
            {degrees.map((degree) => (
              <li key={degree.title}>
                <h3 className="text-2xl leading-tight font-bold">
                  {degree.title}
                </h3>
                <p className="mt-1.5 text-muted">
                  {degree.school}, {degree.status}
                </p>
                {degree.details && (
                  <p className="text-base text-subtle">{degree.details}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-10">
          <div>
            <h3 className="text-xl font-bold text-brand">Cursos</h3>
            <ul className="mt-2 divide-y divide-line">
              {courses.map((course) => (
                <li
                  key={course.title}
                  className="flex justify-between gap-6 py-4"
                >
                  <span>
                    <strong>{course.title}</strong>, {course.school}
                  </span>
                  <span>
                    {course.hours}
                    <span aria-hidden="true">h</span>
                    <span className="sr-only"> horas</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold text-brand">Idiomas</h3>
            <ul className="mt-2 divide-y divide-line">
              {languages.map((language) => (
                <li key={language.title} className="py-4 max-md:last:pb-0">
                  <strong>{language.title}</strong>
                  <span className="block text-muted">{language.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
