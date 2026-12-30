import { Routes, Route } from 'react-router-dom';
import ComponentsTest from '../pages/ComponentsTest';
import publicRoutes from './publicRoutes';
import ParticipantRoutes from './participantRoutes';
import OrganisateurRoutes from './organisateurRoutes';
import administrateurRoutes from './administrateurRoutes';

export default function AppRoutes() {
  return (
    <Routes>
      {publicRoutes()}
      {administrateurRoutes()}
      <Route path="/participant/*" element={<ParticipantRoutes />} />
      <Route path="/organisateur/*" element={<OrganisateurRoutes />} />
      <Route path="/test" element={<ComponentsTest />} />
    </Routes>
  );
}