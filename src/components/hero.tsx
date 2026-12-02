import Image from 'next/image';
import { BrandMark } from '@/components/brand-mark';
import { ExternalLink } from '@/components/external-link';
import {
  availability,
  location,
  mainStack,
  resumePath,
  socialLinks,
} from '@/data/site';

const buttonClass =
  'inline-block rounded-md border-2 border-brand px-5 py-3 sm:px-6 font-bold transition-colors';
const textLinkClass =
  'inline-block py-2 font-semibold text-brand underline underline-offset-4 hover:text-brand-dark';

export function Hero() {
  return (
    <section
      aria-labelledby="titulo-abertura"
      className="container-page grid items-center gap-14 pt-10 pb-16 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]"
    >
      <div>
        <h1
          id="titulo-abertura"
          className="text-[clamp(1.75rem,9.5vw,2.25rem)] heading-display sm:text-6xl lg:text-5xl xl:text-6xl"
        >
          Desenvolvedor de Software
        </h1>
        <p className="mt-5 text-xl font-semibold text-brand">
          {mainStack.map((technology, index) => (
            <span key={technology}>
              {index > 0 && (
                <>
                  <span aria-hidden="true">&nbsp;· </span>
                  <span className="sr-only">, </span>
                </>
              )}
              <span className="whitespace-nowrap">{technology}</span>
            </span>
          ))}
        </p>
        <p className="mt-5 max-w-xl text-xl text-muted">
          Crio aplicações web acessíveis e responsivas, com código tipado e
          fácil de revisar. Já tenho experiência com clientes reais, que me
          ensinaram a entender o problema antes de escrever código.
        </p>
        <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
          <ExternalLink
            href={socialLinks.linkedin}
            className={`${buttonClass} bg-brand text-white hover:border-brand-dark hover:bg-brand-dark`}
          >
            Ver LinkedIn
          </ExternalLink>
          <a
            href="#projetos"
            className={`${buttonClass} text-brand hover:bg-surface`}
          >
            Ver projetos
          </a>
        </div>
        <p className="mt-6 text-base font-semibold text-ink">
          {location}
          <span aria-hidden="true">&nbsp;· </span>
          <span className="sr-only">. </span>
          {availability}
        </p>
        <p className="mt-1 text-base text-subtle">
          Veja também meu{' '}
          <ExternalLink href={socialLinks.github} className={textLinkClass}>
            GitHub
          </ExternalLink>{' '}
          ou{' '}
          <a href={resumePath} download className={textLinkClass}>
            baixe o currículo
          </a>
          .
        </p>
      </div>
      <div className="relative max-w-120">
        <Image
          src="/images/perfil.jpg"
          alt="Paulo Bitencourt, de camiseta verde, com leve sorriso"
          width={1600}
          height={1424}
          sizes="(min-width: 640px) 560px, 115vw"
          preload
          fetchPriority="high"
          className="aspect-[25/28] w-full object-cover object-[50%_30%] photo-cut"
        />
        <BrandMark className="absolute top-0 left-0 w-[22%]" />
      </div>
    </section>
  );
}
