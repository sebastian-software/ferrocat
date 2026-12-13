import { ArdoLink as Link } from "ardo/runtime";
import { MonoChapter, MonoCredit, MonoSpread } from "ferramenta-family/monografie";
import { audit, change, plural } from "ferramenta-family/photography/ferrocat";

import { AuditSpecimen } from "./audit-specimen";
import { IcuSpecimen, StorageSpecimen, UpdateSpecimen } from "./catalog-specimens";
import { registryNote } from "./home-data";

export function Explainer() {
  return (
    <MonoChapter
      id="overview"
      label="01 / Catalog updates"
      title="The cart changed. What needs translating?"
      photo={{ ...change, position: "right" }}
      tone="sheet"
      lead="A translation catalog pairs each message in your app with its wording in another language. When checkout changes, the German team needs to know exactly which lines to revisit."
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
  const note = registryNote("One translation, one line");
  return (
    <MonoChapter
      id="catalogs"
      label="02 / Storage"
      title="A file for translators. A clean diff for Git."
      lead="Switch between two views of the same German catalog. The message, its context and the note to the translator travel together."
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>Gettext PO</h3>
          <p>
            Keep PO when your translation service expects it. A single entry has room for a source
            location, a comment and both versions of the text. Classic PO uses gettext plural rules.
            ICU PO carries ICU MessageFormat.
          </p>
        </div>
        <div>
          <h3>Ferrocat Catalog Lines</h3>
          <p>{note.body}</p>
        </div>
      </MonoSpread>
      <StorageSpecimen />
      <MonoCredit>
        <Link to="/guide/catalog-modes">How to choose a catalog mode</Link>
      </MonoCredit>
    </MonoChapter>
  );
}

export function Messages() {
  return (
    <MonoChapter
      id="messages"
      label="03 / ICU MessageFormat"
      title="One item. Three items."
      photo={{ ...plural, position: "left" }}
      tone="sheet"
      lead="The app supplies a number. The message supplies the words around it. A single ICU message holds the different forms, and the runtime picks the one that fits."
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
            Pick a German version below. Ferrocat parses both messages and compares their arguments,
            plural forms, choices, formatting styles and markup. Each finding points to a specific
            mismatch.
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
      label="05 / Release audit"
      title="Catch the empty slot."
      photo={{ ...audit, position: "left" }}
      tone="sheet"
      lead="A blank translation is hard to spot in a long file. Give the CLI your source and target catalogs and it can stop the build while there’s still time to fix the gap."
    >
      <MonoSpread layout="balanced">
        <div>
          <h3>For the reviewer</h3>
          <p>
            Read the report by language and message. Look for missing or empty translations, entries
            still marked for review and ICU messages that fail to parse or disagree with the source.
          </p>
        </div>
        <div>
          <h3>For the build</h3>
          <p>
            Switch between the two files below and watch the exit status. A nonzero result fails the
            CI step. Use the JSON report and stable diagnostic codes to route individual findings to
            your tools.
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
