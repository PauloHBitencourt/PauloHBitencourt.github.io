type ProjectHighlightsProps = {
  items: string[];
  tone?: 'light' | 'dark';
};

const tones = {
  light: { text: 'text-muted', border: 'border-line' },
  dark: { text: 'text-brand-soft', border: 'border-brand-line' },
};

export function ProjectHighlights({
  items,
  tone = 'light',
}: ProjectHighlightsProps) {
  const colors = tones[tone];

  return (
    <div>
      <p className="mb-2.5 font-bold">O que o projeto cobre</p>
      <ul className={colors.text}>
        {items.map((item) => (
          <li key={item} className={`border-t py-2 ${colors.border}`}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
