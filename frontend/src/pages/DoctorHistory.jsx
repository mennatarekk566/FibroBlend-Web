import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { Disclaimer, PageHead, Stage, Status } from "../components/ui.jsx";
import { StageChart } from "../components/charts.jsx";
import { useRequireRole } from "../auth.js";
import { examinations } from "../demoData.js";

// The doctor's full history of one patient: all examinations, a comparison and charts.
export default function DoctorHistory() {
  useRequireRole("Doctor");
  const [newest, middle, oldest] = examinations;

  const rows = [
    ["ALT (U/L)", oldest.labs.alt, middle.labs.alt, newest.labs.alt],
    ["AST (U/L)", oldest.labs.ast, middle.labs.ast, newest.labs.ast],
    ["Albumin (g/dL)", oldest.labs.albumin, middle.labs.albumin, newest.labs.albumin],
    ["Bilirubin (mg/dL)", oldest.labs.bilirubin, middle.labs.bilirubin, newest.labs.bilirubin],
    ["Platelet count (×10³/µL)", oldest.labs.platelets, middle.labs.platelets, newest.labs.platelets],
  ];

  return (
    <Layout role="Doctor">
      <Link className="back-link" to="/doctor/record">← Back to patient record</Link>
      <PageHead title="Full History" sub="Asmaa Shalapy · all examinations, oldest to newest in the charts" />

      <div className="card mt-16">
        <h2>Examinations</h2>
        <table className="table mt-16">
          <thead>
            <tr>
              <th>Date</th>
              <th>Stage (ultrasound)</th>
              <th>Stage (labs)</th>
              <th>Report</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {examinations.map((exam) => (
              <tr key={exam.id}>
                <td className="strong">{exam.date}</td>
                <td><Stage value={exam.stageUltrasound} /> <span className="small muted">{exam.confidenceUltrasound}%</span></td>
                <td><Stage value={exam.stageLabs} /> <span className="small muted">{exam.confidenceLabs}%</span></td>
                <td><Status value={exam.report} /></td>
                <td><Link className="btn btn-ghost btn-sm teal" to="/doctor/record">View details</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card mt-16">
        <h2>Compare examinations</h2>
        <table className="table mt-16">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>{oldest.date}</th>
              <th>{middle.date}</th>
              <th>{newest.date} (current)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, a, b, c]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{a}</td>
                <td>{b}</td>
                <td className="strong">{c}</td>
              </tr>
            ))}
            <tr>
              <td>Stage (ultrasound)</td>
              <td><Stage value={oldest.stageUltrasound} /></td>
              <td><Stage value={middle.stageUltrasound} /></td>
              <td><Stage value={newest.stageUltrasound} /></td>
            </tr>
            <tr>
              <td>Confidence (ultrasound)</td>
              <td>{oldest.confidenceUltrasound}%</td>
              <td>{middle.confidenceUltrasound}%</td>
              <td className="strong">{newest.confidenceUltrasound}%</td>
            </tr>
            <tr>
              <td>Stage (labs)</td>
              <td><Stage value={oldest.stageLabs} /></td>
              <td><Stage value={middle.stageLabs} /></td>
              <td><Stage value={newest.stageLabs} /></td>
            </tr>
            <tr>
              <td>Confidence (labs)</td>
              <td>{oldest.confidenceLabs}%</td>
              <td>{middle.confidenceLabs}%</td>
              <td className="strong">{newest.confidenceLabs}%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid grid-2 mt-16">
        <div className="card">
          <h2>Estimated stage over time</h2>
          <div className="legend mt-16">
            <span><i /> Ultrasound</span>
            <span><i className="ring" /> Laboratory</span>
          </div>
          <StageChart />
        </div>

        <div className="card">
          <h2>What changed</h2>
          <p className="card-sub">
            The stage from the laboratory values moved from {oldest.stageLabs} in {oldest.date} to {newest.stageLabs} in{" "}
            {newest.date}. The ultrasound estimate moved from {oldest.stageUltrasound} to {newest.stageUltrasound}. The
            doctor writes the conclusion in the report review.
          </p>
        </div>
      </div>

      <Disclaimer />
    </Layout>
  );
}
