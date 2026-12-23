import type { ArdoMetaFunction } from "ardo/runtime";

import {
  MonoActions,
  MonoHeroInstall,
  MonoInterlude,
  MonoProductPage,
  type MonoProductPageProps,
} from "ferramenta-family/monografie";
import { banner, opening, speed } from "ferramenta-family/photography/ferrocat";
import { displayName } from "ferramenta-family/registry";

import { ferrocat, samples, speedTask } from "../components/home-data";
import { Conformance, Finale, Fit, Speed } from "../components/home-engine";
import { Audit, Capabilities, Explainer, Formats, Review } from "../components/home-reading";
import { rustVersion, version } from "../data/site.json";

// oxlint-disable-next-line react/only-export-components -- Ardo reads route metadata.
export const meta: ArdoMetaFunction = () => [
  { title: "Ferrocat — The translation catalog engine for Git and AI" },
  {
    name: "description",
    content:
      "A Rust engine for translation catalogs in Gettext PO, ICU MessageFormat and line-based FCL2: merge them fast, keep Git diffs small, detect human edits to machine translations and audit every release.",
  },
];
// oxlint-disable-next-line react/only-export-components -- Ardo reads the route layout.
export const handle = { layout: "bare" };

const releaseLine = version.split(".").slice(0, 2).join(".");

/* The opening figures, each from the generated homepage data and proven in its chapter.
   The family keys figures by chapter, so each chapter gives one. */
const { conformance, storage } = samples;
const merge = speedTask("merge");
const msgmerge = merge.rows.find((row) => row.id === "msgmerge");
if (!msgmerge) throw new Error("The speed data has no GNU msgmerge merge row.");
const messages = samples.speed.measured.messages.toLocaleString("en-US");
const mergeTime = `${merge.ferrocatMs.toFixed(1)} ms`;
const msgmergeRatio = `${String(Math.round(msgmerge.ratio))}×`;
/* One line per message after the FCL2 header. */
const linesPerMessage = (storage.fcl.trimEnd().split("\n").length - 1) / storage.messages;
const figures = [
  {
    value: mergeTime,
    label: `to merge new strings into a catalog of ${messages} messages; GNU msgmerge takes ${String(Math.round(msgmerge.ms))} ms`,
    href: "#speed",
  },
  {
    value: conformance.assertions.toLocaleString("en-US"),
    label: `conformance checks passed in ${String(conformance.cases)} cases from polib, pofile, Babel, ICU and FormatJS`,
    href: "#conformance",
  },
  {
    value: `${String(linesPerMessage)} line`,
    label: "per message in FCL2, so a changed translation is a one-line diff",
    href: "#storage",
  },
];

const installation = {
  label: "Installation",
  title: "Start with one catalog.",
  lead: (
    <>
      <p id="start">
        The first step needs no change to your code. Install the CLI and run{" "}
        <code>ferrocat audit</code> against the PO files you already ship, with your source language
        and one target language.
      </p>
      <p>
        To update or compile catalogs, add the <code>ferrocat</code> crate to your Rust tooling and
        start with the catalog for one language. The getting-started guide shows the first calls and
        where to go from there.
      </p>
    </>
  ),
  commands: [
    {
      value: "cli",
      label: "CLI",
      command: "cargo install ferrocat-cli",
      note: "Run ferrocat --help to see the available commands.",
    },
    {
      value: "rust",
      label: "Rust",
      command: "cargo add ferrocat",
      note: `Requires Rust ${rustVersion} or newer.`,
    },
  ],
} satisfies MonoProductPageProps["install"];

export default function HomePage() {
  return (
    <MonoProductPage
      hero={{
        product: "ferrocat",
        photo: opening,
        banner,
        figures,
        instrumentLabel: opening.alt,
        kicker: `${ferrocat.what} · ${releaseLine} · Rust and CLI`,
        title: displayName(ferrocat),
        subtitle: "The translation catalog engine for Git and AI.",
        pitch: (
          <>
            <p>
              Native Rust for Gettext PO, ICU MessageFormat and line-based FCL2. It merges new
              strings {msgmergeRatio} faster than GNU msgmerge in our benchmark, and shows when a
              reviewer has edited a machine translation.
            </p>
            <MonoHeroInstall
              commands={installation.commands.map(({ value, label, command }) => ({
                id: value,
                label,
                command,
              }))}
            />
          </>
        ),
      }}
      guide="/guide/getting-started"
      install={installation}
      finale={<Finale />}
      links={
        <MonoActions>
          <a href="/reference/api-overview#audit-catalogs">Audit your catalogs</a>
          <a href="/guide/getting-started">Start with Rust</a>
          <a href="https://docs.rs/ferrocat">API reference</a>
          <a href={ferrocat.repo}>GitHub&nbsp;↗</a>
        </MonoActions>
      }
    >
      <Explainer />
      <Capabilities />
      <MonoInterlude {...speed} />
      <Speed />
      <Conformance />
      <Fit />
      <Formats />
      <Review />
      <Audit />
    </MonoProductPage>
  );
}
