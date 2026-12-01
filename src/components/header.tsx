import { Logo } from '@/components/logo';
import { navItems } from '@/data/site';

export function Header() {
  return (
    <header className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6">
      <a href="#conteudo" aria-label="Paulo Bitencourt, início">
        <Logo className="h-auto w-32" />
      </a>
      <nav aria-label="Principal">
        <ul className="flex flex-wrap gap-x-5 text-base font-semibold sm:gap-x-7">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-block py-2.5 underline-offset-4 hover:text-brand hover:underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
