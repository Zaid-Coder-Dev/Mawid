import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import AppShell from '../../layouts/AppShell';
import CarteProfil from './components/CarteProfil';
import CarteInfos from './components/CarteInfos';
import PageTitle from '../../components/titles';
import Compte from './components/Compte';
import './Profile.css';

function Profile() {
  const utilisateur = useSelector((state) => state.auth.utilisateur);

  if (!utilisateur) {
    return (
      <AppShell>
        <p>
          <Link to="/connexion">Connectez-vous</Link> pour voir votre profil.
        </p>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="profil">
        <PageTitle title="Mon compte" />
        <CarteProfil />

        <CarteInfos />

        <Compte utilisateur={utilisateur} />
      </div>
    </AppShell>
  );
}

export default Profile;
