import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Paulo Bitencourt - Desenvolvedor Front-End',
  description:
    'Portfólio de Paulo Bitencourt, desenvolvedor Front-End em Tubarão, SC. Projetos, formação e contato.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
