import { Route, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import AppShell from "../layouts/AppShell";
import OrganisateurDashboard from "../pages/organisateur/dashboard/organisateur_dashboard";
import OrganisateurEvenements from "../pages/organisateur/evenements/organisateur_evenements";
import OrganisateurCreerEvenement from "../pages/organisateur/creer/CreerEvenement";
import DetailEvenement from "../pages/organisateur/detail/DetailEvenement";
import OrganisateurProfil from "../pages/organisateur/profil/OrganisateurProfil";

// Redirige vers la connexion si personne n'est connecté
function EspaceOrganisateur() {
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  if (!utilisateur) return <Navigate to="/connexion" replace />;
  return (
    <AppShell role="organisateur">
      <Outlet />
    </AppShell>
  );
}

export default function organisateurRoutes() {
  return (
    <>
      <Route path="/organisateur" element={<EspaceOrganisateur />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<OrganisateurDashboard />} />
        <Route path="evenements" element={<OrganisateurEvenements />} />
        <Route path="evenements/nouveau" element={<OrganisateurCreerEvenement />} />
        <Route path="evenements/:id" element={<DetailEvenement />} />
        <Route path="profil" element={<OrganisateurProfil />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Route>
    </>
  );
}
