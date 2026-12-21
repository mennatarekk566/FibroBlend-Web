import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import Icon from "../components/Icon.jsx";
import { Bar, Disclaimer, PageHead, Stage, Status } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";
import { demoPatient, examinations, latest } from "../demoData.js";

// The patient home page.
export default function PatientOverview() {
  useRequireRole("Patient");

  return (
    <Layout role="Patient">
      <PageHead title="Liver Health Overview" sub="Your medical information, organized in one place." />

      <div className="grid grid-3 mt-16">
        <Link className="mini-card" to="/patient/result">
          <span className="mini-icon"><Icon name="droplet" /></span>
          <span>
            <span className="mini-label">Latest analysis</span>
            <span className="mini-value">Ready to view</span>
          </span>
          <Icon name="arrow" className="mini-arrow" />
        </Link>

        {/* The My Doctor page was removed, so this card only shows the doctor now */}
        <div className="mini-card">
          <span className="mini-icon"><Icon name="user" /></span>
          <span>
            <span className="mini-label">My doctor</span>
            <span className="mini-value">{demoPatient.doctor}</span>
          </span>
        </div>

        <Link className="mini-card" to="/patient/history">
          <span className="mini-icon"><Icon name="calendar" /></span>
          <span>
            <span className="mini-label">Last examination</span>
            <span className="mini-value">{latest.date}</span>
          </span>
          <Icon name="arrow" className="mini-arrow" />
        </Link>
      </div>

      <div className="grid grid-2-1 mt-16">
        <div className="card">
          <div className="card-row">
            <h2><Icon name="upload" /> Start a new analysis</h2>
          </div>
          <p className="card-sub">
            Enter your laboratory results and upload a liver ultrasound image for AI-powered analysis.
          </p>

          <div className="grid grid-2 mt-16">
            <div className="dropzone" style={{ padding: "26px 16px" }}>
              <Icon name="droplet" size={22} />
              <strong>Laboratory results</strong>
              <span className="small muted">ALT, AST, Albumin, Bilirubin and Platelet count</span>
            </div>
            <div className="dropzone" style={{ padding: "26px 16px" }}>
              <Icon name="image" size={22} />
              <strong>Ultrasound image</strong>
              <span className="small muted">B-mode liver image in JPEG or PNG format</span>
            </div>
          </div>

          <Link className="btn btn-block mt-16" to="/patient/new-analysis">Start new analysis</Link>
        </div>

        <div className="card">
          <div className="card-row">
            <h2>Latest result</h2>
            <span className="small muted">{latest.date}</span>
          </div>

          <div style={{ textAlign: "center", margin: "10px 0 14px" }}>
            <img src="/liver.png" alt="" style={{ width: 190 }} />
          </div>

          <div className="prob-row">
            <Stage value={latest.stageUltrasound} />
            <Bar value={latest.confidenceUltrasound} />
            <span className="prob-value">{latest.confidenceUltrasound}%</span>
          </div>
          <p className="hint">Ultrasound image</p>

          <div className="prob-row">
            <Stage value={latest.stageLabs} />
            <Bar value={latest.confidenceLabs} />
            <span className="prob-value">{latest.confidenceLabs}%</span>
          </div>
          <p className="hint">Laboratory values</p>

          <div className="mt-16"><Status value="Report waiting for doctor review" /></div>
          <p className="mt-16"><Link to="/patient/result">View result →</Link></p>
        </div>
      </div>

      <div className="card mt-16">
        <div className="card-row">
          <h2>Recent examinations</h2>
          <Link className="small" to="/patient/history">View health history →</Link>
        </div>

        <table className="table mt-16">
          <thead>
            <tr>
              <th>Date</th>
              <th>Examination</th>
              <th>Stage (ultrasound)</th>
              <th>Stage (labs)</th>
              <th>Report</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {examinations.slice(0, 2).map((exam) => (
              <tr key={exam.id}>
                <td>{exam.date}, {exam.time}</td>
                <td>Labs + Ultrasound</td>
                <td><Stage value={exam.stageUltrasound} /></td>
                <td><Stage value={exam.stageLabs} /></td>
                <td><Status value={exam.report} /></td>
                <td>
                  <Link className="btn btn-ghost btn-sm teal" to={exam.report === "Reviewed" ? "/patient/report" : "/patient/result"}>
                    {exam.report === "Reviewed" ? "View report" : "View result"}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Disclaimer />
    </Layout>
  );
}
