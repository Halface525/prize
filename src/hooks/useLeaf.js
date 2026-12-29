import { createContext, useContext } from "react";
import artwork from "../../public/mark.svg?raw";

export const DEFAULT_LEAF = "#39836B";
export const LEAF_PATH = "M126 173 C124 135 133 120 164 110 C168 146 155 164 126 173Z";
export const LEAF_KEY = "halface-prize-leaf";
export const LeafContext = createContext(null);
export const useLeaf = () => useContext(LeafContext);

export function parseColor(value) {
  const match = /^#?([a-f0-9]{6})$/i.exec(value?.trim());
  return match ? "#" + match[1].toUpperCase() : null;
}

export function initialLeaf() {
  try {
    return parseColor(localStorage.getItem(LEAF_KEY)) || DEFAULT_LEAF;
  } catch {
    return DEFAULT_LEAF;
  }
}

// Only substitute validated hex values into the master artwork.
export function markURL(color, withLeaf = true) {
  const svg = artwork.replace(DEFAULT_LEAF, withLeaf ? parseColor(color) || DEFAULT_LEAF : "none");
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
