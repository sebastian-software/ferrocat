import { useState } from "ardo/react";
import {
  MonoCaption,
  MonoCompare,
  MonoFacing,
  MonoProofs,
  MonoSegmented,
  MonoSheet,
  MonoWide,
} from "ferramenta-family/monografie";

import { FileLines, SampleCode } from "./file-lines";
import { samples, spelled } from "./home-data";
import "./catalog-specimens.css";

/* The files and reports come from the workspace's Ferrocat code through
   app/data/home-samples.json. */

const { update, storage, icu, review, runtime } = samples;

const plural = (count: number, one: string, many: string) =>
  `${spelled(count)} ${count === 1 ? one : many}`;

/** The German catalog before and after the update, switchable. */
function UpdatedCatalog() {
  const [state, setState] = useState<"after" | "before">("after");
  return (
    <MonoSheet
      label={state === "after" ? "The German catalog, updated" : "The German catalog, before"}
      meta="update_catalog()"
    >
      <div className="fc-sheet-toggle">
        <MonoSegmented
          label="Catalog state"
          value={state}
          options={[
            { value: "after", label: "After the update" },
            { value: "before", label: "Last release" },
          ]}
          onChange={(value) => {
            setState(value === "before" ? "before" : "after");
          }}
        />
      </div>
      <div aria-live="polite">
        <FileLines text={state === "after" ? update.after : update.before} />
      </div>
    </MonoSheet>
  );
}

/** The update: what the code says now, beside the German catalog before and after. */
export function UpdateSpecimen() {
  const { stats } = update;
  return (
    <MonoWide>
      <MonoFacing className="fc-facing" flow>
        <MonoSheet label="What the code says now" meta="SourceExtractedMessage">
          <ul className="fc-messages">
            {update.extracted.map((message) => (
              <li key={message.msgid}>
                <SampleCode text={message.msgid} />
                <small>
                  {message.msgctxt === null ? "" : `context “${message.msgctxt}”, `}
                  from {message.origin}
                </small>
              </li>
            ))}
          </ul>
        </MonoSheet>
        <UpdatedCatalog />
      </MonoFacing>
      <MonoCaption>
        Ferrocat adds {plural(stats.added, "message", "messages")} with an empty translation, keeps{" "}
        {plural(stats.unchanged, "message", "messages")} with
        {stats.unchanged === 1 ? " its" : " their"} translation, and marks{" "}
        {plural(stats.obsoleteMarked, "message", "messages")} the code no longer uses as obsolete
        and records the date.
      </MonoCaption>
    </MonoWide>
  );
}

const entries = storage.po.trimEnd().split("\n\n").slice(1);
const examples = [
  {
    value: "Pay now",
    label: "Checkout",
    note: "The context ties this translation to checkout. The note tells the translator where the words will appear.",
  },
  {
    value: "Hello {name}",
    label: "Greeting",
    note: "The greeting changes from Hello to Hallo. The app still supplies the same name.",
  },
  {
    value: "{count, plural,",
    label: "Cart",
    note: "The German translation keeps both plural branches. The app supplies the count at runtime.",
  },
];

export function StorageSpecimen() {
  const [selected, setSelected] = useState("Pay now");
  const example = examples.find((item) => item.value === selected);
  const entry = entries.find((text) => text.includes(`msgid "${selected}`));
  if (!example || entry === undefined) throw new Error("Missing PO example.");
  return (
    <MonoWide>
      <div className="fc-toggles">
        <MonoSegmented
          label="PO entry"
          value={selected}
          options={examples}
          onChange={setSelected}
        />
      </div>
      <MonoFacing className="fc-single">
        <MonoSheet label={example.label} meta="de.po">
          <div aria-live="polite">
            <FileLines text={entry} />
          </div>
        </MonoSheet>
      </MonoFacing>
      <MonoCaption>{example.note}</MonoCaption>
    </MonoWide>
  );
}

const icuCaption = (
  <>
    <code>compare_icu_messages()</code> checks each German translation against the structure of the
    English source.
  </>
);

/** One source message and three translations, compared structure against structure. */
export function IcuSpecimen() {
  const [selected, setSelected] = useState(icu.cases[0]?.id ?? "");
  const current = icu.cases.find((entry) => entry.id === selected) ?? icu.cases[0];
  if (!current) throw new Error("The ICU sample has no cases.");
  return (
    <MonoWide>
      <div className="fc-toggles">
        <MonoSegmented
          label="German translation"
          value={current.id}
          options={icu.cases.map(({ id, label }) => ({ value: id, label }))}
          onChange={setSelected}
        />
      </div>
      <MonoFacing className="fc-facing" flow>
        <MonoSheet label="The message" meta="parse_icu()">
          <p className="fc-sub">English source</p>
          <p className="fc-message">
            <SampleCode text={icu.source} />
          </p>
          <p className="fc-sub">German translation</p>
          <p className="fc-message" aria-live="polite">
            <SampleCode text={current.translation} />
          </p>
        </MonoSheet>
        <MonoSheet label="What Ferrocat reports" meta="compare_icu_messages()">
          <div aria-live="polite">
            {current.diagnostics.length === 0 ? (
              <p className="fc-clear">
                No diagnostics. The translation keeps the source’s structure.
              </p>
            ) : (
              <ul className="fc-findings">
                {current.diagnostics.map((diagnostic) => (
                  <li key={`${diagnostic.code}:${diagnostic.name}`}>
                    <span className="fc-severity">{diagnostic.severity}</span>
                    <code>{diagnostic.code}</code>
                    <p>{diagnostic.message}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </MonoSheet>
      </MonoFacing>
      <MonoCaption>{icuCaption}</MonoCaption>
    </MonoWide>
  );
}

/** A machine translation, a reviewer's correction, and the review report. */
export function ReviewSpecimen() {
  const { summary } = review;
  return (
    <MonoWide>
      <MonoCompare
        label="Translation review"
        before={{
          label: "Machine draft",
          meta: "Pay now · de",
          content: (
            <p className="fc-translation" lang="de">
              {review.machine}
            </p>
          ),
        }}
        after={{
          label: "Reviewed",
          meta: "Pay now · de",
          content: (
            <p className="fc-translation" lang="de">
              {review.corrected}
            </p>
          ),
        }}
      />
      <MonoProofs
        className="fc-proofs"
        items={[
          {
            label: "Translations changed since the last state",
            value: summary.translation_changed,
          },
          {
            label: "Machine translations still as written",
            value: summary.machine_translation_current,
          },
          {
            label: "Machine translations edited since generation",
            value: summary.machine_translation_stale,
          },
        ]}
      />
      <MonoCaption>
        <code>review_catalogs()</code> compares the two states. The stored fingerprint still belongs
        to “{review.machine}”, so Ferrocat flags the machine translation as stale.
      </MonoCaption>
    </MonoWide>
  );
}

/** The German catalog with one gap, and the runtime artifact compiled from it. */
export function RuntimeSpecimen() {
  const { artifact } = runtime;
  const missing = artifact.missing[0];
  return (
    <MonoWide>
      <MonoCompare
        label="Runtime compilation"
        before={{ label: "Catalog", meta: "de.po", content: <FileLines text={runtime.german} /> }}
        after={{
          label: "JSON",
          meta: "compile_catalog_artifact()",
          content: <FileLines language="json" text={JSON.stringify(artifact, null, 2)} />,
        }}
      />
      <MonoCaption>
        Ferrocat compiles the German catalog with English as the fallback.
        {missing !== undefined && (
          <>
            {" "}
            The cart message has no German translation yet, so it falls back to the{" "}
            {missing.resolved_locale === "en" ? "English" : missing.resolved_locale} source and is
            listed under <code>missing</code>.
          </>
        )}
      </MonoCaption>
    </MonoWide>
  );
}
