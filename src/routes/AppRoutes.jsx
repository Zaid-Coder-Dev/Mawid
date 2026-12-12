import { Routes, Route, Navigate } from 'react-router-dom';
import ComponentsTest from '../pages/ComponentsTest';

// Importations des composants de routes (sans les parenthèses)
import ParticipantRoutes from './participantRoutes';
import OrganisateurRoutes from './organisateurRoutes';
import AdministrateurRoutes from './administrateurRoutes';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Route de test */}
      <Route path="/test" element={<ComponentsTest />} />

      {/* Sous-routeurs montés sur leurs chemins respectifs */}
      <Route path="/participant/*" element={<ParticipantRoutes />} />
      <Route path="/organisateur/*" element={<OrganisateurRoutes />} />
      <Route path="/administrateur/*" element={<AdministrateurRoutes />} />

      {/* Page d'accueil ou redirection par défaut */}
      <Route path="/" element={<Navigate to="/participant/dashboard" replace />} />
    </Routes>
  );
}