import { highlightCode } from "ardo/vite";
import { foundryTheme } from "ferramenta-family/syntax";

import audit from "../app/data/audit-sample.json" with { type: "json" };
import samples from "../app/data/home-samples.json" with { type: "json" };

/** Let Ardo tokenize a complete file before splitting its markup into numbered lines. */
async function lines(text, language) {
  const html = await highlightCode(text, language, { theme: foundryTheme });
  const code = html.split("<code>")[1]?.split("</code>")[0];
  if (!code || !code.includes("color:")) throw new Error(`Missing highlighting for ${language}`);
  const result = code.split("\n");
  if (result.some((line) => !line.startsWith('<span class="line">') || !line.endsWith("</span>"))) {
    throw new Error(`Unexpected Ardo line markup for ${language}`);
  }
  return result;
}

export async function highlightSamples() {
  const { update, storage, runtime, review, icu } = samples;
  const [fclHeader, ...fclEntries] = storage.fcl.trimEnd().split("\n");
  const inputs = {
    po: [
      update.before,
      update.after,
      ...storage.po.trimEnd().split("\n\n").slice(1),
      review.po,
      runtime.german,
      audit.source,
      ...audit.cases.map((entry) => entry.target),
    ],
    fcl: [
      update.fclBefore,
      update.fclAfter,
      review.before,
      review.after,
      review.next,
      ...fclEntries.map((entry) => `${fclHeader}\n${entry}`),
    ],
    "icu-message": [
      icu.source,
      ...icu.cases.map((entry) => entry.translation),
      ...update.extracted.map((entry) => entry.msgid),
    ],
    json: [runtime.artifact, ...audit.cases.map((entry) => entry.json)].map((value) =>
      JSON.stringify(value, null, 2),
    ),
    shellscript: audit.cases.map((entry) => entry.command),
  };
  const rendered = [];
  for (const [language, examples] of Object.entries(inputs)) {
    for (const text of new Set(examples)) {
      rendered.push({ language, text, lines: await lines(text, language) });
    }
  }
  return rendered;
}
