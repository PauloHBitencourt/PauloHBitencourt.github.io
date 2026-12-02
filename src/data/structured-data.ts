import { courses, degree, languages } from '@/data/education';
import { email, siteDescription, siteUrl, socialLinks } from '@/data/site';
import { technologyGroups } from '@/data/technologies';

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteUrl,
  inLanguage: 'pt-BR',
  mainEntity: {
    '@type': 'Person',
    name: 'Paulo Bitencourt',
    jobTitle: 'Desenvolvedor de Software',
    description: siteDescription,
    url: siteUrl,
    image: `${siteUrl}/images/perfil.jpg`,
    email: `mailto:${email}`,
    sameAs: Object.values(socialLinks),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tubarão',
      addressRegion: 'SC',
      addressCountry: 'BR',
    },
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: degree.school,
      description: `${degree.title}, ${degree.status}`,
    },
    hasCredential: courses.map((course) => ({
      '@type': 'EducationalOccupationalCredential',
      name: course.title,
      description: `${course.hours} horas`,
      recognizedBy: { '@type': 'Organization', name: course.school },
    })),
    knowsAbout: technologyGroups.flatMap((group) => group.items),
    knowsLanguage: ['Português', ...languages.map(({ title }) => title)],
    seeks: {
      '@type': 'Demand',
      name: 'Estágio ou vaga júnior em TI e desenvolvimento de software',
    },
  },
};
