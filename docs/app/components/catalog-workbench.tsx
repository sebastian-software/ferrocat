import { type ReactNode, useState } from "ardo/react";
import { MonoStagePair, MonoSubBar, MonoWorkbench } from "ferramenta-family/monografie";

import { FileLines, SampleCode } from "./file-lines";
import { samples } from "./home-data";
import "./catalog-specimens.css";

/* The workbench: one input and one output per tab, all from
   app/data/home-samples.json. The tab ids are published homepage anchors. */

const { update, storage, icu, review, runtime } = samples;

/** The same update as in the opening chapter, stored one message per line. */
function DiffStage() {
  const earlier = new Set(update.fclBefore.trimEnd().split("\n"));
  const after = update.fclAfter.trimEnd().split("\n");
  const same = after.slice(1).filter((line) => earlier.has(line)).length;
  return (
    <MonoStagePair
      leftTitle="Last release"
      leftMeta="de.fcl"
      leftBody={<FileLines language="fcl" text={update.fclBefore} comparedWith={update.fclAfter} />}
      rightTitle="After the update"
      rightMeta="update_catalog()"
      rightBody={
        <FileLines language="fcl" text={update.fclAfter} comparedWith={update.fclBefore} />
      }
      caption={
        <>
          Of {after.length - 1} messages, {same} keep their line byte for byte. The marked lines are
          the new cart message and the retired “Continue shopping”. Git can still report a conflict
          when two branches edit neighboring lines.
        </>
      }
    />
  );
}

const poEntries = storage.po.trimEnd().split("\n\n").slice(1);
const [fclHeader = "", ...fclEntries] = storage.fcl.trimEnd().split("\n");
const ENTRIES = [
  {
    id: "Pay now",
    label: "Checkout",
    note: "The context ties this translation to checkout, and the note tells the translator where the words appear. FCL2 keeps both on the entry’s line.",
  },
  {
    id: "Hello {name}",
    label: "Greeting",
    note: "The greeting changes from Hello to Hallo. The app still supplies the same name.",
  },
  {
    id: "{count, plural,",
    label: "Cart",
    note: "Both plural branches stay in one ICU message, so the entry is still one line in FCL2.",
  },
];

/** One entry in both storage formats. */
function StorageStage() {
  const [selected, setSelected] = useState("Pay now");
  const example = ENTRIES.find((item) => item.id === selected);
  const po = poEntries.find((text) => text.includes(`msgid "${selected}`));
  const fcl = fclEntries.find((line) => line.startsWith(selected));
  if (!example || po === undefined || fcl === undefined) throw new Error("Missing catalog entry.");
  return (
    <div className="fc-tab">
      <MonoSubBar
        label="Catalog entry"
        options={ENTRIES}
        value={selected}
        onChange={setSelected}
        link={{ href: "/guide/catalog-modes", label: "Compare storage formats" }}
      />
      <MonoStagePair
        leftTitle="Gettext PO, for translators"
        leftMeta="de.po"
        leftBody={<FileLines text={po} />}
        rightTitle="FCL2, for Git"
        rightMeta="convert_catalog()"
        rightBody={<FileLines language="fcl" text={`${fclHeader}\n${fcl}`} />}
        caption={example.note}
      />
    </div>
  );
}

type IcuCase = (typeof icu.cases)[number];

function Findings({ current }: { current: IcuCase }) {
  if (current.diagnostics.length === 0) {
    return (
      <p className="fc-clear">No diagnostics. The translation keeps the source’s structure.</p>
    );
  }
  return (
    <ul className="fc-findings">
      {current.diagnostics.map((diagnostic) => (
        <li key={`${diagnostic.code}:${diagnostic.name}`}>
          <span className="fc-severity">{diagnostic.severity}</span>
          <code>{diagnostic.code}</code>
          <p>{diagnostic.message}</p>
        </li>
      ))}
    </ul>
  );
}

/** One source message and three translations, compared structure against structure. */
function IcuStage() {
  const [selected, setSelected] = useState(icu.cases[0]?.id ?? "");
  const current = icu.cases.find((entry) => entry.id === selected) ?? icu.cases[0];
  if (!current) throw new Error("The ICU sample has no cases.");
  return (
    <div className="fc-tab">
      <MonoSubBar
        label="German translation"
        options={icu.cases.map(({ id, label }) => ({ id, label }))}
        value={current.id}
        onChange={setSelected}
      />
      <MonoStagePair
        leftTitle="Source and translation"
        leftMeta="parse_icu()"
        leftBody={
          <>
            <p className="fc-sub">English source</p>
            <p className="fc-message">
              <SampleCode text={icu.source} />
            </p>
            <p className="fc-sub">German translation</p>
            <p className="fc-message">
              <SampleCode text={current.translation} />
            </p>
          </>
        }
        rightTitle="What Ferrocat reports"
        rightMeta="compare_icu_messages()"
        rightBody={<Findings current={current} />}
        caption="Arguments, plural and select branches, formatters and rich-text tags have to match. Each finding has a stable code a script can act on. Ferrocat reads MessageFormat 1."
      />
    </div>
  );
}

/** A machine-written entry, with its fingerprint and origin in both formats. */
function ProvenanceStage() {
  return (
    <MonoStagePair
      leftTitle="Metadata comments in PO"
      leftMeta="de.po"
      leftBody={<FileLines text={review.po} skipHeader />}
      rightTitle="Tags in FCL2"
      rightMeta="de.fcl"
      rightBody={<FileLines language="fcl" text={review.before} />}
      caption={
        <>
          <code>lock</code> is a fingerprint of the machine’s wording. <code>ai</code> names the
          model and, if you have one, its confidence. Neither stores a timestamp, so regenerating a
          catalog adds no churn. <a href="#review">What happens when a person edits it</a>
        </>
      }
    />
  );
}

/** The German catalog with one gap, and the runtime artifact compiled from it. */
function RuntimeStage() {
  return (
    <MonoStagePair
      leftTitle="The German catalog"
      leftMeta="de.po"
      leftBody={<FileLines text={runtime.german} />}
      rightTitle="What the app loads"
      rightMeta="compile_catalog_artifact()"
      rightBody={<FileLines language="json" text={JSON.stringify(runtime.artifact, null, 2)} />}
      caption={
        <>
          The cart message has no German translation yet, so it falls back to English and is listed
          under <code>missing</code>.{" "}
          <a href="/reference/api-overview#compile-catalog-artifact">Keys and fallback chains</a>
        </>
      }
    />
  );
}

const TABS: ReadonlyArray<{ id: string; label: string; meta: string; content: ReactNode }> = [
  { id: "storage", label: "Git diffs", meta: "FCL2 → FCL2", content: <DiffStage /> },
  { id: "catalogs", label: "Storage formats", meta: "PO → FCL2", content: <StorageStage /> },
  { id: "messages", label: "ICU messages", meta: "Text → findings", content: <IcuStage /> },
  { id: "provenance", label: "AI provenance", meta: "lock + ai", content: <ProvenanceStage /> },
  { id: "runtime", label: "Runtime", meta: "PO → JSON", content: <RuntimeStage /> },
];

export function CatalogWorkbench() {
  return <MonoWorkbench label="Catalog workbench" tabs={TABS} />;
}
