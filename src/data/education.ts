type Course = {
  title: string;
  school: string;
  hours: number;
};

export const degree = {
  title: 'Sistemas de Informação',
  school: 'Universidade Veiga de Almeida (UVA)',
  status: 'cursando',
};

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
