import { LeafContext, LEAF_KEY, initialLeaf, markURL } from "../hooks/useLeaf";
import { useEffect, useState } from "react";

export function LeafProvider({ children }) {
  const [color, updateColor] = useState(initialLeaf);
  const [changes, setChanges] = useState(0);
  function setColor(next) {
    if (next !== color) setChanges(n => n + 1);
    updateColor(next);
  }
  const [temporary, setTemporary] = useState(false);
  const url = markURL(color);

  useEffect(() => {
    const icon = document.querySelector('link[rel="icon"]');
    if (icon) icon.href = url;
    try {
      localStorage.setItem(LEAF_KEY, color);
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }, [color, url]);

  return (
    <LeafContext.Provider value={{ color, setColor, changes, temporary, url }}>
      {children}
    </LeafContext.Provider>
  );
}
