import RoutePrivee from './RoutePrivee';
import { Route } from 'react-router-dom';
import AppShell from '../layouts/AppShell';
import TableauDeBord from '../pages/organisateur/tableauDeBord/TableauDeBord';
import MesEvenements from '../pages/organisateur/mesEvenements/MesEvenements';
import CreerEvenement from '../pages/organisateur/creerEvenement/CreerEvenement';
import GererEvenement from '../pages/organisateur/gererEvenement/GererEvenement';
import Profile from '../pages/profile/Profile';

export default function organisateurRoutes() {
  return (
    <>
      <Route element={<RoutePrivee role="organisateur" />}>
        <Route path="organisateur/dashboard" element={<AppShell><TableauDeBord /></AppShell>} />
        <Route path="organisateur/evenements" element={<AppShell><MesEvenements /></AppShell>} />
        <Route path="organisateur/nouvel-evenement" element={<AppShell><CreerEvenement /></AppShell>} />
        <Route path="organisateur/evenements/:id" element={<AppShell><GererEvenement /></AppShell>} />
        <Route path="organisateur/profile" element={<Profile />} />
      </Route>
    </>
  );
}
