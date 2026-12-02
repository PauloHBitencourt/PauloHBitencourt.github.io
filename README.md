# Portfólio de Paulo Bitencourt

Portfólio de Paulo Bitencourt, desenvolvedor de software com React, Next.js, TypeScript e Node.js. Estudante de Sistemas de Informação em Tubarão, SC, em busca de estágio ou vaga júnior.

**Site:** <https://paulob.vercel.app/>

![Abertura do portfólio, com o cargo, os botões de LinkedIn e projetos e a foto de Paulo](docs/abertura.jpg)

## Tecnologias

- **Next.js 16** (App Router) e **React 19**
- **TypeScript** em modo estrito
- **Tailwind CSS 4**
- **ESLint** e **Prettier**
- Hospedagem na **Vercel**

## Como rodar

Precisa de [Node.js](https://nodejs.org/) 20.9 ou superior.

```bash
git clone https://github.com/PauloHBitencourt/PauloHBitencourt.github.io.git
cd PauloHBitencourt.github.io
npm ci
npm run dev
```

Abra <http://localhost:3000>.

| Comando                | O que faz                        |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Inicia o site em desenvolvimento |
| `npm run build`        | Gera a versão de produção        |
| `npm start`            | Inicia a versão gerada           |
| `npm run lint`         | Verifica o código com o ESLint   |
| `npm run format:check` | Confere a formatação             |
| `npm run format`       | Corrige a formatação             |

## Estrutura

```text
src/
├── app/         # página, layout, estilos globais, sitemap, robots e imagem de prévia
├── components/  # seções e partes da interface
└── data/        # conteúdo do site, com tipos
public/          # imagens e currículo
docs/            # imagens deste README
```

Para adicionar um projeto, inclua um item em [`src/data/projects.ts`](src/data/projects.ts). O TypeScript indica os campos obrigatórios, e o cartão é criado a partir deles.

## Decisões

- **Conteúdo separado dos componentes:** projetos, cursos e tecnologias ficam em `src/data`. Mudar um texto não exige mexer na interface.
- **Páginas estáticas:** o conteúdo já vem pronto no HTML, o que ajuda no carregamento e na leitura por buscadores e outras ferramentas.
- **Dados estruturados:** o perfil também é publicado em JSON-LD (schema.org), gerado a partir dos mesmos dados que aparecem na página.
- **Acessibilidade:** navegação por teclado com foco visível, link para pular ao conteúdo, contraste verificado e respeito à preferência por menos movimento.
- **Desempenho:** imagens servidas no tamanho da tela com `next/image` e fonte hospedada com o site por meio de `next/font`.
- **Processo:** cada etapa tem uma issue, uma branch e um pull request, com commits no padrão Conventional Commits.

## Contato

- **Email:** <bitencourt.d3v@gmail.com>
- **LinkedIn:** <https://www.linkedin.com/in/paulohbitencourt/>
- **GitHub:** <https://github.com/PauloHBitencourt>
