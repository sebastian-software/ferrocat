import { ArdoLink as Link } from "ardo/runtime";
import {
  MonoChapter,
  MonoCredit,
  MonoEcosystemFinale,
  type MonoLayerItem,
  MonoLayerStack,
  MonoPhotograph,
  MonoProofs,
  MonoSpread,
} from "ferramenta-family/monografie";
import { opening } from "ferramenta-family/photography/ferrocat";
import { WORKSHOP } from "ferramenta-family/registry";

import { ferrocat, samples, speedTask, spelled } from "./home-data";
import { SpeedComparison } from "./speed-comparison";

/* The homepage's engine chapters: speed, conformance, the layers and the family. */

const { conformance, speed } = samples;
const parseTask = speedTask("parse");
const mergeTask = speedTask("merge");
const updateTask = speedTask("update");
const messages = speed.measured.messages.toLocaleString("en-US");
const capitalized = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
const measuredOn = new Date(`${speed.measured.date}T00:00:00Z`).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** How the speed figures were measured, from the committed reports. */
function Conditions() {
  return (
    <>
      <p>
        Recorded on {measuredOn} on an {speed.measured.machine}, with Ferrocat{" "}
        {speed.measured.ferrocat} (revision <code>{speed.measured.revision.slice(0, 7)}</code>).
        Every tool worked on the same German catalog of {messages} messages. Each ratio compares
        median throughput within one benchmark report.
      </p>
      <h4>Add new strings</h4>
      <p>
        A plain merge of freshly extracted messages into the existing catalog, reading and writing
        both files.
      </p>
      <h4>Full update</h4>
      <p>
        Ferrocat also analyzes ICU structure and tracks placeholders here; the other tools run their
        own update. The results page quotes{" "}
        {speed.catalogOrderUpdateMibPerSec.toLocaleString("en-US")} MiB/s for Ferrocat from a
        separate report of the same day. This chart uses the{" "}
        {updateTask.ferrocatMibPerSec.toLocaleString("en-US")} MiB/s from the report that measured
        the other tools as well.
      </p>
      <h4>Read a catalog</h4>
      <p>
        Ferrocat’s owned parser, at {parseTask.ferrocatMs.toFixed(1)} ms. If the original buffer can
        stay in memory, the borrowed parser finishes in {speed.borrowedParse.ms.toFixed(1)} ms (
        {speed.borrowedParse.mibPerSec.toLocaleString("en-US")} MiB/s).
      </p>
      <h4>What to keep in mind</h4>
      <p>
        GNU msgmerge runs as its own process, and the time it takes to start is subtracted. The
        tools do different amounts of checking and preserving, so these figures describe this
        catalog and these tasks, not your whole build.
      </p>
    </>
  );
}

export function Speed() {
  return (
    <MonoChapter
      id="speed"
      label="Performance"
      title={`${messages} messages, updated in milliseconds.`}
      lead={
        <p>
          Every extraction run and every release build rewrites the catalog of each language. With
          many languages and a check on every pull request, that step becomes part of the wait.
          Ferrocat scans PO files as bytes and moves entries into the new catalog instead of copying
          them: adding new strings took {mergeTask.ferrocatMs.toFixed(1)} ms.
        </p>
      }
    >
      <SpeedComparison
        report={<Link to="/performance/results">Every task and its conditions</Link>}
        conditions={<Conditions />}
      />
    </MonoChapter>
  );
}

const SUITES: Record<string, string> = {
  "po-polib": "polib, the Python PO library",
  "po-pofile": "pofile, the JavaScript PO library",
  "po-babel": "Babel, Python’s i18n toolkit",
  "icu-official": "ICU, the official MessageFormat tests",
  "icu-ecosystem": "FormatJS message syntax",
};

export function Conformance() {
  const order = ["po-polib", "po-pofile", "po-babel", "icu-official", "icu-ecosystem"];
  const suites = [...conformance.suites].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  return (
    <MonoChapter
      id="conformance"
      label="Conformance"
      title="The awkward files count, too."
      tone="steel"
      lead={
        <>
          <p>
            Your catalogs have passed through other tools, translation editors and the occasional
            hand edit. Ferrocat has to read them the way those tools wrote them, and refuse the
            files that are actually broken.
          </p>
          <p>
            It passes {conformance.assertions.toLocaleString("en-US")} checks across{" "}
            {spelled(conformance.cases)} cases adapted from the tests of the projects below.{" "}
            {capitalized(spelled(conformance.expectedReject))} of the cases expect an error;
            accepting any of them would fail the suite. GNU gettext’s own tests are not part of the
            set yet, because it starts with permissively licensed sources.
          </p>
        </>
      }
    >
      <MonoProofs
        items={suites.map((suite) => ({
          label: SUITES[suite.id] ?? suite.id,
          value: `${String(suite.assertions)} / ${String(suite.assertions)}`,
        }))}
      />
      <MonoCredit>
        Source-attributed conformance fixtures, counted by the repository’s conformance harness.{" "}
        <Link to="/quality/conformance">Sources, licenses and scope</Link>
      </MonoCredit>
    </MonoChapter>
  );
}

const layers: readonly MonoLayerItem[] = [
  {
    code: "L1",
    role: "Parsers",
    title: "Gettext PO and ICU MessageFormat",
    metric: String(conformance.assertions),
    status: "conformance checks passed",
    chips: ["Owned and borrowed PO parsing", "Byte-oriented scanning", "ICU MessageFormat 1"],
    tone: "core",
  },
  {
    code: "L2",
    role: "Catalog workflows",
    title: "Merge, update and validate",
    metric: `${mergeTask.ferrocatMs.toFixed(1)} ms`,
    status: `to merge ${messages} messages`,
    chips: [
      "Exact identity, no fuzzy guessing",
      "Three-way merges that respect deletions",
      "Audit, coverage and review reports",
    ],
    tone: "standard",
  },
  {
    code: "L3",
    role: "Storage and provenance",
    title: "FCL2 and machine-translation fingerprints",
    metric: "1 line",
    status: "per message",
    chips: ["Stable CLDR order", "lock and ai metadata", "PO and FCL2 conversion"],
    tone: "optional",
  },
  {
    code: "L4",
    role: "Integrations",
    title: "Rust, the command line and Palamedes",
    metric: "3",
    status: "ways to use it",
    chips: ["ferrocat crate", "ferrocat audit for CI", "TypeScript through Palamedes"],
    tone: "ecosystem",
  },
];

export function Fit() {
  return (
    <MonoChapter
      id="fit"
      label="Architecture"
      title="Stop at the parsers, or use the whole engine."
      lead={
        <p>
          Each layer builds on the one above it. The <code>ferrocat</code> crate brings all of them
          by default; without its default features it keeps only the PO and ICU parsers, a low-level
          merge and serialization.
        </p>
      }
    >
      <MonoLayerStack
        label="Ferrocat’s layers"
        layers={layers}
        footerText="Ferrocat ships no JavaScript package. TypeScript apps use it through Palamedes, which handles extraction, framework adapters and runtime loading over its own Node.js bridge."
        footerActions={
          <>
            <Link to="/guide/palamedes">Ferrocat and Palamedes</Link>
            <Link to="/architecture/adr">Architecture decisions</Link>
          </>
        }
      />
    </MonoChapter>
  );
}

/** The projects Ferrocat builds on and is tested against. */
function Provenance() {
  return (
    <MonoSpread layout="balanced">
      <div>
        <h3>Built on open formats</h3>
        <p>
          Ferrocat reads and writes the PO format of{" "}
          <a href="https://www.gnu.org/software/gettext/">GNU gettext</a> and parses the messages of{" "}
          <a href="https://unicode-org.github.io/icu/userguide/format_parse/messages/">
            ICU MessageFormat
          </a>
          . It is an independent implementation in Rust, licensed under MIT or Apache-2.0.
        </p>
        <p>
          Its conformance cases are adapted from{" "}
          <a href="https://github.com/izimobil/polib">polib</a> and{" "}
          <a href="https://github.com/rubenv/pofile">pofile</a> (MIT),{" "}
          <a href="https://github.com/python-babel/babel">Babel</a> (BSD-3-Clause), ICU and{" "}
          <a href="https://github.com/formatjs/formatjs">FormatJS</a>, and each case names its
          source. Ferrocat continues{" "}
          <a href="https://github.com/sebastian-software/pofile-ts">pofile-ts</a>, its archived
          TypeScript predecessor.
        </p>
      </div>
      <MonoPhotograph {...opening} placement="side" />
    </MonoSpread>
  );
}

export function Finale() {
  return (
    <MonoEcosystemFinale
      product="ferrocat"
      title="gettext gave software its catalogs. Ferrocat brings them to Git and AI."
      lead={
        <p>
          {ferrocat.audience} Made by {WORKSHOP.name} in {WORKSHOP.place}.
        </p>
      }
      provenance={<Provenance />}
      applicationsLead="Palamedes brings Ferrocat’s catalogs to TypeScript applications."
    />
  );
}
