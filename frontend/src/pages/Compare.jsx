import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { Disclaimer, PageHead, Stage } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";
import { examinations } from "../demoData.js";
import { LabChart, StageChart } from "../components/charts.jsx";

// Compares the newest examination with the one before it, plus two charts.
export default function Compare() {
  useRequireRole("Patient");

  const current = examinations[0];
  const previous = examinations[1];
  const [labTab, setLabTab] = useState("ALT and AST");

  // One row per parameter. "change" is what the table shows in the last column.
  const rows = [
    { name: "ALT (U/L)", before: previous.labs.alt, after: current.labs.alt, change: diff(current.labs.alt, previous.labs.alt, "") },
    { name: "AST (U/L)", before: previous.labs.ast, after: current.labs.ast, change: diff(current.labs.ast, previous.labs.ast, "") },
    { name: "Albumin (g/dL)", before: previous.labs.albumin, after: current.labs.albumin, change: diff(current.labs.albumin, previous.labs.albumin, "") },
    { name: "Bilirubin (mg/dL)", before: previous.labs.bilirubin, after: current.labs.bilirubin, change: diff(current.labs.bilirubin, previous.labs.bilirubin, "") },
    { name: "Platelet count (×10³/µL)", before: previous.labs.platelets, after: current.labs.platelets, change: diff(current.labs.platelets, previous.labs.platelets, "") },
    { name: "Stage (ultrasound)", before: previous.stageUltrasound, after: current.stageUltrasound, stage: true },
    { name: "Confidence (ultrasound)", before: previous.confidenceUltrasound + "%", after: current.confidenceUltrasound + "%", change: diff(current.confidenceUltrasound, previous.confidenceUltrasound, " points") },
    { name: "Stage (labs)", before: previous.stageLabs, after: current.stageLabs, stage: true },
    { name: "Confidence (labs)", before: previous.confidenceLabs + "%", after: current.confidenceLabs + "%", change: diff(current.confidenceLabs, previous.confidenceLabs, " points") },
  ];

  return (
    <Layout role="Patient">
      <Link className="back-link" to="/patient/history">← Back to Health History</Link>
      <PageHead title="Compare and Trends" sub="See how your results changed over time." />

      <div className="card mt-16">
        <h2>Compare with old results</h2>

        <div className="grid grid-2 mt-16">
          <div>
            <label className="mini-label">Current examination</label>
            <select className="pill-select mt-16" defaultValue="0">
              <option value="0">{current.date}</option>
            </select>
          </div>
          <div>
            <label className="mini-label">Previous examination</label>
            <select className="pill-select mt-16" defaultValue="1">
              <option value="1">{previous.date}</option>
              <option value="2">{examinations[2].date}</option>
            </select>
          </div>
        </div>

        <table className="table mt-16">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>{previous.date} (previous)</th>
              <th>{current.date} (current)</th>
              <th>Change</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td className="strong">{row.stage ? <Stage value={row.before} /> : row.before}</td>
                <td className="strong">{row.stage ? <Stage value={row.after} /> : row.after}</td>
                <td className={row.change && row.change.startsWith("↑") ? "" : "muted"}>
                  {row.stage ? (row.before === row.after ? "No change" : "Changed") : row.change}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-2 mt-16">
        <div className="card">
          <h2>Laboratory values over time</h2>
          <div className="tabs mt-16">
            {["ALT and AST", "Albumin", "Bilirubin", "Platelet count"].map((tab) => (
              <button key={tab} className={"tab" + (labTab === tab ? " active" : "")} onClick={() => setLabTab(tab)}>
                {tab}
              </button>
            ))}
          </div>
          <LabChart tab={labTab} />
        </div>

        <div className="card">
          <h2>Estimated stage over time</h2>
          <p className="card-sub">
            Stage (F0 to F4) of each examination. Solid line with filled dots: from the ultrasound image. Dashed orange
            line with rings: from the laboratory values.
          </p>
          <div className="legend mt-16">
            <span><i /> Ultrasound</span>
            <span><i className="ring" /> Laboratory</span>
          </div>
          <StageChart />
        </div>
      </div>

      <Disclaimer />
    </Layout>
  );
}

// "+7", "−0.2" or "No change".
function diff(after, before, suffix) {
  const value = Number(after) - Number(before);
  if (value === 0) return "No change";
  const rounded = Math.round(value * 10) / 10;
  return (rounded > 0 ? "↑ +" : "↓ ") + rounded + suffix;
}
