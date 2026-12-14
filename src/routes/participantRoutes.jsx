import { Routes, Route } from "react-router-dom";
import ParticipantDashboard from "../pages/participant/ParticipantDashboard";

export default function ParticipantRoutes() {
  return (
    <Routes>
      <Route path="dashboard" element={<ParticipantDashboard />} />
    </Routes>
  );
}