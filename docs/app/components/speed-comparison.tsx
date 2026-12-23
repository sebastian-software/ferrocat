import { type ReactNode, useState } from "ardo/react";
import {
  monoGhostButton,
  MonoModal,
  MonoRaceChart,
  type MonoRaceRow,
  MonoSegmented,
} from "ferramenta-family/monografie";

import { samples, speedTask, type SpeedTaskId } from "./home-data";

/* Time for the same work, relative to Ferrocat, from the committed benchmark
   reports via app/data/home-samples.json. */

const { speed } = samples;

const TASKS: Record<SpeedTaskId, { label: string; phrase: string }> = {
  merge: { label: "Add new strings", phrase: "adding new strings to a catalog" },
  update: { label: "Full update", phrase: "a full catalog update" },
  parse: { label: "Read a catalog", phrase: "reading a catalog" },
};
const TASK_IDS: readonly SpeedTaskId[] = ["merge", "update", "parse"];
const LANGUAGES: Record<string, string> = {
  babel: "Python",
  "gettext-parser": "JavaScript, Node.js",
  "php-gettext": "PHP",
  pofile: "JavaScript, Node.js",
  "pofile-ts": "TypeScript, Node.js",
  polib: "Python",
  msgmerge: "C, GNU gettext",
};

const byTime = <Row extends { ratio: number }>(rows: readonly Row[]) =>
  [...rows].sort((a, b) => a.ratio - b.ratio);
const milliseconds = (value: number) => `${value.toFixed(1)} ms`;

function rowsFor(id: SpeedTaskId): MonoRaceRow[] {
  const { ferrocatMs, rows } = speedTask(id);
  return [
    {
      id: "ferrocat",
      label: "Ferrocat",
      sub: `Rust · ${milliseconds(ferrocatMs)}`,
      value: 1,
      own: true,
    },
    ...byTime(rows)
      .filter((row) => !row.tableOnly)
      .map((row) => ({
        id: row.id,
        label: row.label,
        sub: `${LANGUAGES[row.id] ?? ""} · ${milliseconds(row.ms)}`,
        value: row.ratio,
      })),
  ];
}

/** What the bars leave out, named beside them. */
function Description({ id }: { id: SpeedTaskId }) {
  const offChart = speedTask(id).rows.filter((row) => row.tableOnly);
  return (
    <>
      Elapsed time for {TASKS[id].phrase} with {speed.measured.messages.toLocaleString("en-US")}{" "}
      German messages. Ferrocat is 1×; shorter is faster.
      {offChart.map((row) => (
        <span key={row.id}>
          {" "}
          {row.label} took {Math.round(row.ratio)}× as long and is in the full table, where it
          doesn’t flatten the other bars.
        </span>
      ))}
    </>
  );
}

function TaskRows({ id }: { id: SpeedTaskId }) {
  const task = speedTask(id);
  const own = {
    id: "ferrocat",
    label: "Ferrocat",
    tool: `ferrocat@${speed.measured.ferrocat}`,
    ms: task.ferrocatMs,
    mibPerSec: task.ferrocatMibPerSec,
    ratio: 1,
  };
  return [own, ...byTime(task.rows)].map((row) => (
    <tr key={row.id}>
      <td>{TASKS[id].label}</td>
      <td>{row.label}</td>
      <td>{row.tool}</td>
      <td className="mono-num">{milliseconds(row.ms)}</td>
      <td className="mono-num">{row.mibPerSec.toLocaleString("en-US")}</td>
      <td className="mono-num">{row.ratio.toFixed(2)}×</td>
    </tr>
  ));
}

/** Every measured tool, with its version. */
function Figures() {
  return (
    <div className="fc-table" role="region" aria-label="All benchmark figures" tabIndex={0}>
      <table className="mono-table">
        <thead>
          <tr>
            <th scope="col">Task</th>
            <th scope="col">Tool</th>
            <th scope="col">Version measured</th>
            <th scope="col" className="mono-num">
              Median time
            </th>
            <th scope="col" className="mono-num">
              MiB/s
            </th>
            <th scope="col" className="mono-num">
              Relative time
            </th>
          </tr>
        </thead>
        <tbody>
          {TASK_IDS.map((id) => (
            <TaskRows key={id} id={id} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Panel = "figures" | "method";

/** The buttons under the chart and the dialogs they open. */
function Details({ conditions }: { conditions: ReactNode }) {
  const [open, setOpen] = useState<null | Panel>(null);
  const close = () => {
    setOpen(null);
  };
  return (
    <>
      <button
        type="button"
        className={monoGhostButton}
        onClick={() => {
          setOpen("figures");
        }}
      >
        All figures
      </button>
      <button
        type="button"
        className={monoGhostButton}
        onClick={() => {
          setOpen("method");
        }}
      >
        How this was measured
      </button>
      <MonoModal
        open={open === "figures"}
        title="Every tool, every task"
        subtitle="Median time and throughput for one 10,000-message German catalog."
        onClose={close}
      >
        <Figures />
      </MonoModal>
      <MonoModal open={open === "method"} title="How this was measured" onClose={close}>
        <div className="fc-method">{conditions}</div>
      </MonoModal>
    </>
  );
}

export type SpeedComparisonProps = {
  /** The link to the published report, beside the buttons. */
  report: ReactNode;
  /** The measuring conditions, shown in a dialog. */
  conditions: ReactNode;
};

export function SpeedComparison({ report, conditions }: SpeedComparisonProps) {
  const [id, setId] = useState<SpeedTaskId>("merge");
  return (
    <MonoRaceChart
      title="Time for the same work"
      description={<Description id={id} />}
      ariaLabel={`Time for ${TASKS[id].phrase}, relative to Ferrocat`}
      rows={rowsFor(id)}
      controls={
        <MonoSegmented
          label="Task"
          value={id}
          options={TASK_IDS.map((value) => ({ value, label: TASKS[value].label }))}
          onChange={(value) => {
            setId(TASK_IDS.find((task) => task === value) ?? "merge");
          }}
        />
      }
      actions={<Details conditions={conditions} />}
      reportLink={report}
    />
  );
}
