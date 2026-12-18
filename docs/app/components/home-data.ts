import { family } from "ferramenta-family/registry";

/* Everything the homepage shows comes from generated files: home-samples.json
   (scripts/render-home-samples.mjs) and audit-sample.json
   (scripts/render-audit-sample.mjs). Neither is edited by hand. */
import samples from "../data/home-samples.json";

export { default as audit } from "../data/audit-sample.json";
export { samples };

/** One measured speed task from the committed benchmark reports. */
export function speedTask(id: "merge" | "parse") {
  const found = samples.speed.tasks.find((entry) => entry.id === id);
  if (!found) throw new Error(`The speed data has no ${id} task.`);
  return found;
}

const member = family.find((entry) => entry.name === "ferrocat");
if (!member) throw new Error("Ferrocat is missing from the family registry.");
export const ferrocat = member;

/** A registry note by its title. */
export function registryNote(title: string) {
  const note = ferrocat.editorial?.notes.find((entry) => entry.title === title);
  if (!note) throw new Error(`The registry has no Ferrocat note "${title}".`);
  return note;
}

const NUMBERS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
/** Small counts in words, as the reading text writes them. */
export const spelled = (count: number) => NUMBERS[count] ?? count.toLocaleString("en-US");
