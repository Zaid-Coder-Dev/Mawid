import { Route } from 'react-router-dom';
import AdminDashboard from '../pages/administrateur/dashboard/AdminDashboard';
import Utilisateurs from '../pages/administrateur/utilisateurs/Utilisateurs';

export default function administrateurRoutes() {
  return (
    <>
      <Route path="administrateur/dashboard" element={<AdminDashboard />} />
      <Route path="administrateur/utilisateurs" element={<Utilisateurs />} />
    </>
  );
}
