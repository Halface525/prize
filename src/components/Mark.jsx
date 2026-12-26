import { useLeaf } from "../hooks/useLeaf";

export function Mark({ size = 30, className = "" }) {
  const { url } = useLeaf();
  return (
    <img
      src={url}
      width={size}
      height={size}
      alt=""
      className={className}
    />
  );
}
