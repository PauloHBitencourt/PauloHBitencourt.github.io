import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
});

export const metadata: Metadata = {
  title: 'Paulo Bitencourt - Desenvolvedor Front-End',
  description:
    'Portfólio de Paulo Bitencourt, desenvolvedor Front-End em Tubarão, SC. Projetos, formação e contato.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body className="antialiased">
        <a
          href="#conteudo"
          className="sr-only rounded-md bg-brand px-5 py-3 font-bold text-white focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-10 focus:px-5 focus:py-3"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
