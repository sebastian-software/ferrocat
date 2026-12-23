import {
  MonoCapabilityGrid,
  type MonoCapabilityItem,
  MonoChapter,
  MonoSpread,
} from "ferramenta-family/monografie";
import { audit, change, edit, plural } from "ferramenta-family/photography/ferrocat";

import { AuditSpecimen } from "./audit-specimen";
import { ReviewSpecimen, UpdateSpecimen } from "./catalog-specimens";
import { CatalogWorkbench } from "./catalog-workbench";
import { samples } from "./home-data";

/* The homepage's catalog chapters: the update, the overview, the workbench,
   human review and the release audit. */

export function Explainer() {
  return (
    <MonoChapter
      id="overview"
      label="Catalog updates"
      title="The cart changed. What needs translating?"
      photo={{ ...change, position: "right" }}
      lead={
        <>
          <p>
            A translation catalog pairs each message in your app with its wording in another
            language. The code keeps changing after the translators have finished, and they need to
            know which lines to revisit and which of their work still stands.
          </p>
          <p>
            Ferrocat updates the catalog from the messages your extraction tool reports. It matches
            entries by their exact text and context, without fuzzy guessing, so a translation
            carries over only when its message is still the same.
          </p>
        </>
      }
    >
      <UpdateSpecimen />
    </MonoChapter>
  );
}

const capabilities: readonly MonoCapabilityItem[] = [
  {
    tag: "FCL2",
    title: "One message, one line",
    summary:
      "Change a translation and one line changes in Git. Untouched entries stay byte-identical, in a stable order.",
    meta: "See the diff",
    href: "#storage",
  },
  {
    tag: "Gettext PO",
    title: "Your PO files keep working",
    summary:
      "Contexts, translator notes, flags and source references survive every update. Convert to FCL2 and back when you choose.",
    meta: "Compare the formats",
    href: "#catalogs",
  },
  {
    tag: "ICU MessageFormat",
    title: "Broken plurals get caught",
    summary:
      "Compare arguments, plural branches, formatters and tags between the source and its translation.",
    meta: "Try a broken one",
    href: "#messages",
  },
  {
    tag: "AI provenance",
    title: "Know what a person changed",
    summary:
      "A fingerprint on each machine translation shows when a reviewer has edited it, before the next run touches it.",
    meta: "Follow a correction",
    href: "#review",
  },
  {
    tag: "Release audit",
    title: "A gap fails the build",
    summary:
      "One command checks every language for missing, empty, stale and structurally broken translations.",
    meta: "Run the audit",
    href: "#audit",
  },
  {
    tag: "Runtime",
    title: "Ship a lookup, not a parser",
    summary:
      "Compile each language to a JSON map with stable keys, visible fallbacks and a list of what is missing.",
    meta: "See the artifact",
    href: "#runtime",
  },
];

export function Capabilities() {
  return (
    <MonoChapter
      id="capabilities"
      label="Capabilities"
      title="One engine from the first string to the release."
      tone="steel"
      lead={
        <p>
          Your extraction tool finds the messages and your team translates them. Ferrocat takes care
          of the files that travel between the two.
        </p>
      }
    >
      <MonoCapabilityGrid items={capabilities} label="Ferrocat capabilities" />
    </MonoChapter>
  );
}

export function Formats() {
  return (
    <MonoChapter
      id="formats"
      label="Formats"
      title="One checkout, from PO to the app."
      photo={{ ...plural, position: "left" }}
      lead={
        <>
          <p>
            PO is the format translators and their tools already know. FCL2, short for Ferrocat
            Catalog Lines, holds the same entries with one message per line, so Git can show a
            change where it happened. Both can carry ICU messages, which keep every plural form in
            one place.
          </p>
          <p>
            Follow the same few messages through each step. Every file below is Ferrocat’s output.
          </p>
        </>
      }
    >
      <CatalogWorkbench />
    </MonoChapter>
  );
}

export function Review() {
  const { machine, corrected } = samples.review;
  return (
    <MonoChapter
      id="review"
      label="Human review"
      title="Keep the reviewer’s wording."
      photo={{ ...edit, position: "right" }}
      lead={
        <>
          <p>
            A model translates the checkout button as “{machine}”. A reviewer changes it to “
            {corrected}”. When the next batch of machine translations arrives, your script has to
            know which entries a person changed, or it overwrites the correction.
          </p>
          <p>
            Ferrocat can store a fingerprint of each machine-written value. When the text no longer
            matches, someone has edited it, and your script can skip the entry or send it to a
            reviewer.
          </p>
        </>
      }
    >
      <ReviewSpecimen />
      <MonoSpread layout="balanced">
        <div>
          <h3>What the fingerprint proves</h3>
          <p>
            It shows that the text has changed since the machine wrote it. It is a change marker,
            not a security signature, and it cannot tell you who made the edit.
          </p>
        </div>
        <div>
          <h3>What stays your decision</h3>
          <p>
            Ferrocat doesn’t call a model or replace translations on its own. It reports which
            machine values are current and which were edited; your policy decides what gets
            translated again.
          </p>
        </div>
      </MonoSpread>
    </MonoChapter>
  );
}

export function Audit() {
  return (
    <MonoChapter
      id="audit"
      label="Release audit"
      title="Catch the empty slot before release."
      photo={{ ...audit, position: "left" }}
      lead={
        <>
          <p>
            A blank translation is hard to spot in a long file. So is an entry still marked fuzzy,
            or a plural that lost its placeholder. <code>ferrocat audit</code> checks every target
            catalog against the source and exits with status 1 when it finds an error, so the CI
            step fails while there’s still time to fix it.
          </p>
          <p>
            It only reports; it never edits a catalog. Install it with Cargo, or download the
            prebuilt binary for x86_64 Linux (musl) from the GitHub release.
          </p>
        </>
      }
    >
      <AuditSpecimen />
    </MonoChapter>
  );
}
