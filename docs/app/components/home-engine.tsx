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

import { rustVersion } from "../data/site.json";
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
      lead={
        <>
          <p>
            When a model writes the first translations, the few that people correct are the ones
            worth protecting. A reviewer replaces the machine’s “{samples.review.machine}” on the
            German checkout button with “{samples.review.corrected}”. When the next batch of machine
            translations arrives, your script has to know which entries a person changed, or it
            overwrites the correction.
          </p>
          <p>
            Ferrocat can store a fingerprint of each machine-written value, with the model name and
            a confidence score if you have them. The fingerprint is a hash of the text: a change
            marker, not a security signature. It records no timestamp, so it doesn’t add churn to
            your merges. Machine translations still ship as they are until someone edits them.
          </p>
        </>
      }
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>Keep a fingerprint</h3>
          <p>
            Compare the two entries below. The German wording changes while the original fingerprint
            stays in place. PO stores it as a <code>#@ lock</code> comment, FCL as a{" "}
            <code>lock=</code> tag on the entry line.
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
      lead={
        <>
          <p>
            A PO file is written for translators. It carries notes, source references, review flags
            and obsolete entries, and your app needs none of them to show a button label. Loading
            the raw file means shipping all of that, plus a parser to read it.
          </p>
          <p>
            Ferrocat compiles the catalogs for one language into a JSON map: a short key for each
            message, the final ICU string as its value. Only active messages go in, and a final
            string that isn’t valid ICU stops the compile by default. Ferrocat stops at that file.
            Turning it into modules and loading it in the app is the job of your framework or of
            Palamedes.
          </p>
        </>
      }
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
          <p>
            Every extraction run and every release build reads and rewrites the catalog of each
            language. With two languages and a few hundred messages, nobody notices. With many
            languages, thousands of messages and a check on every pull request, the catalog step
            becomes part of the wait.
          </p>
          <p>
            Ferrocat reads PO files as bytes and moves entries from the old catalog into the new one
            instead of copying them. Here’s what reading and updating one German catalog of{" "}
            {speed.measured.messages.toLocaleString("en-US")} messages took on the test machine,
            next to other PO tools doing the same task. The notes beside the chart say exactly what
            was measured.
          </p>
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
            A plain merge of freshly extracted messages into the existing catalog, reading and
            writing both files, took {mergeTask.ferrocatMs.toFixed(1)} ms (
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
          <p>
            Your catalogs have passed through other tools, translation editors and the occasional
            hand edit. A tool you switch to has to read them the way those tools wrote them, and
            refuse the files that are actually broken.
          </p>
          <p>
            Ferrocat passes {conformance.assertions.toLocaleString("en-US")} checks across{" "}
            {spelled(conformance.cases)} cases adapted from the test suites of polib, pofile and
            Babel, the official ICU MessageFormat tests and FormatJS examples. Each case keeps a
            reference to its source. GNU gettext’s own tests are not part of the set yet; the suite
            starts with permissively licensed sources.
          </p>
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
      lead={
        <>
          <p>
            You probably already have a tool that extracts strings from your code, and a service or
            a team that translates them. Ferrocat doesn’t replace either of them.
          </p>
          <p>
            It takes care of the files that travel between the two: it updates the catalogs, checks
            them before a release and compiles what the app loads. Ferrocat is a Rust library and a
            command-line tool. This project ships no bindings for other languages, so pick the entry
            point below that matches your stack.
          </p>
        </>
      }
    >
      <MonoAsides>
        <MonoAside label="Rust" links={<Link to="/guide/getting-started">Start with Rust</Link>}>
          <p>
            Read, update and compile catalogs inside your own tooling. The <code>ferrocat</code>{" "}
            crate needs Rust {rustVersion} or newer. Without default features it keeps only the PO
            and ICU parsers.
          </p>
        </MonoAside>
        <MonoAside
          label="Continuous integration"
          links={<Link to="/reference/api-overview#audit-catalogs">Audit checks</Link>}
        >
          <p>
            Run <code>ferrocat audit</code> against the catalogs in a pull request before merging.
            Install it with Cargo, or download the prebuilt binary for x86_64 Linux (musl) from the
            GitHub release.
          </p>
        </MonoAside>
        <MonoAside label="TypeScript">
          <p>
            Palamedes, below, handles extraction, framework adapters and runtime loading for
            TypeScript apps and uses Ferrocat underneath through its own Node.js bridge. Ferrocat
            itself ships no JavaScript package.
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
