import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { Disclaimer, PageHead, Probabilities, StageSummary } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";
import { latest, stageNames } from "../demoData.js";

// The analysis result for the newest examination.
export default function Result() {
  useRequireRole("Patient");

  return (
    <Layout role="Patient">
      <PageHead
        title="Analysis Result"
        sub={"Examination of " + latest.date + ", " + latest.time}
        right={<span className="badge badge-reviewed" style={{ marginTop: 8 }}>Analysis complete</span>}
      />

      <div className="grid grid-2-1 mt-16">
        <div className="card">
          <h2>Estimated fibrosis stage</h2>
          <p className="card-sub">
            The system gives one estimate from the ultrasound image and one from the laboratory values. They are shown
            separately.
          </p>

          <div className="mt-16" style={{ display: "grid", gap: 12 }}>
            <StageSummary label="From the ultrasound image" stage={latest.stageUltrasound} confidence={latest.confidenceUltrasound} />
            <StageSummary label="From the laboratory values" stage={latest.stageLabs} confidence={latest.confidenceLabs} />
          </div>

          <div className="grid mt-16" style={{ gap: 10, gridTemplateColumns: "repeat(5, 1fr)" }}>
            {Object.keys(stageNames).map((stage) => (
              <div
                key={stage}
                className={"stage stage-" + stage.toLowerCase()}
                style={{ flexDirection: "column", padding: "10px 6px", opacity: stage === latest.stageUltrasound ? 1 : 0.55, border: stage === latest.stageUltrasound ? "2px solid #1b3a54" : "none" }}
              >
                <span>{stage}</span>
                <span style={{ fontSize: 11, fontWeight: 600 }}>{stageNames[stage]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2>Your report</h2>
          <div className="mt-16"><span className="badge badge-waiting">Waiting for doctor review</span></div>
          <p className="card-sub mt-16">
            A draft medical report was created. Your doctor Dr. Omar Nabil will review it and add notes. You can read it
            after the review.
          </p>

          <div className="mt-22" style={{ display: "grid", gap: 10 }}>
            <Link className="btn btn-block" to="/patient/report">View report</Link>
            <Link className="btn btn-ghost btn-block" to="/patient/overview">Back to overview</Link>
          </div>
        </div>
      </div>

      <div className="grid grid-2 mt-16">
        <Probabilities title="Probabilities: ultrasound image" values={latest.probabilitiesUltrasound} />
        <Probabilities title="Probabilities: laboratory values" values={latest.probabilitiesLabs} />
      </div>

      <Disclaimer text="This result is produced by AI. It is a decision-support tool and does not replace the doctor's clinical judgment." />
    </Layout>
  );
}
