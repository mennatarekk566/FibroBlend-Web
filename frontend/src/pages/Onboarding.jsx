import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, useRequireRole } from "../auth.js";
import { doctors } from "../demoData.js";

// The three welcome screens a patient sees right after logging in.
// Step 1 explains the flow, step 2 picks the doctor, step 3 is the start point.
export default function Onboarding() {
  useRequireRole("Patient");
  const navigate = useNavigate();
  const user = getUser();

  const [step, setStep] = useState(1);
  const [doctor, setDoctor] = useState("Dr. Omar Nabil");

  const firstName = (user?.fullName || "Asmaa").split(" ")[0];

  return (
    <div className="onboard">
      <div className="onboard-inner">
        <div className="onboard-brand">
          <img src="/logo-mark.png" alt="" style={{ height: 22 }} />
          <span>Fibro<b>Blend</b></span>
        </div>

        <h1 className="onboard-title">Welcome, {firstName}</h1>
        <p className="onboard-sub">Two quick steps and you're ready for your first analysis.</p>

        <div className="steps">
          <span className={"step " + (step === 1 ? "active" : "done")}>
            <span className={"step-dot big " + (step === 1 ? "now" : "tick")}>{step > 1 ? "✓" : "1"}</span>
            How it works
          </span>
          <span className="step-line" />
          <span className={"step " + (step === 2 ? "active" : step > 2 ? "done" : "")}>
            <span className={"step-dot big " + (step === 2 ? "now" : step > 2 ? "tick" : "")}>{step > 2 ? "✓" : "2"}</span>
            Choose your doctor
          </span>
          <span className="step-line" />
          <span className={"step " + (step === 3 ? "active" : "")}>
            <span className={"step-dot big " + (step === 3 ? "now" : "")}>3</span>
            Get started
          </span>
        </div>

        {step === 1 && (
          <div className="card">
            <h2>How FibroBlend works</h2>

            <div className="how-item">
              <span className="how-num">1</span>
              <div>
                <div className="how-title">Add your data</div>
                <p className="card-sub">Enter 5 blood test values and upload one liver ultrasound image.</p>
              </div>
            </div>

            <div className="how-item">
              <span className="how-num">2</span>
              <div>
                <div className="how-title">Get an AI estimate</div>
                <p className="card-sub">You receive a fibrosis stage (F0–F4) with a confidence score for the image and for the labs.</p>
              </div>
            </div>

            <div className="how-item">
              <span className="how-num">3</span>
              <div>
                <div className="how-title">Your doctor reviews</div>
                <p className="card-sub">Your doctor checks the report and adds notes. You read it after the review.</p>
              </div>
            </div>

            <div className="notice notice-info mt-16">
              The AI result is a decision-support tool. It does not replace your doctor's judgment.
            </div>

            <div className="onboard-actions">
              <button className="btn" onClick={() => setStep(2)}>Next</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="card">
            <h2>Choose one doctor to follow your case</h2>
            <p className="card-sub">Only your chosen doctor can see your examinations and chat with you.</p>

            <div className="grid grid-2 mt-16">
              {doctors.map((item) => {
                const selected = doctor === item.name;
                return (
                  <div
                    key={item.name}
                    className={"doctor-pick" + (selected ? " selected" : "")}
                    onClick={() => setDoctor(item.name)}
                  >
                    <span className="avatar" style={{ background: "#e3e9f7", color: "#3c4b8a" }}>
                      {item.name.replace("Dr. ", "").split(" ").map((part) => part[0]).join("")}
                    </span>
                    <div>
                      <div className="doctor-name">{item.name}</div>
                      <div className="small muted">{item.specialty}</div>
                    </div>
                    {selected && <span className="doctor-selected">Selected</span>}
                  </div>
                );
              })}
            </div>

            <div className="onboard-actions">
              <button className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>
              <div className="row-gap right">
                <button className="btn btn-ghost" onClick={() => { setDoctor(""); setStep(3); }}>Choose later</button>
                <button className="btn" onClick={() => setStep(3)}>Next</button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="card">
            <h2>You're all set</h2>
            <p className="card-sub">
              {doctor
                ? "Your doctor: " + doctor + ". Start with your most recent blood test and ultrasound image."
                : "You can choose your doctor later from My Doctor. Start with your most recent blood test and ultrasound image."}
            </p>

            <div className="grid grid-2 mt-16">
              <div className="dropzone" style={{ padding: "20px 18px", textAlign: "left" }}>
                <div className="how-title">Laboratory results</div>
                <p className="card-sub">ALT, AST, Albumin, Bilirubin and Platelet count</p>
              </div>
              <div className="dropzone" style={{ padding: "20px 18px", textAlign: "left" }}>
                <div className="how-title">Ultrasound image</div>
                <p className="card-sub">B-mode liver image in JPEG or PNG format</p>
              </div>
            </div>

            <div className="onboard-actions">
              <button className="btn btn-ghost" onClick={() => setStep(2)}>Back</button>
              <div className="row-gap right">
                <button className="btn btn-ghost" onClick={() => navigate("/patient/overview")}>Go to overview</button>
                <button className="btn" onClick={() => navigate("/patient/new-analysis")}>Start my first analysis</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
