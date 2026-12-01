type ProjectHighlightsProps = {
  title: string;
  items: string[];
};

export function ProjectHighlights({ title, items }: ProjectHighlightsProps) {
  return (
    <div>
      <p className="mb-2.5 font-bold">{title}</p>
      <ul className="text-muted">
        {items.map((item) => (
          <li key={item} className="border-t border-line py-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
