import React from "react";
import { copilotExample } from "../data/content";

const count = new Intl.NumberFormat("en-US");

export function formatChange(value: number): string {
  const sign = value >= 0 ? "+" : "−";
  return `${sign}${Math.abs(value).toFixed(1)}%`;
}

const K = ({ children }: { children: React.ReactNode }) => <span className="k">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="s">{children}</span>;

function CopilotPreview() {
  const { question, status, rows } = copilotExample;
  const max = Math.max(...rows.map((row) => row.value));

  return (
    <figure className="console" aria-label="Example data-quality query">
      <div className="console-bar">
        <b>Query console</b>
        <span className="mono">pipeline: etl_demo</span>
      </div>
      <div className="ask"><span className="caret">›</span><span>{question}</span></div>
      <pre className="sql">
        <K>SELECT</K> table_name,{"\n"}
        {"  "}<K>COUNT</K>(*) <K>FILTER</K> (<K>WHERE</K> load_id = <S>'latest'</S>) <K>AS</K> null_rows,{"\n"}
        {"  "}null_rows / prev_null_rows - 1 <K>AS</K> change{"\n"}
        <K>FROM</K> quality_checks{"\n"}
        <K>WHERE</K> check_name = <S>'null_count'</S>{"\n"}
        <K>ORDER BY</K> null_rows <K>DESC LIMIT</K> 5;
      </pre>
      <div className="status mono"><span className="dot" />{status}</div>
      <table className="result">
        <thead>
          <tr><th>Table</th><th className="num">Null rows</th><th className="bar" /><th className="num">vs last run</th></tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.category} className={index === 0 ? "top" : undefined}>
              <td>{row.category}</td>
              <td className="num">{count.format(row.value)}</td>
              <td className="bar">
                <div className="track"><div className="fill" style={{ width: `${Math.round((row.value / max) * 100)}%` }} /></div>
              </td>
              <td className={`num ${row.change >= 0 ? "up" : "down"}`}>{formatChange(row.change)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="console-foot mono">Example query and data, for illustration</figcaption>
    </figure>
  );
}

export default CopilotPreview;
