import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import Icon from "../components/Icon.jsx";
import { Disclaimer, PageHead, Stage, Status } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";
import { doctorPatients } from "../demoData.js";

// The doctor's list of the patients who chose them.
export default function DoctorPatients() {
  useRequireRole("Doctor");
  const navigate = useNavigate();
  const waiting = doctorPatients.filter((patient) => patient.report.includes("Waiting")).length;

  return (
    <Layout role="Doctor">
      <PageHead title="My Patients" sub="Patients who chose you as their doctor." />

      <div className="grid grid-2 mt-16">
        <div className="mini-card">
          <span className="mini-icon"><Icon name="users" /></span>
          <span>
            <span className="mini-label">Patients</span>
            <span className="mini-value">{doctorPatients.length}</span>
          </span>
        </div>
        <div className="mini-card">
          <span className="mini-icon" style={{ background: "#fdf6e8", color: "#b0741a" }}><Icon name="file" /></span>
          <span>
            <span className="mini-label">Reports waiting for your review</span>
            <span className="mini-value">{waiting}</span>
          </span>
        </div>
      </div>

      <div className="card mt-16">
        <h2>Patient list</h2>

        <table className="table mt-16">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Last examination</th>
              <th>Stage (ultrasound)</th>
              <th>Stage (labs)</th>
              <th>Report</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {doctorPatients.map((patient) => {
              const waitingRow = patient.report.includes("Waiting");
              return (
                <tr key={patient.name}>
                  <td className="strong">{patient.name}</td>
                  <td>{patient.lastExam}</td>
                  <td><Stage value={patient.stageUltrasound} /></td>
                  <td><Stage value={patient.stageLabs} /></td>
                  <td><Status value={patient.report} /></td>
                  <td>
                    <button
                      className={"btn btn-sm " + (waitingRow ? "" : "btn-ghost teal")}
                      onClick={() => navigate("/doctor/record")}
                    >
                      Open record
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <p className="hint mt-16">
          You can see only the patients who chose you. If no patient has chosen you yet, this list shows "No patients yet".
        </p>
      </div>

      <Disclaimer />
    </Layout>
  );
}
