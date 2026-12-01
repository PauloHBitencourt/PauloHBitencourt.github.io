type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 128 128" aria-hidden="true" className={className}>
      <path
        d="M0 98.99 84.85 14.14 99 28.28 14.14 113.14Z"
        className="fill-leaf"
      />
      <path
        d="M28.28 98.99 113.14 14.14 127.28 28.28 42.43 113.14Z"
        className="fill-lime"
      />
    </svg>
  );
}
