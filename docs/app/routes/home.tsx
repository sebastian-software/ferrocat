import type { ArdoMetaFunction } from "ardo/runtime";

import {
  MonoActions,
  MonoProductPage,
  type MonoProductPageProps,
} from "ferramenta-family/monografie";
import { opening } from "ferramenta-family/photography/ferrocat";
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
  label: "10 / Installation",
  title: "Start with one catalog.",
  tone: "graphite",
  lead: (
    <span id="start">
      Run an audit on the files you already ship, or build catalog updates into your Rust tooling.
      Both options work with gettext PO, ICU PO and Ferrocat Catalog Lines.
    </span>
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
        subtitle: "Your translations, ready to ship.",
        pitch: (
          <>
            Change the checkout screen in English. Which translations need another look? Ferrocat
            updates your catalogs, flags missing words and helps reviewers spot human edits before
            the next machine translation run.{" "}
            <a href="#overview">Follow a checkout change&nbsp;↓</a>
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
      <Speed />
      <Conformance />
      <Fit />
    </MonoProductPage>
  );
}
