import { useLeaf } from "../hooks/useLeaf";

export function LeafArrow({ children = "↗", reverse = false }) {
  const { color } = useLeaf();
  return (
    <span className={"leaf-arrow" + (reverse ? " reverse" : "")} aria-hidden="true">
      <span className="arrow-glyph">{children}</span>
      <svg className="arrow-leaf" viewBox="120 104 50 75" width="16" height="23">
        <path d="M126 173 C124 135 133 120 164 110 C168 146 155 164 126 173Z"
          fill={color} stroke="currentColor" strokeOpacity=".55" strokeWidth="2" />
      </svg>
    </span>
  );
}
