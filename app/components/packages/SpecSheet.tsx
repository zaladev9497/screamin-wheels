import s from "./SpecSheet.module.css";

/**
 * SpecSheet — a real comparison table, not two bullet lists.
 *
 * Every line item exists once, as a row, and each package column declares its
 * own state for it. "Included" and "not included" are the same row rendered
 * with different visual logic, which is what makes the comparison readable:
 * you scan down one column or across one row and both answers hold.
 */

type Cell = {
  state: "yes" | "no";
  /** Short qualifier shown on wide viewports only. */
  note?: string;
};

type SpecRow = {
  label: string;
  popup: Cell;
  corporate: Cell;
};

type SpecGroup = {
  title: string;
  rows: SpecRow[];
};

const GROUPS: SpecGroup[] = [
  {
    title: "The rink itself",
    rows: [
      {
        label: "Mobile roller rink flooring",
        popup: { state: "no", note: "You provide a skate-ready surface" },
        corporate: { state: "yes", note: "Full floor, laid by our crew" },
      },
      {
        label: "Crowd-control fencing",
        popup: { state: "no" },
        corporate: { state: "yes", note: "Perimeter fencing" },
      },
      {
        label: "Setup and breakdown",
        popup: { state: "yes", note: "Booth only" },
        corporate: { state: "yes", note: "Rink and booth" },
      },
      {
        label: "Event location",
        popup: { state: "no", note: "Client provides" },
        corporate: { state: "no", note: "Client provides" },
      },
    ],
  },
  {
    title: "Skates and staffing",
    rows: [
      {
        label: "Mobile skate rental booth",
        popup: { state: "yes" },
        corporate: { state: "yes", note: "Staffed" },
      },
      {
        label: "Youth and adult rental skates",
        popup: { state: "yes" },
        corporate: { state: "yes" },
      },
      {
        label: "Skate rental attendants",
        popup: { state: "yes", note: "Two attendants" },
        corporate: { state: "yes", note: "Staffed booth" },
      },
      {
        label: "Helmets and protective gear",
        popup: { state: "no" },
        corporate: { state: "no" },
      },
      {
        label: "Roller blades",
        popup: { state: "no" },
        corporate: { state: "no" },
      },
    ],
  },
  {
    title: "Logistics",
    rows: [
      {
        label: "Equipment transportation",
        popup: { state: "yes" },
        corporate: { state: "yes" },
      },
    ],
  },
];

function Mark({ cell }: { cell: Cell }) {
  const included = cell.state === "yes";
  return (
    <span className={included ? s.yes : s.no}>
      <span className={s.glyph} aria-hidden="true" />
      <span className="sr-only">
        {included ? "Included" : "Not included"}
        {cell.note ? `. ${cell.note}` : ""}
      </span>
      {cell.note ? (
        <span className={s.note} aria-hidden="true">
          {cell.note}
        </span>
      ) : null}
    </span>
  );
}

export default function SpecSheet() {
  return (
    <div className={s.scroller}>
      <table className={s.table}>
        <caption className="sr-only">
          Line-by-line comparison of what the Pop-Up Skate Experience and the
          Corporate &amp; Community Skating Experience include.
        </caption>

        <colgroup>
          <col className={s.colLabel} />
          <col className={s.colA} />
          <col className={s.colB} />
        </colgroup>

        <thead>
          <tr>
            <th scope="col" className={s.headLabel}>
              <span className={s.headKicker}>Specification</span>
            </th>
            <th scope="col" className={s.head}>
              <span className={s.headName}>Pop-Up</span>
              <span className={s.headPrice}>$2,500+</span>
            </th>
            <th scope="col" className={`${s.head} ${s.headHi}`}>
              <span className={s.headName}>Corporate &amp; Community</span>
              <span className={s.headPrice}>$6,900+</span>
            </th>
          </tr>
        </thead>

        {GROUPS.map((group) => (
          <tbody key={group.title}>
            <tr className={s.groupRow}>
              <th scope="rowgroup" colSpan={3}>
                {group.title}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.label} className={s.row}>
                <th scope="row" className={s.rowLabel}>
                  {row.label}
                </th>
                <td className={s.cell}>
                  <Mark cell={row.popup} />
                </td>
                <td className={`${s.cell} ${s.cellHi}`}>
                  <Mark cell={row.corporate} />
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>

      <p className={s.legend}>
        <span className={s.legendItem}>
          <span className={`${s.yes} ${s.legendMark}`}>
            <span className={s.glyph} aria-hidden="true" />
          </span>
          Included
        </span>
        <span className={s.legendItem}>
          <span className={`${s.no} ${s.legendMark}`}>
            <span className={s.glyph} aria-hidden="true" />
          </span>
          Not included
        </span>
      </p>
    </div>
  );
}
