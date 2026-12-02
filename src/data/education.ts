type Course = {
  title: string;
  school: string;
  hours: number;
};

export type Degree = {
  title: string;
  school: string;
  status: 'cursando' | 'concluído';
  details?: string;
};

export const degrees: Degree[] = [
  {
    title: 'Sistemas de Informação',
    school: 'Universidade Veiga de Almeida (UVA)',
    status: 'cursando',
  },
  {
    title: 'Técnico em Informática para Internet',
    school: 'CEDUP Diomício Freitas',
    status: 'concluído',
    details: 'Integrado ao ensino médio, 3 anos',
  },
];

export const courses: Course[] = [
  { title: 'React Completo', school: 'Origamid', hours: 36 },
  { title: 'JavaScript Completo ES6', school: 'Origamid', hours: 74 },
  { title: 'HTML e CSS para Iniciantes', school: 'Origamid', hours: 46 },
];

export const languages = [
  {
    title: 'Inglês',
    level: 'Leitura técnica intermediária e conversação básica',
  },
];
