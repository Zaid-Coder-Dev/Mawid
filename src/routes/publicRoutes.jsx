
import { Route } from 'react-router-dom';
import Connexion from '../pages/public/auth/connexion/Connexion';
import CreerCompte from '../pages/public/auth/creerCompte/CreerCompte';
import MotDePasseOublie from '../pages/public/auth/motDePasseOublie/MotDePasseOublie';
import LienEnvoye from '../pages/public/auth/LienEnvoye/LienEnvoye';
import NouveauMotDePasse from '../pages/public/auth/NouveauMotDePasse/NouveauMotDePasse';
import Accueil from '../pages/public/accueil/Accueil';
import Evenements from '../pages/public/evenements/Evenements';
import DetailEvenement from '../pages/public/detailEvenement/DetailEvenement';
import Apropos from '../pages/public/apropos/Apropos';
export default function publicRoutes() {
  return (
    <>
      <Route path="/connexion" element={<Connexion />} />
      <Route path="/creer-un-compte" element={<CreerCompte />} />
      <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
      <Route path="/lien-envoye" element={<LienEnvoye />} />
      <Route path="/nouveau-mot-de-passe" element={<NouveauMotDePasse />} />
      {/* ////////////////////////////////////////////////////////////// */}
      <Route path="/" element={<Accueil />} />
      <Route path="/evenements" element={<Evenements/>} />
      <Route path="/evenements/:id" element={<DetailEvenement />} />
      <Route path="/a-propos" element={<Apropos />} />
    </>
  );
}