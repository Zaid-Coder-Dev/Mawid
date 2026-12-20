import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import AppShell from '../../layouts/AppShell';
import EnTete from './components/EnTete';
import Apercu from './components/Apercu';
import FormulaireProfil from './components/FormulaireProfil';
import Compte from './components/Compte';
import './Profile.css';

function Profile() {
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const [modification, setModification] = useState(false);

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
        <EnTete
          utilisateur={utilisateur}
          modification={modification}
          onModifier={() => setModification(true)}
        />

        {modification ? (
          <FormulaireProfil utilisateur={utilisateur} onFermer={() => setModification(false)} />
        ) : (
          <Apercu utilisateur={utilisateur} />
        )}

        <Compte utilisateur={utilisateur} />
      </div>
    </AppShell>
  );
}

export default Profile;
