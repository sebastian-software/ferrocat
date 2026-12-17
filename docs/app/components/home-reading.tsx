import { ArdoLink as Link } from "ardo/runtime";
import { MonoChapter, MonoCredit, MonoSpread } from "ferramenta-family/monografie";
import { audit, change, plural } from "ferramenta-family/photography/ferrocat";

import { AuditSpecimen } from "./audit-specimen";
import { IcuSpecimen, StorageSpecimen, UpdateSpecimen } from "./catalog-specimens";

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
            language. The code keeps changing after the translators have finished: a button gets new
            words, a line disappears, the cart starts to show a count. When checkout changes, the
            German team needs to know exactly which lines to revisit, and which of their work still
            stands.
          </p>
          <p>
            Ferrocat updates the catalog from the messages your extraction tool reports. It matches
            entries by their exact text and context, without fuzzy guessing, so a translation
            carries over only when its message is still the same. It doesn’t extract strings or
            translate them. Below, the checkout code gains one message and loses another.
          </p>
        </>
      }
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>One new message</h3>
          <p>
            Checkout now shows the number of items in the cart. Your extraction tool supplies the
            current messages. Ferrocat adds the new one with an empty translation and a pointer to
            the source file.
          </p>
        </div>
        <div>
          <h3>Two translations kept</h3>
          <p>
            “Pay now” and the greeting still match, so their German translations carry over.
            “Continue shopping” has disappeared. Ferrocat dates the old entry and marks it obsolete,
            keeping its wording on file.
          </p>
        </div>
      </MonoSpread>
      <UpdateSpecimen />
    </MonoChapter>
  );
}

export function Catalogs() {
  return (
    <MonoChapter
      id="catalogs"
      label="Gettext PO"
      bridge="The update shows the German team which line is new; the entry has to say what it means."
      title="What does “Pay now” mean here?"
      align="end"
      lead={
        <>
          <p>
            A translator sees two words, often in a long file and far from the screen they belong
            to. Are they a button label, a heading or a reminder in an email? Without context, a
            good translator can still choose the wrong wording.
          </p>
          <p>
            Gettext PO has room for that context. Notes, source references and a context field
            travel with each entry, in a plain-text format that many translation tools already read.
            Ferrocat keeps them intact through every update: the developer’s notes and source
            references come fresh from the extractor, while the translator’s own comments and flags
            stay with their entry.
          </p>
        </>
      }
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>Give the translator context</h3>
          <p>
            The developer’s note says “Primary checkout button”. The source reference points to the
            exact component. A context field lets the same English words take different translations
            elsewhere.
          </p>
        </div>
        <div>
          <h3>Read the pair</h3>
          <p>
            Look for <code>msgid</code> to find the original text and <code>msgstr</code> to see
            what German readers will get. Try the greeting and the cart to see how placeholders
            travel between languages.
          </p>
        </div>
      </MonoSpread>
      <StorageSpecimen />
      <MonoCredit>
        For automated updates, Ferrocat Catalog Lines (FCL) stores one record per line.{" "}
        <Link to="/guide/catalog-modes">Compare storage formats</Link>
      </MonoCredit>
    </MonoChapter>
  );
}

export function Messages() {
  return (
    <MonoChapter
      id="messages"
      label="ICU MessageFormat"
      bridge="The cart line carries a number, and the words around it have to agree with it."
      title="One item. Three items."
      photo={{ ...plural, position: "left" }}
      lead={
        <>
          <p>
            The cart shows a number, and the words around it have to agree with it: one item, three
            items. Other languages have their own plural rules, and some have more than two forms.
            ICU MessageFormat keeps every form in one message, and the runtime picks the one that
            fits the number.
          </p>
          <p>
            That message is now a small piece of code that a translator edits. Ferrocat parses the
            source and the translation and compares their structure: arguments, plural and select
            branches, formatters and rich-text tags. It reports each difference and leaves the fix
            to a person. Ferrocat reads MessageFormat 1; MessageFormat 2 is not a near-term target.
          </p>
        </>
      }
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>What stays the same?</h3>
          <p>
            The word for “item” changes with the language. The name <code>{"{count}"}</code>{" "}
            connects the text to a value in your code. Translating that name breaks the connection.
          </p>
        </div>
        <div>
          <h3>Try a broken translation</h3>
          <p>
            Pick a German version below. A translation that keeps the structure produces no
            findings. A broken one produces an error for each mismatch, with a stable code a script
            can act on.
          </p>
        </div>
      </MonoSpread>
      <IcuSpecimen />
    </MonoChapter>
  );
}

export function Audit() {
  return (
    <MonoChapter
      id="audit"
      label="Release audit"
      bridge="Before a release, the question is no longer which wording to keep but whether any is missing."
      title="Catch the empty slot."
      photo={{ ...audit, position: "left" }}
      lead={
        <>
          <p>
            A blank translation is hard to spot in a long file. So is an entry still marked fuzzy,
            or a plural message whose translation lost its placeholder. Read by eye, these slip
            through review and reach the release.
          </p>
          <p>
            <code>ferrocat audit</code> reads your source catalog and the target catalogs and checks
            them for missing and empty translations, entries still waiting for review, stale
            messages and ICU errors. It exits with status 1 when it finds an error, so the CI step
            fails while there’s still time to fix the gap. It only reports; it never edits a
            catalog.
          </p>
        </>
      }
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>For the reviewer</h3>
          <p>
            The text report lists findings by language and message, each with a severity: an error
            for a missing translation, a warning for a translation the source no longer has, a note
            for an obsolete entry.
          </p>
        </div>
        <div>
          <h3>For the build</h3>
          <p>
            Switch between the two files below and watch the exit status. Ask for JSON to get the
            full report, and use the stable diagnostic codes to route individual findings to your
            tools. Status 2 means the audit itself failed, for example on a file it could not parse.
          </p>
        </div>
      </MonoSpread>
      <AuditSpecimen />
      <MonoCredit>
        <Link to="/reference/api-overview#audit-catalogs">Audit checks and report formats</Link>
      </MonoCredit>
    </MonoChapter>
  );
}
