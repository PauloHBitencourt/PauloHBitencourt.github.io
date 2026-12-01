import Image from 'next/image';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Image
      src="/images/logo.svg"
      alt="Paulo Bitencourt"
      width={375}
      height={142}
      className={className}
    />
  );
}
