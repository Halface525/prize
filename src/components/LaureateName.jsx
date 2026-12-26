// Keep each contributor together while letting long shared credits wrap.
export function LaureateName({ name }) {
  if (!/[、,]/.test(name)) return name;
  return (
    <span className="shared-credit">
      {name.split(/(?<=[、,])/).map((part, i) => (
        <span key={i}>{part.trimStart()}</span>
      ))}
    </span>
  );
}
