import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';

import OrganisateurDashboard from '../pages/organisateur/organisateur_dashboard';
import OrganisateurEvenements from '../pages/organisateur/organisateur_evenements';
import OrganisateurCreerEvenement from '../pages/organisateur/creer_evenement';
import DetailEvenement from '../pages/organisateur/DetailEvenement';
import DetailSession from '../pages/organisateur/DetailSession'; 
import DetailParticipants from '../pages/organisateur/DetailParticipants'; 
import DetailInscriptions from '../pages/organisateur/DetailInscriptions'; 
import DetailEvaluations from '../pages/organisateur/DetailEvaluations'; 
import DetailStatistiques from '../pages/organisateur/DetailStatistiques'; 
import ModifierEvenement from '../pages/organisateur/ModifierEvenement'; // ✅ Import de la page Modifier
import ToutesNotifications from '../pages/organisateur/ToutesNotifications';
import OrganisateurProfil from '../pages/organisateur/OrganisateurProfil';

export default function OrganisateurRoutes() {
  return (
    <Routes>
      <Route index element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<OrganisateurDashboard />} />
      <Route path="evenements" element={<OrganisateurEvenements />} />
      <Route path="evenements/nouveau" element={<OrganisateurCreerEvenement />} />
      
      {/* Détail de l'événement */}
      <Route path="evenements/:id" element={<DetailEvenement />} />
      
      {/* ✅ NOUVELLE ROUTE : Modifier un événement */}
      <Route path="evenements/:id/modifier" element={<ModifierEvenement />} />
      
      {/* Autres sous-routes (si vous les avez ajoutées en tant que pages indépendantes) */}
      <Route path="evenements/:id/sessions" element={<DetailSession />} />
      <Route path="evenements/:id/participants" element={<DetailParticipants />} />
      <Route path="evenements/:id/inscriptions" element={<DetailInscriptions />} />
      <Route path="evenements/:id/evaluations" element={<DetailEvaluations />} />
      <Route path="evenements/:id/statistiques" element={<DetailStatistiques />} />
      <Route path="notifications" element={<ToutesNotifications />} />
      <Route path="profil" element={<OrganisateurProfil />} />

      {/* Route 404 */}
      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
}