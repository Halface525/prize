import { domains } from "../data/domains";

const colors = ["#faedc8","#e4edf6","#e2ede0","#f9e5e1","#eee8f5","#f9e5ce","#d9eee8","#1b2a6b"];

export function plateStyle(domain) {
  return { "--plate": colors[domains.indexOf(domain)] };
}

export function Atlas({ domain }) {
  const i = domains.indexOf(domain);
  return <span aria-hidden="true" className="atlas-art" style={{
    backgroundPosition: (i % 4 * 100 / 3) + "% " + (i >= 4 ? 100 : 0) + "%"
  }} />;
}
