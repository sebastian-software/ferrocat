import { useState } from "ardo/react";
import {
  monoGhostButton,
  MonoModal,
  MonoStagePair,
  MonoSubBar,
  MonoWide,
} from "ferramenta-family/monografie";

import { FileLines, SampleCode } from "./file-lines";
import { audit } from "./home-data";
import "./catalog-specimens.css";

type AuditCase = (typeof audit.cases)[number];

function CommandResult({ current }: { current: AuditCase }) {
  return (
    <>
      <p className="fc-command">
        <SampleCode text={current.command} language="shellscript" />
      </p>
      <ul className="fc-report">
        {current.report.split("\n").map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className="fc-exit" data-failed={current.exitCode === 0 ? undefined : ""}>
        {current.exitCode === 0
          ? "Exit status 0: the release check passes."
          : `Exit status ${String(current.exitCode)}: the release check fails.`}
      </p>
    </>
  );
}

/** The report as JSON, with the English source both catalogs are checked against. */
function AuditDetails({ current }: { current: AuditCase }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fc-stage-actions">
      <button
        type="button"
        className={monoGhostButton}
        onClick={() => {
          setOpen(true);
        }}
      >
        View the JSON report
      </button>
      <MonoModal
        open={open}
        title="The same audit as JSON"
        subtitle="The full report from ferrocat audit --format json, and the English source it checks against."
        onClose={() => {
          setOpen(false);
        }}
      >
        <h4 className="fc-modal-heading">JSON report</h4>
        <FileLines language="json" text={JSON.stringify(current.json, null, 2)} />
        <h4 className="fc-modal-heading">English source, source.po</h4>
        <FileLines text={audit.source} />
      </MonoModal>
    </div>
  );
}

/**
 * The release audit: a German catalog beside the native CLI's report and exit
 * status, from app/data/audit-sample.json (scripts/render-audit-sample.mjs).
 */
export function AuditSpecimen() {
  const [selected, setSelected] = useState(audit.cases[0]?.id ?? "");
  const current = audit.cases.find((entry) => entry.id === selected) ?? audit.cases[0];
  if (!current) throw new Error("The audit sample has no cases.");
  return (
    <MonoWide className="fc-stage">
      <MonoSubBar
        label="Catalog example"
        options={audit.cases.map(({ id, label }) => ({ id, label }))}
        value={current.id}
        onChange={setSelected}
        link={{ href: "/reference/api-overview#audit-catalogs", label: "Audit checks and codes" }}
      />
      <MonoStagePair
        leftTitle="The German catalog"
        leftMeta={`${current.id}.po`}
        leftBody={<FileLines text={current.target} skipHeader />}
        rightTitle="The command-line result"
        rightMeta={`exit ${String(current.exitCode)}`}
        rightBody={<CommandResult current={current} />}
        caption="Each German catalog is checked against an English source with the same two messages. The PO header is left out here."
      />
      <AuditDetails current={current} />
    </MonoWide>
  );
}
