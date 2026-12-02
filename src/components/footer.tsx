import { ExternalLink } from '@/components/external-link';
import { Logo } from '@/components/logo';
import { socialLinks } from '@/data/site';

const links = [
  { label: 'LinkedIn', href: socialLinks.linkedin },
  { label: 'GitHub', href: socialLinks.github },
];

export function Footer() {
  return (
    <footer className="on-dark bg-brand-dark text-white">
      <div className="container-page pb-10">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-brand-line pt-6">
          <Logo className="h-auto w-26 invert" />
          <ul className="flex flex-wrap gap-x-7 text-base font-semibold">
            {links.map((link) => (
              <li key={link.href}>
                <ExternalLink
                  href={link.href}
                  className="inline-block py-2.5 underline underline-offset-4 hover:text-lime"
                >
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
