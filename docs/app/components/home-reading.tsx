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
  return (
    <MonoChapter
      id="catalogs"
      label="Gettext PO"
      bridge="The update shows the German team which line is new; the entry has to say what it means."
      title="What does “Pay now” mean here?"
      align="end"
      lead="A translator sees two words. Are they a button label, a heading or a reminder? A PO entry can carry the details that make the wording clear."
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
      label="Release audit"
      bridge="Before a release, the question is no longer which wording to keep but whether any is missing."
      title="Catch the empty slot."
      photo={{ ...audit, position: "left" }}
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
