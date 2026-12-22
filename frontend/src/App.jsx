import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Onboarding from "./pages/Onboarding.jsx";
import PatientOverview from "./pages/PatientOverview.jsx";
import NewAnalysis from "./pages/NewAnalysis.jsx";
import Result from "./pages/Result.jsx";
import Report from "./pages/Report.jsx";
import History from "./pages/History.jsx";
import Compare from "./pages/Compare.jsx";
import Chat from "./pages/Chat.jsx";
import DoctorPatients from "./pages/DoctorPatients.jsx";
import DoctorMessages from "./pages/DoctorMessages.jsx";
import DoctorRecord from "./pages/DoctorRecord.jsx";
import DoctorHistory from "./pages/DoctorHistory.jsx";
import DoctorReview from "./pages/DoctorReview.jsx";

// One route per screen.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/patient/overview" element={<PatientOverview />} />
      <Route path="/patient/new-analysis" element={<NewAnalysis />} />
      <Route path="/patient/result" element={<Result />} />
      <Route path="/patient/report" element={<Report />} />
      <Route path="/patient/history" element={<History />} />
      <Route path="/patient/compare" element={<Compare />} />
      {/* My Doctor was removed; old links go to the overview instead */}
      <Route path="/patient/my-doctor" element={<Navigate to="/patient/overview" replace />} />
      <Route path="/patient/chat" element={<Chat />} />

      <Route path="/doctor/patients" element={<DoctorPatients />} />
      <Route path="/doctor/messages" element={<DoctorMessages />} />
      <Route path="/doctor/record" element={<DoctorRecord />} />
      <Route path="/doctor/history" element={<DoctorHistory />} />
      <Route path="/doctor/review" element={<DoctorReview />} />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
