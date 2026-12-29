import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ComponentsTest from '../pages/ComponentsTest';
import ParticipantRoutes from './participantRoutes';
import OrganisateurRoutes from './organisateurRoutes';

import Accueil from '../pages/public/accueil/Accueil';
import Evenements from '../pages/public/evenements/Evenements';
import Connexion from '../pages/public/auth/connexion/Connexion';
import CreerCompte from '../pages/public/auth/creerCompte/CreerCompte';
import MotDePasseOublie from '../pages/public/auth/motDePasseOublie/MotDePasseOublie';
import LienEnvoye from '../pages/public/auth/LienEnvoye/LienEnvoye';
import NouveauMotDePasse from '../pages/public/auth/NouveauMotDePasse/NouveauMotDePasse';

// Bloque l'accès si l'utilisateur n'est pas connecté avec le bon rôle
function RoutePrivee({ role, children }) {
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  if (!utilisateur || utilisateur.role !== role) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Pages publiques */}
      <Route path="/" element={<Accueil />} />
      <Route path="/evenements" element={<Evenements />} />
      <Route path="/login" element={<Connexion />} />
      <Route path="/connexion" element={<Navigate to="/login" replace />} />
      <Route path="/creer-un-compte" element={<CreerCompte />} />
      <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
      <Route path="/lien-envoye" element={<LienEnvoye />} />
      <Route path="/nouveau-mot-de-passe" element={<NouveauMotDePasse />} />
      <Route path="/test" element={<ComponentsTest />} />

      {/* Pages privées */}
      <Route
        path="/participant/*"
        element={
          <RoutePrivee role="participant">
            <ParticipantRoutes />
          </RoutePrivee>
        }
      />
      <Route
        path="/organisateur/*"
        element={
          <RoutePrivee role="organisateur">
            <OrganisateurRoutes />
          </RoutePrivee>
        }
      />
    </Routes>
  );
}
