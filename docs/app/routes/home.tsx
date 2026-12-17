import type { ArdoMetaFunction } from "ardo/runtime";

import {
  MonoActions,
  MonoInterlude,
  MonoProductPage,
  type MonoProductPageProps,
} from "ferramenta-family/monografie";
import { opening, speed } from "ferramenta-family/photography/ferrocat";
import { displayName, WORKSHOP } from "ferramenta-family/registry";

import { ferrocat } from "../components/home-data";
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

const installation = {
  label: "Installation",
  bridge: "Your Rust tooling and your CI each start with one command.",
  title: "Start with one catalog.",
  tone: "graphite",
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
