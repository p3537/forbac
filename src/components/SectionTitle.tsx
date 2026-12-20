type Props = { first: string; highlight: string; as?: "h1" | "h2"; className?: string };

export default function SectionTitle({ first, highlight, as: Tag = "h2", className = "" }: Props) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="h-0.5 flex-1 bg-gradient-to-r from-transparent to-gold" aria-hidden="true" />
      <Tag className="whitespace-nowrap text-center font-display text-3xl font-extrabold italic uppercase md:text-4xl">
        {first} <span className="text-gold">{highlight}</span>
      </Tag>
      <span className="h-0.5 flex-1 bg-gradient-to-l from-transparent to-gold" aria-hidden="true" />
    </div>
  );
}
