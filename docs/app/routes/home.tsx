import type { ArdoMetaFunction } from "ardo/runtime";

import {
  MonoActions,
  MonoInterlude,
  MonoProductPage,
  type MonoProductPageProps,
} from "ferramenta-family/monografie";
import { banner, opening, speed } from "ferramenta-family/photography/ferrocat";
import { displayName, WORKSHOP } from "ferramenta-family/registry";

import { ferrocat, samples, speedTask } from "../components/home-data";
import { Conformance, Fit, Review, Runtime, Speed } from "../components/home-engine";
import { Audit, Catalogs, Explainer, Messages } from "../components/home-reading";
import { rustVersion, version } from "../data/site.json";

// oxlint-disable-next-line react/only-export-components -- Ardo reads route metadata.
export const meta: ArdoMetaFunction = () => [
  { title: "Ferrocat — Translation catalogs, ready to ship" },
  {
    name: "description",
    content:
      "A Rust engine for translation catalogs: update PO, ICU and FCL catalogs as the code changes, check every translation, keep human corrections visible and compile what your application loads.",
  },
];
// oxlint-disable-next-line react/only-export-components -- Ardo reads the route layout.
export const handle = { layout: "bare" };

const releaseLine = version.split(".").slice(0, 2).join(".");

/* The opening figures, each from the generated homepage data and proven in its chapter.
   The family keys figures by chapter, so each chapter gives one. */
const { conformance } = samples;
const merge = speedTask("merge");
const msgmerge = merge.rows.find((row) => row.id === "msgmerge");
if (!msgmerge) throw new Error("The speed data has no GNU msgmerge merge row.");
const messages = samples.speed.measured.messages.toLocaleString("en-US");
const figures = [
  {
    value: `${merge.ferrocatMs.toFixed(1)} ms`,
    label: `to merge new strings into a German catalog of ${messages} messages; GNU msgmerge takes ${msgmerge.ratio.toFixed(2)}× as long`,
    href: "#speed",
  },
  {
    value: conformance.assertions.toLocaleString("en-US"),
    label: `conformance checks passed in ${String(conformance.cases)} cases from polib, pofile, Babel, ICU and FormatJS`,
    href: "#conformance",
  },
];

const installation = {
  label: "Installation",
  bridge: "Your Rust tooling and your CI each start with one command.",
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
        subtitle: "Keep the words your team chose.",
        pitch: (
          <>
            Your translator found just the right words for the checkout button. Ferrocat can store a
            fingerprint of each machine translation. When a reviewer improves one, your next update
            can spot the edit and keep it. <a href="#review">Try the fingerprint check&nbsp;↓</a>
          </>
        ),
      }}
      guide="/guide/getting-started"
      install={installation}
      close={{
        line: "Change the code. Keep the words your team chose.",
        text: "The guides cover the first calls in Rust, the PO and FCL storage formats, runtime compilation and how Ferrocat works with Palamedes.",
      }}
      links={
        <MonoActions>
          <a href="/reference/api-overview#audit-catalogs">Audit your catalogs</a>
          <a href="/guide/getting-started">Start with Rust</a>
          <a href="https://docs.rs/ferrocat">API reference</a>
          <a href={ferrocat.repo}>GitHub&nbsp;↗</a>
          <a href={WORKSHOP.consulting}>Integration and support&nbsp;↗</a>
        </MonoActions>
      }
    >
      <Explainer />
      <Catalogs />
      <Messages />
      <Review />
      <Audit />
      <Runtime />
      <MonoInterlude {...speed} />
      <Speed />
      <Conformance />
      <Fit />
    </MonoProductPage>
  );
}
