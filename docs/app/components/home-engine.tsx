import { ArdoLink as Link } from "ardo/runtime";
import {
  MonoApplications,
  MonoAside,
  MonoAsides,
  MonoChapter,
  MonoCredit,
  MonoProofs,
  MonoSpread,
} from "ferramenta-family/monografie";
import { edit } from "ferramenta-family/photography/ferrocat";
import { WORKSHOP } from "ferramenta-family/registry";

import { ReviewSpecimen, RuntimeSpecimen } from "./catalog-specimens";
import { ferrocat, registryNote, samples, spelled } from "./home-data";
import { SpeedComparison } from "./speed-comparison";

/* The homepage's engine chapters: review, runtime, speed, conformance and fit. */

const { conformance, speed } = samples;
function requireSpeedTask(id: "merge" | "parse") {
  const found = speed.tasks.find((entry) => entry.id === id);
  if (!found) throw new Error(`The speed data has no ${id} task.`);
  return found;
}
const parseTask = requireSpeedTask("parse");
const mergeTask = requireSpeedTask("merge");
const capitalized = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
const measuredOn = new Date(`${speed.measured.date}T00:00:00Z`).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function Review() {
  const note = registryNote("The correction matters");
  return (
    <MonoChapter
      id="review"
      label="Human review"
      bridge="Once the German wording is correct, the next question is who chose it."
      title="Keep the reviewer’s wording."
      photo={{ ...edit, position: "right" }}
      lead="A reviewer rewrites the German checkout button. When the next batch of machine translations arrives, how does your script know which wording to keep?"
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>Keep a fingerprint</h3>
          <p>
            When automation writes a value, Ferrocat can store its fingerprint alongside the model
            and confidence score. Compare the two entries below. The German wording changes while
            the original fingerprint stays in place.
          </p>
        </div>
        <div>
          <h3>{note.title}</h3>
          <p>
            A mismatch tells you the text has changed since the machine wrote it. Your policy can
            skip the entry or send it to a reviewer. The fingerprint alone cannot identify the
            editor.
          </p>
        </div>
      </MonoSpread>
      <ReviewSpecimen />
      <MonoCredit>
        <Link to="/reference/api-overview#machine-managed-value-metadata">
          Fingerprints and machine-translation metadata
        </Link>
      </MonoCredit>
    </MonoChapter>
  );
}

export function Runtime() {
  return (
    <MonoChapter
      id="runtime"
      label="Runtime"
      bridge="When the audit passes, the catalogs still have to reach the app."
      title="From translator notes to a fast lookup."
      lead="Compile the catalogs for each language into a JSON map. The app looks up the right string without parsing comments, file locations or review metadata."
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>A key for each context</h3>
          <p>
            “Open” can be a command on a button or a status on an order. Ferrocat derives a stable
            key from the message and its context so each use can have its own translation.
          </p>
        </div>
        <div>
          <h3>A fallback you can see</h3>
          <p>
            If German is missing, your fallback chain can supply English. The compiled artifact
            records the gap under <code>missing</code>, so you can still track the work that
            remains.
          </p>
        </div>
      </MonoSpread>
      <RuntimeSpecimen />
      <MonoCredit>
        <Link to="/reference/api-overview#compile-catalog-artifact">
          Runtime artifacts and fallback chains
        </Link>
      </MonoCredit>
    </MonoChapter>
  );
}

/** How the speed figures were measured, from the committed reports. */
function Conditions() {
  return (
    <>
      <h3>How this was measured</h3>
      <p>
        Recorded on {measuredOn} on an {speed.measured.machine}, with Ferrocat{" "}
        {speed.measured.ferrocat} (revision <code>{speed.measured.revision.slice(0, 7)}</code>).
      </p>
      <p>
        One German catalog of {speed.measured.messages.toLocaleString("en-US")} messages. Each
        figure compares median throughput from the same report.
      </p>
      <p>
        GNU msgmerge runs as its own process; the time it takes to start is subtracted. The tools do
        different amounts of checking and preserving, so read the task notes before you compare.
      </p>
    </>
  );
}

export function Speed() {
  return (
    <MonoChapter
      id="speed"
      label="Performance"
      bridge="Extraction, updates and compilation run again for every language."
      title="A catalog on every build."
      align="end"
      tone="graphite"
      lead={
        <>
          Each extraction and release repeats the work for every language. Here’s what reading and
          updating a German PO file with {speed.measured.messages.toLocaleString("en-US")} messages
          costs on the test machine.
        </>
      }
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>Read the bytes</h3>
          <p>
            The owned parser reads the file in {parseTask.ferrocatMs.toFixed(1)} ms (
            {parseTask.ferrocatMibPerSec.toLocaleString("en-US")} MiB/s). If the original buffer can
            stay in memory, the borrowed parser can reuse its contents and finishes in{" "}
            {speed.borrowedParse.ms.toFixed(1)} ms (
            {speed.borrowedParse.mibPerSec.toLocaleString("en-US")} MiB/s).
          </p>
        </div>
        <div>
          <h3>Reuse existing entries</h3>
          <p>
            Ferrocat moves messages from the old catalog into the new one, avoiding a copy. A plain
            merge took {mergeTask.ferrocatMs.toFixed(1)} ms (
            {mergeTask.ferrocatMibPerSec.toLocaleString("en-US")} MiB/s). Switch tasks to compare
            the same work across tools.
          </p>
        </div>
      </MonoSpread>

      <SpeedComparison
        after={
          <p>
            The published comparisons also cover pofile, pofile-ts and Babel, and a full update with
            ICU checks. <Link to="/performance/results">Every task and its conditions</Link>
          </p>
        }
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
      bridge="A fast read only helps when it finds the structure the other tools wrote."
      title="The awkward files count, too."
      lead={
        <>
          Ferrocat passes {conformance.assertions.toLocaleString("en-US")} checks across{" "}
          {spelled(conformance.cases)} cases adapted from five upstream suites. Each case keeps a
          reference to its source.
        </>
      }
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>Read what the tools wrote</h3>
          <p>
            A file can start with a byte-order mark, split a value across lines or contain escaped
            quotes. The fixtures check that Ferrocat reads the expected structure.
          </p>
        </div>
        <div>
          <h3>Reject malformed input</h3>
          <p>
            {capitalized(spelled(conformance.expectedReject))} cases expect an error. Accepting any
            of them would fail the suite just as surely as dropping a valid translation.
          </p>
        </div>
      </MonoSpread>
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

export function Fit() {
  return (
    <MonoChapter
      id="fit"
      label="Integration"
      bridge="Those files come from other tools, and Ferrocat is built to work beside them."
      title="Where Ferrocat fits."
      align="end"
      lead="Keep the tools you use to extract strings and translate them. Ferrocat takes care of the files that travel between your codebase and your translators."
    >
      <MonoAsides>
        <MonoAside label="Rust" links={<Link to="/guide/getting-started">Start with Rust</Link>}>
          <p>
            Read, update and compile catalogs inside your own tooling. Start with the PO file for
            one language.
          </p>
        </MonoAside>
        <MonoAside
          label="Continuous integration"
          links={<Link to="/reference/api-overview#audit-catalogs">Audit checks</Link>}
        >
          <p>
            Run the CLI against the catalogs in a pull request before merging. A nonzero exit status
            fails the step.
          </p>
        </MonoAside>
        <MonoAside label="TypeScript">
          <p>
            Use the integration below to work with catalogs from TypeScript. Ferrocat itself ships
            as a Rust library and a CLI.
          </p>
        </MonoAside>
      </MonoAsides>
      <MonoApplications engine="ferrocat" />
      <MonoCredit>
        {ferrocat.proof} Ferrocat continues pofile-ts, its archived TypeScript predecessor. Made by{" "}
        {WORKSHOP.name} in {WORKSHOP.place}.
      </MonoCredit>
    </MonoChapter>
  );
}
