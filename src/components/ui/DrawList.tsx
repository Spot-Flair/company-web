/** Ruled list: on scroll the lines draw across and each row slides up (see PageAnimations). */
export default function DrawList({ items, className = "" }: { items: { key: string; content: React.ReactNode }[]; className?: string }) {
  return (
    <ul className={`draw-list ${className}`} data-draw>
      {items.map((item) => (
        <li key={item.key}>
          <span className="draw-line" />
          <div className="draw-clip">
            <div className="draw-item">{item.content}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
