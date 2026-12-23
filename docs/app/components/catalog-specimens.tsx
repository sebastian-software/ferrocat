import { useState } from "ardo/react";
import { MonoStagePair, MonoSubBar, MonoWide } from "ferramenta-family/monografie";

import { FileLines, SampleCode } from "./file-lines";
import { samples, spelled } from "./home-data";
import "./catalog-specimens.css";

/* The files and reports come from the workspace's Ferrocat code through
   app/data/home-samples.json. */

const { update, review } = samples;

const plural = (count: number, one: string, many: string) =>
  `${spelled(count)} ${count === 1 ? one : many}`;

/** The messages an extractor reports from the code. */
function ExtractedMessages() {
  return (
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
  );
}

/** The update: what the code says now, beside the German catalog before and after. */
export function UpdateSpecimen() {
  const [state, setState] = useState<"after" | "before">("after");
  const { stats } = update;
  return (
    <MonoWide className="fc-stage">
      <MonoSubBar
        label="Catalog state"
        options={[
          { id: "after", label: "After the update" },
          { id: "before", label: "Last release" },
        ]}
        value={state}
        onChange={setState}
        link={{ href: "/reference/api-overview#update-catalog", label: "How updates work" }}
      />
      <MonoStagePair
        leftTitle="What the code says now"
        leftMeta={`${String(update.extracted.length)} messages`}
        leftBody={<ExtractedMessages />}
        rightTitle={
          state === "after" ? "The German catalog, updated" : "The German catalog, before"
        }
        rightMeta="de.po"
        rightBody={<FileLines text={update[state]} skipHeader />}
        caption={
          <>
            Ferrocat adds {plural(stats.added, "message", "messages")} for the translator, keeps{" "}
            {plural(stats.unchanged, "translation", "translations")}, and marks{" "}
            {plural(stats.obsoleteMarked, "message", "messages")} the code no longer uses as
            obsolete, with the date.
          </>
        }
      />
    </MonoWide>
  );
}

function Wording({ text, file, before }: { text: string; file: string; before?: string }) {
  return (
    <>
      <p className="fc-translation" lang="de">
        {text}
      </p>
      <FileLines language="fcl" text={file} comparedWith={before} />
    </>
  );
}

const REVIEW_LINK = {
  href: "/reference/api-overview#machine-managed-value-metadata",
  label: "Fingerprints and metadata",
};

/** The machine's draft beside the reviewer's correction. */
function Correction() {
  return (
    <MonoStagePair
      leftTitle="Machine draft"
      leftMeta="de.fcl"
      leftBody={<Wording text={review.machine} file={review.before} />}
      rightTitle="Reviewed"
      rightMeta="de.fcl"
      rightBody={<Wording text={review.corrected} file={review.after} before={review.before} />}
      caption={
        <>
          The <code>lock</code> still belongs to “{review.machine}”, so{" "}
          <code>review_catalogs()</code> reports the machine translation as edited.
        </>
      }
    />
  );
}

/** The corrected entry before and after the next catalog update. */
function NextUpdate() {
  return (
    <MonoStagePair
      leftTitle="Reviewed"
      leftMeta="de.fcl"
      leftBody={<Wording text={review.corrected} file={review.after} />}
      rightTitle="After the update"
      rightMeta="update_catalog()"
      rightBody={<Wording text={review.corrected} file={review.next} before={review.after} />}
      caption={
        <>
          <code>update_catalog()</code> keeps the reviewer’s wording and drops the <code>lock</code>{" "}
          and <code>ai</code> tags, because the text is no longer the machine’s.
        </>
      }
    />
  );
}

/** A machine translation, a reviewer's correction, and the update that follows. */
export function ReviewSpecimen() {
  const [step, setStep] = useState<"edit" | "next">("edit");
  return (
    <MonoWide className="fc-stage">
      <MonoSubBar
        label="Review step"
        options={[
          { id: "edit", label: "A reviewer corrects it" },
          { id: "next", label: "The next catalog update" },
        ]}
        value={step}
        onChange={setStep}
        link={REVIEW_LINK}
      />
      {step === "edit" ? <Correction /> : <NextUpdate />}
    </MonoWide>
  );
}
