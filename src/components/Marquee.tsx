type Props = {
  text: string;
};

export function Marquee({ text }: Props) {
  const items = Array.from({ length: 8 }, (_, i) => (
    <span key={i} className="display text-cream/30 px-8 text-xl">
      {text}
      <span className="text-amber px-6">★</span>
    </span>
  ));

  return (
    <div className="overflow-hidden border-y border-amber/15 py-3">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {items}
        {items}
      </div>
    </div>
  );
}
