import { useState } from 'react';
import { Calendar, Lock } from 'lucide-react';
import { Card } from '../../../components/cards';
import { SecondaryButton } from '../../../components/buttons';
import InfoLine from './InfoLine';
import FormulaireMotDePasse from './FormulaireMotDePasse';

function MonCompte(props) {
  const [modification, setModification] = useState(false);
  const [message, setMessage] = useState('');
  const membreDepuis = props.utilisateur.dateInscription.split('-').reverse().join('/');

  function ouvrir() {
    setMessage('');
    setModification(true);
  }

  function reussir() {
    setModification(false);
    setMessage('Mot de passe modifié.');
  }

  return (
    <Card>
      <div className="profil_title">
        <h2>Mon compte</h2>
      </div>
      <InfoLine Icon={Calendar} label="Membre depuis" value={membreDepuis} />
      <InfoLine Icon={Lock} label="Mot de passe" value="••••••••" />

      {message && <p className="profil_succes">{message}</p>}

      {modification ? (
        <FormulaireMotDePasse
          utilisateur={props.utilisateur}
          onAnnuler={() => setModification(false)}
          onReussi={reussir}
        />
      ) : (
        <SecondaryButton text="Modifier le mot de passe" onClick={ouvrir} />
      )}
    </Card>
  );
}

export default MonCompte;
