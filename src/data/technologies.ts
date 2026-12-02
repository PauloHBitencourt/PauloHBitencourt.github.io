type TechnologyGroup = {
  title: string;
  items: string[];
};

export const technologyGroups: TechnologyGroup[] = [
  {
    title: 'Front-end',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Vue.js',
      'Tailwind CSS',
      'HTML',
      'CSS',
    ],
  },
  {
    title: 'Back-end',
    items: ['Node.js', 'Express', 'APIs REST', 'MongoDB'],
  },
  {
    title: 'Ferramentas',
    items: ['Git', 'GitHub', 'ESLint', 'Prettier'],
  },
];
