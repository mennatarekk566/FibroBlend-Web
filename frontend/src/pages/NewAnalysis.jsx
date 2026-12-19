import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import Icon from "../components/Icon.jsx";
import { Disclaimer, LabsTable, PageHead } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";

const emptyLabs = { alt: "", ast: "58", albumin: "", bilirubin: "1.4", platelets: "148" };

// New analysis, in three steps: laboratory results, ultrasound image, review.
export default function NewAnalysis() {
  useRequireRole("Patient");
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [labs, setLabs] = useState(emptyLabs);
  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState("");

  // Step 1: every value must be filled in and must be a number.
  function goToUltrasound() {
    const found = {};
    const labels = { alt: "ALT", ast: "AST", albumin: "Albumin", bilirubin: "Bilirubin", platelets: "Platelet count" };

    Object.keys(labels).forEach((key) => {
      const value = String(labs[key]).trim();
      if (value === "") found[key] = labels[key] + " is required.";
      else if (Number.isNaN(Number(value))) found[key] = labels[key] + " must be a number.";
    });

    setErrors(found);
    if (Object.keys(found).length === 0) setStep(2);
  }

  function setValue(key, value) {
    setLabs({ ...labs, [key]: value });
    setErrors({ ...errors, [key]: undefined });
  }

  return (
    <Layout role="Patient">
      <PageHead
        title="New Analysis"
        sub={
          step === 1
            ? "Enter the laboratory results of your new examination."
            : step === 2
            ? "Upload the B-mode liver ultrasound image of this examination."
            : "Check your data, then request the AI analysis."
        }
      />

      <div className="steps">
        <span className={"step " + (step === 1 ? "active" : "done")}>
          <span className="step-dot">{step > 1 ? "✓" : "1"}</span> Laboratory results
        </span>
        <span className="step-line" />
        <span className={"step " + (step === 2 ? "active" : step > 2 ? "done" : "")}>
          <span className="step-dot">{step > 2 ? "✓" : "2"}</span> Ultrasound image
        </span>
        <span className="step-line" />
        <span className={"step " + (step === 3 ? "active" : "")}>
          <span className="step-dot">3</span> Review and analyze
        </span>
      </div>

      {step === 1 && (
        <div className="card">
          <h2>Laboratory results</h2>
          <p className="card-sub">All five values are required. Use numbers only.</p>

          {Object.keys(errors).length > 0 && (
            <div className="form-error mt-16">
              <Icon name="info" /> {Object.keys(errors).length} values need correction before you can continue.
            </div>
          )}

          <div className="grid grid-2">
            <div className="field">
              <label>ALT (U/L)</label>
              <input className={"input" + (errors.alt ? " error" : "")} value={labs.alt} onChange={(e) => setValue("alt", e.target.value)} />
              {errors.alt ? <p className="field-error">{errors.alt}</p> : <p className="hint">Number only</p>}
            </div>

            <div className="field">
              <label>AST (U/L)</label>
              <input className={"input" + (errors.ast ? " error" : "")} value={labs.ast} onChange={(e) => setValue("ast", e.target.value)} />
              {errors.ast ? <p className="field-error">{errors.ast}</p> : <p className="hint">Number only</p>}
            </div>

            <div className="field">
              <label>Albumin (g/dL)</label>
              <input className={"input" + (errors.albumin ? " error" : "")} placeholder="e.g. 3.6" value={labs.albumin} onChange={(e) => setValue("albumin", e.target.value)} />
              {errors.albumin ? <p className="field-error">{errors.albumin}</p> : <p className="hint">Number only</p>}
            </div>

            <div className="field">
              <label>Bilirubin (mg/dL)</label>
              <input className={"input" + (errors.bilirubin ? " error" : "")} value={labs.bilirubin} onChange={(e) => setValue("bilirubin", e.target.value)} />
              {errors.bilirubin ? <p className="field-error">{errors.bilirubin}</p> : <p className="hint">Number only</p>}
            </div>

            <div className="field">
              <label>Platelet count (×10³/µL)</label>
              <input className={"input" + (errors.platelets ? " error" : "")} value={labs.platelets} onChange={(e) => setValue("platelets", e.target.value)} />
              {errors.platelets ? <p className="field-error">{errors.platelets}</p> : <p className="hint">Number only</p>}
            </div>

            <div className="field">
              <label>Examination date</label>
              <input className="input" value="12 Nov 2026" disabled />
              <p className="hint">Set automatically when you save</p>
            </div>
          </div>

          <div className="card-row mt-22">
            <button className="btn btn-ghost" onClick={() => navigate("/patient/overview")}>Cancel</button>
            <button className="btn" onClick={goToUltrasound}>Next: Upload ultrasound</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <h2>Ultrasound image</h2>
          <p className="card-sub">Upload one B-mode liver ultrasound image in JPEG or PNG format.</p>

          <div className="grid grid-2 mt-16">
            <label className="dropzone" style={{ cursor: "pointer", display: "block" }}>
              <Icon name="image" size={26} />
              <strong>Drag &amp; drop your image here</strong>
              <span className="small">or <span className="browse">browse files</span></span>
              <span className="small muted">JPEG or PNG only · up to 10 MB</span>
              <input
                type="file"
                accept="image/png,image/jpeg"
                style={{ display: "none" }}
                onChange={(e) => setFileName(e.target.files[0]?.name || "")}
              />
            </label>

            <div>
              <p className="small" style={{ fontWeight: 600 }}>Selected image</p>
              <div className="preview-box mt-16">
                {fileName ? "Preview" : "No image selected yet"}
              </div>
              {fileName && (
                <div className="card-row mt-16">
                  <span className="small">{fileName}</span>
                  <button className="btn btn-ghost btn-sm" onClick={() => setFileName("")}>Remove</button>
                </div>
              )}
            </div>
          </div>

          <div className="notice notice-info mt-16">
            Files that are not JPEG or PNG, or are larger than the allowed size, are rejected with an error message.
          </div>

          <div className="card-row mt-22">
            <button className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>
            <button className="btn" onClick={() => setStep(3)}>Save and continue</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <>
          <div className="notice notice-ok">
            <Icon name="check" />
            <span>
              <strong>Saved.</strong> Your laboratory results and ultrasound image are stored with the examination date 12 Nov 2026.
            </span>
            <span className="badge badge-waiting right">Waiting for analysis</span>
          </div>

          <div className="grid grid-2 mt-16">
            <div className="card">
              <div className="card-row">
                <h2>Laboratory results</h2>
                <button className="btn btn-ghost btn-sm teal" onClick={() => setStep(1)}>Edit</button>
              </div>
              <LabsTable labs={{ ...labs, alt: Number(labs.alt), ast: Number(labs.ast), albumin: Number(labs.albumin), bilirubin: Number(labs.bilirubin), platelets: Number(labs.platelets) }} />
            </div>

            <div className="card">
              <div className="card-row">
                <h2>Ultrasound image</h2>
                <button className="btn btn-ghost btn-sm teal" onClick={() => setStep(2)}>Replace</button>
              </div>
              <div className="preview-box mt-16">{fileName || "liver_ultrasound_12nov.png"}</div>
              <p className="hint">B-mode liver ultrasound · PNG · 1.2 MB</p>
            </div>
          </div>

          <div className="notice notice-info mt-16">
            <Icon name="info" />
            The system analyzes the ultrasound image and the laboratory values and gives an estimated stage with a
            confidence score for each. A draft medical report is created and sent to your doctor for review.
          </div>

          <div className="card-row mt-22">
            <button className="btn btn-ghost" onClick={() => setStep(2)}>Back</button>
            <button className="btn" onClick={() => navigate("/patient/result")}>Request AI analysis</button>
          </div>
        </>
      )}

      <Disclaimer />
    </Layout>
  );
}
