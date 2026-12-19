import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import Icon from "../components/Icon.jsx";
import { Disclaimer, PageHead, Stage, Status } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";
import { examinations } from "../demoData.js";

// All of the patient's previous examinations.
export default function History() {
  useRequireRole("Patient");
  const navigate = useNavigate();

  return (
    <Layout role="Patient">
      <PageHead
        title="Health History"
        sub="Your previous examinations, AI results and reports."
        right={
          <div className="row-gap" style={{ marginTop: 8 }}>
            <Link className="btn btn-ghost" to="/patient/compare">Compare results</Link>
            <Link className="btn" to="/patient/compare">View trend charts</Link>
          </div>
        }
      />

      <div className="card mt-16">
        <div className="card-row">
          <h2>Examinations</h2>
          <span className="small muted">Newest first · {examinations.length} examinations</span>
        </div>

        <table className="table mt-16">
          <thead>
            <tr>
              <th>Date</th>
              <th>Examination</th>
              <th>Stage (ultrasound)</th>
              <th>Stage (labs)</th>
              <th>Report</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {examinations.map((exam) => (
              <tr key={exam.id}>
                <td className="strong">{exam.date}</td>
                <td>Labs + Ultrasound</td>
                <td>
                  <Stage value={exam.stageUltrasound} /> <span className="small muted">{exam.confidenceUltrasound}%</span>
                </td>
                <td>
                  <Stage value={exam.stageLabs} /> <span className="small muted">{exam.confidenceLabs}%</span>
                </td>
                <td><Status value={exam.report} /></td>
                <td>
                  <div className="actions">
                    <button className="btn btn-ghost btn-sm teal" onClick={() => navigate("/patient/result")}>View result</button>
                    <button className="btn btn-ghost btn-sm teal" onClick={() => navigate("/patient/report")}>View report</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="notice notice-info mt-16">
        <Icon name="info" />
        Compare results and trend charts are available once you have at least two analyzed examinations. With only one
        examination, the system shows a message instead.
      </div>

      <Disclaimer />
    </Layout>
  );
}
