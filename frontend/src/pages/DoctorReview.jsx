import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import Icon from "../components/Icon.jsx";
import { LabsTable, StageSummary } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";
import { draftReviewNotes, latest } from "../demoData.js";

const caseStatuses = ["Stable", "Needs follow-up", "Critical"];

// The doctor reviews the draft report: notes and a case status, then save.
export default function DoctorReview() {
  useRequireRole("Doctor");
  const navigate = useNavigate();
  const [notes, setNotes] = useState(draftReviewNotes);
  const [caseStatus, setCaseStatus] = useState("Needs follow-up");
  const [error, setError] = useState("");

  function save() {
    if (!caseStatus) {
      setError("A case status is required.");
      return;
    }
    navigate("/doctor/record");
  }

  return (
    <Layout role="Doctor">
      <Link className="back-link" to="/doctor/record">← Back to patient record</Link>

      <div className="page-head">
        <div>
          <h1 className="page-title">Review Report</h1>
          <p className="page-sub">Asmaa Shalapy · examination of {latest.date}</p>
        </div>
        <span className="badge badge-waiting" style={{ marginTop: 8 }}>Draft · waiting for your review</span>
      </div>

      <div className="grid mt-16" style={{ gridTemplateColumns: "1.1fr 1fr" }}>
        <div>
          <div className="card">
            <div className="card-row">
              <h2>System-generated report</h2>
              <span className="badge badge-plain">Locked · cannot be edited</span>
            </div>

            <div className="info-strip" style={{ padding: "16px 0 0", gridTemplateColumns: "1fr 1fr" }}>
              <div><div className="label">Patient</div><div className="value">Asmaa Shalapy</div></div>
              <div><div className="label">Examination date</div><div className="value">{latest.date}</div></div>
            </div>

            <LabsTable labs={latest.labs} />
            <div className="preview-box mt-16">B-mode liver ultrasound</div>
          </div>

          <div className="card">
            <h2>Estimated fibrosis stage</h2>
            <div className="grid grid-2 mt-16">
              <StageSummary label="From the ultrasound image" stage={latest.stageUltrasound} confidence={latest.confidenceUltrasound} />
              <StageSummary label="From the laboratory values" stage={latest.stageLabs} confidence={latest.confidenceLabs} />
            </div>
          </div>

          <div className="notice notice-info mt-16">
            <Icon name="info" />
            The AI output is a decision-support tool and does not replace the doctor's clinical judgment.
          </div>
        </div>

        <div className="card" style={{ alignSelf: "start" }}>
          <h2>Your review</h2>

          <div className="field">
            <label>Doctor notes</label>
            <textarea className="input" rows="7" value={notes} onChange={(event) => setNotes(event.target.value)} />
            <p className="hint">Written for the patient. The patient will read these notes in the report.</p>
          </div>

          <div className="field">
            <label>Case status</label>
            {caseStatuses.map((status) => (
              <div
                key={status}
                className={"radio-row" + (caseStatus === status ? " selected" : "")}
                onClick={() => setCaseStatus(status)}
              >
                <input type="radio" checked={caseStatus === status} onChange={() => setCaseStatus(status)} />
                {status}
              </div>
            ))}
          </div>

          {error && <div className="form-error">{error}</div>}

          <div className="notice notice-info mt-16">
            <Icon name="info" />
            Saving sets the report to Reviewed, records today's review date and makes the report visible to the patient. A
            case status is required.
          </div>

          <div className="row-gap mt-16">
            <button className="btn" onClick={save}>Save review</button>
            <button className="btn btn-ghost" onClick={() => navigate("/doctor/record")}>Cancel</button>
          </div>
        </div>
      </div>

      <p className="disclaimer">
        <Icon name="info" size={15} />
        Laboratory values, ultrasound image and AI result are locked. You can add notes and a case status only.
      </p>
    </Layout>
  );
}
