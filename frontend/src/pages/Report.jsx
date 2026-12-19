import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { Disclaimer, LabsTable, PageHead, StageSummary } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";
import { examinations, reviewedReport, stageNames } from "../demoData.js";

// The medical report of the reviewed examination (15 Oct 2026).
export default function Report() {
  useRequireRole("Patient");
  const exam = examinations[1];

  return (
    <Layout role="Patient">
      <Link className="back-link" to="/patient/history">← Back to Health History</Link>
      <PageHead
        title="Medical Report"
        sub={"Examination of " + exam.date}
        right={<span className="badge badge-reviewed" style={{ marginTop: 8 }}>Reviewed by doctor</span>}
      />

      <div className="card mt-16">
        <div className="info-strip" style={{ padding: 0 }}>
          <div><div className="label">Patient</div><div className="value">Asmaa Shalapy</div></div>
          <div><div className="label">Examination date</div><div className="value">{exam.date}</div></div>
          <div><div className="label">Doctor</div><div className="value">{reviewedReport.doctor}</div></div>
          <div><div className="label">Review date</div><div className="value">{reviewedReport.reviewDate}</div></div>
        </div>
      </div>

      <div className="grid grid-2 mt-16">
        <div className="card">
          <h2>Laboratory results</h2>
          <LabsTable labs={exam.labs} />
        </div>

        <div className="card">
          <h2>Ultrasound image</h2>
          <div className="preview-box mt-16">B-mode liver ultrasound</div>
        </div>
      </div>

      <div className="card mt-16">
        <h2>Estimated fibrosis stage</h2>
        <div className="grid grid-2 mt-16">
          <StageSummary label="From the ultrasound image" stage={exam.stageUltrasound} confidence={exam.confidenceUltrasound} />
          <StageSummary label="From the laboratory values" stage={exam.stageLabs} confidence={exam.confidenceLabs} />
        </div>
      </div>

      <div className="card mt-16">
        <h2>What these results mean</h2>
        <p className="card-sub">
          The computer program estimates that the liver shows a {stageNames[exam.stageUltrasound].toLowerCase()} level of
          scarring, called fibrosis (stage {exam.stageUltrasound} on a scale from F0 to F4). The estimate uses your blood
          test values and your ultrasound image. It is an aid for your doctor and is not a final diagnosis. Your doctor
          will explain what it means for you.
        </p>
      </div>

      <div className="card mt-16">
        <div className="card-row">
          <h2>Doctor review</h2>
          <span className="badge badge-waiting">Case status: {reviewedReport.caseStatus}</span>
        </div>
        <div className="notice notice-info mt-16">{reviewedReport.notes}</div>
        <p className="hint mt-16">Reviewed by {reviewedReport.doctor} on {reviewedReport.reviewDate}</p>
      </div>

      <div className="row-gap mt-22">
        <Link className="btn" to="/patient/chat">Chat with doctor</Link>
        <Link className="btn btn-ghost" to="/patient/history">Back to Health History</Link>
      </div>

      <Disclaimer />
    </Layout>
  );
}
