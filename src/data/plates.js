import { domains } from "./domains";

const colors = ["#f8f2e3","#eef2f6","#edf2eb","#f8eeeb","#f1eef5","#f7efe4","#e8f3f0","#1b2a6b"];

export function plateStyle(domain) {
  return { "--plate": colors[domains.indexOf(domain)] };
}
