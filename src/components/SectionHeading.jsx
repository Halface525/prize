export function SectionHeading({ eyebrow, title, description, children }) {
  return (
    <header className="edition-head">
      <div>
        <div className="folio">{eyebrow}</div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </header>
  );
}
