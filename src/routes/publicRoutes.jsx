

// import { Routes, Route, Navigate } from 'react-router-dom';

// // Importations de vos pages
// import Dashboard from '../pages/organisateur/dashboard/Dashboard';
// import MesEvenements from '../pages/organisateur/evenements/MesEvenements';
// import CreerEvenement from '../pages/organisateur/evenements/CreerEvenement';
// import DetailEvenement from '../pages/organisateur/evenements/DetailEvenement';
// import ModifierEvenement from '../pages/organisateur/evenements/ModifierEvenement';
// import InscritsEvenement from '../pages/organisateur/evenements/InscritsEvenement';
// import PresenceEvenement from '../pages/organisateur/evenements/PresenceEvenement';
// import ProchainesSessions from '../pages/organisateur/sessions/ProchainesSessions';
// import Participants from '../pages/organisateur/participants/Participants';
// import Revenus from '../pages/organisateur/revenus/Revenus';
// import Profil from '../pages/organisateur/profil/Profil';
// import Parametres from '../pages/organisateur/parametres/Parametres';

// export default function OrganisateurRoutes() {
//   return (
//     <Routes>
//       {/* Redirection automatique de /organisateur vers /organisateur/dashboard */}
//       <Route path="/" element={<Navigate to="/organisateur/dashboard" replace />} />

//       <Route path="/dashboard" element={<Dashboard />} />
//       <Route path="/mes-evenements" element={<MesEvenements />} />
//       <Route path="/creer-un-evenement" element={<CreerEvenement />} />
      
//       {/* Routes avec paramètres dynamiques (:id) */}
//       <Route path="/evenements/:id" element={<DetailEvenement />} />
//       <Route path="/evenements/:id/modifier" element={<ModifierEvenement />} />
//       <Route path="/evenements/:id/inscrits" element={<InscritsEvenement />} />
//       <Route path="/evenements/:id/presence" element={<PresenceEvenement />} />
      
//       {/* Autres routes */}
//       <Route path="/sessions" element={<ProchainesSessions />} />
//       <Route path="/participants" element={<Participants />} />
//       <Route path="/revenus" element={<Revenus />} />
//       <Route path="/profil" element={<Profil />} />
//       <Route path="/parametres" element={<Parametres />} />

//       {/* Route 404 locale : si la page n'existe pas, on redirige vers le dashboard */}
//       <Route path="*" element={<Navigate to="/organisateur/dashboard" replace />} />
//     </Routes>
//   );
// }