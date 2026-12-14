import { Route, Routes, Navigate } from "react-router-dom";
import AppShell from "../layouts/AppShell";

import OrganisateurDashboard from "../pages/organisateur/dashboard/organisateur_dashboard";
import OrganisateurEvenements from "../pages/organisateur/evenements/organisateur_evenements";
import OrganisateurCreerEvenement from "../pages/organisateur/creer/CreerEvenement";
import DetailEvenement from "../pages/organisateur/detail/DetailEvenement";
import ModifierEvenement from "../pages/organisateur/modifier/ModifierEvenement";
import OrganisateurProfil from "../pages/organisateur/profil/OrganisateurProfil";

export default function OrganisateurRoutes() {
  return (
    <Routes>
      <Route index element={<Navigate to="dashboard" replace />} />

      <Route
        path="dashboard"
        element={
          <AppShell role="organisateur">
            <OrganisateurDashboard />
          </AppShell>
        }
      />

      <Route
        path="evenements"
        element={
          <AppShell role="organisateur">
            <OrganisateurEvenements />
          </AppShell>
        }
      />

      <Route
        path="evenements/nouveau"
        element={
          <AppShell role="organisateur">
            <OrganisateurCreerEvenement />
          </AppShell>
        }
      />

      <Route
        path="evenements/:id"
        element={
          <AppShell role="organisateur">
            <DetailEvenement />
          </AppShell>
        }
      />

      <Route
        path="evenements/:id/modifier"
        element={
          <AppShell role="organisateur">
            <ModifierEvenement />
          </AppShell>
        }
      />

      <Route
        path="profil"
        element={
          <AppShell role="organisateur">
            <OrganisateurProfil />
          </AppShell>
        }
      />

      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
}