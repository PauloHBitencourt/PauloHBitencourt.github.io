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

export type ProjectLogo = Omit<ProjectImage, 'alt'>;

export type ProjectColors = {
  background: string;
  accent: string;
};

export type ProjectStatus = 'No ar' | 'Em desenvolvimento' | 'Concluído';

type ProjectHighlights = {
  title: string;
  items: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: 'client' | 'personal';
  status: ProjectStatus;
  context: string;
  description: string;
  technologies: string[];
  highlights?: ProjectHighlights;
  image?: ProjectImage;
  logo?: ProjectLogo;
  colors?: ProjectColors;
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: 'christian-prudencio',
    title: 'Christian Prudêncio Fisioterapia',
    category: 'client',
    status: 'No ar',
    context: 'Freelancer',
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
    status: 'Em desenvolvimento',
    context: 'Cliente real',
    description:
      'Site e painel administrativo para a Associação dos Servidores da Prefeitura de Tubarão. O planejamento e a base técnica estão prontos, e as telas são a próxima etapa.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    logo: {
      src: '/images/projects/asppmt-logo.jpg',
      width: 461,
      height: 461,
    },
    colors: { background: '#004cac', accent: '#a0d7dc' },
    highlights: {
      title: 'Escopo planejado',
      items: [
        'benefícios e convênios',
        'notícias e eventos',
        'solicitação de associação',
        'painel administrativo',
      ],
    },
  },
  {
    slug: 'clinica-medica',
    title: 'Clínica Médica',
    category: 'personal',
    status: 'Em desenvolvimento',
    context: 'Full stack',
    description:
      'Sistema de agendamento de consultas, do login do paciente ao painel administrativo.',
    technologies: ['Vue.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    highlights: {
      title: 'O que o projeto cobre',
      items: [
        'Sessão com cookie HttpOnly e acesso por perfil',
        'Agendamento sem conflito de horário',
        'Previsão de chuva pela API Open-Meteo',
      ],
    },
  },
  {
    slug: 'bikcraft',
    title: 'Bikcraft',
    category: 'personal',
    status: 'Concluído',
    context: 'Projeto de curso',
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
