import RoutePrivee from './RoutePrivee';
import { Route } from 'react-router-dom';
import AdminDashboard from '../pages/administrateur/dashboard/AdminDashboard';
import Utilisateurs from '../pages/administrateur/utilisateurs/Utilisateurs';
import Gestion from '../pages/administrateur/gestion/Gestion';
import Profile from '../pages/profile/Profile';

export default function administrateurRoutes() {
  return (
    <>
      <Route element={<RoutePrivee role="administrateur" />}>
        <Route path="administrateur/dashboard" element={<AdminDashboard />} />
        <Route path="administrateur/utilisateurs" element={<Utilisateurs />} />
        <Route path="administrateur/gestion/inscriptions" element={<Gestion onglet="inscriptions" />} />
        <Route path="administrateur/gestion/paiements" element={<Gestion onglet="paiements" />} />
        <Route path="administrateur/gestion/evaluations" element={<Gestion onglet="evaluations" />} />
        <Route path="administrateur/profile" element={<Profile/>} />

      </Route>
    </>
  );
}
