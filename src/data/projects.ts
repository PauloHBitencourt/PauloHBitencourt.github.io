type ProjectLink = {
  label: string;
  href: string;
};

type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  category: 'client' | 'personal';
  status: string;
  description: string;
  technologies: string[];
  highlights?: string[];
  image?: ProjectImage;
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: 'christian-prudencio',
    title: 'Christian Prudêncio Fisioterapia',
    category: 'client',
    status: 'No ar, freelancer',
    description:
      'Desenvolvi a landing page de um fisioterapeuta: componentes em React, menu e perguntas frequentes acessíveis, animações com GSAP e consentimento de cookies (LGPD).',
    technologies: ['React', 'Vite', 'GSAP'],
    image: {
      src: '/images/projects/christian-prudencio.jpg',
      alt: 'Página inicial do site Christian Prudêncio Fisioterapia',
      width: 1600,
      height: 1000,
    },
    links: [
      {
        label: 'Visitar o site',
        href: 'https://www.christianprudencio.com.br/',
      },
    ],
  },
  {
    slug: 'asppmt',
    title: 'ASPPMT',
    category: 'client',
    status: 'Em desenvolvimento, cliente real',
    description:
      'Desenvolvo o site e o painel administrativo da Associação dos Servidores da Prefeitura de Tubarão.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Benefícios e convênios',
      'Notícias e eventos',
      'Solicitação de associação',
      'Painel administrativo',
    ],
  },
  {
    slug: 'clinica-medica',
    title: 'Clínica Médica',
    category: 'personal',
    status: 'Em desenvolvimento, full stack',
    description:
      'Sistema de agendamento de consultas, do login do paciente ao painel administrativo.',
    technologies: ['Vue.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    highlights: [
      'Autenticação JWT e acesso por perfil',
      'Agendamento sem conflito de horário',
      'APIs de CEP e previsão de chuva',
      'Testes automatizados',
    ],
  },
  {
    slug: 'bikcraft',
    title: 'Bikcraft',
    category: 'personal',
    status: 'Concluído, projeto de curso',
    description:
      'Site responsivo de uma marca fictícia de bicicletas elétricas, com páginas de produtos, seguros, contato e orçamento.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: {
      src: '/images/projects/bikcraft.jpg',
      alt: 'Página inicial do site Bikcraft',
      width: 1600,
      height: 1000,
    },
    links: [
      { label: 'Ver site', href: 'https://bikcraft-plum.vercel.app/' },
      {
        label: 'Ver código',
        href: 'https://github.com/PauloHBitencourt/Bikcraft',
      },
    ],
  },
];
