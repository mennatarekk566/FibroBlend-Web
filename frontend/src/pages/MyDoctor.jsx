import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import Icon from "../components/Icon.jsx";
import { Disclaimer, PageHead } from "../components/ui.jsx";
import { useRequireRole } from "../auth.js";
import { doctors } from "../demoData.js";

// The patient chooses the one doctor who follows their case.
export default function MyDoctor() {
  useRequireRole("Patient");
  const [chosen, setChosen] = useState(doctors.find((doctor) => doctor.mine).name);

  return (
    <Layout role="Patient">
      <PageHead title="My Doctor" sub="Choose one doctor to follow your case." />

      <div className="notice notice-info mt-16">
        <Icon name="info" />
        Your chosen doctor can see your examinations and reports, and can chat with you. Other doctors cannot see your data.
      </div>

      <div className="grid grid-2 mt-16">
        {doctors.map((doctor) => {
          const isMine = chosen === doctor.name;
          const initials = doctor.name.replace("Dr. ", "").split(" ").map((part) => part[0]).join("");

          return (
            <div
              className="card"
              key={doctor.name}
              style={isMine ? { border: "2px solid #0e7c73", background: "#f4fbfa" } : {}}
            >
              <div className="card-row">
                <div className="row-gap">
                  <span className="avatar" style={{ background: "#e3e9f7", color: "#3c4b8a" }}>{initials}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>{doctor.name}</div>
                    <div className="small muted">{doctor.specialty}</div>
                  </div>
                </div>
                {isMine && <span className="badge badge-reviewed">Your doctor</span>}
              </div>

              <div className="mt-22">
                {isMine ? (
                  <Link className="btn btn-sm" to="/patient/chat">Chat with doctor</Link>
                ) : (
                  <button className="btn btn-ghost btn-sm teal" onClick={() => setChosen(doctor.name)}>Choose doctor</button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Disclaimer />
    </Layout>
  );
}
