import { domains } from "../data/domains";

export function Atlas({ domain }) {
  const i = domains.indexOf(domain);
  return <span aria-hidden="true" className="atlas-art" style={{
    backgroundPosition: (i % 4 * 100 / 3) + "% " + (i >= 4 ? 100 : 0) + "%"
  }} />;
}
