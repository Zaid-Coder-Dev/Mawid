import { useState } from 'react';
import { Card } from '../../../components/cards';
import Ligne from './Ligne';
import FormulaireMotDePasse from './FormulaireMotDePasse';

function Compte(props) {
  const [modification, setModification] = useState(false);
  const [message, setMessage] = useState('');

  function ouvrir() {
    setMessage('');
    setModification(true);
  }

  function reussir() {
    setModification(false);
    setMessage('Mot de passe modifié.');
  }

  return (
    <Card title="Sécurité">
      {modification ? (
        <FormulaireMotDePasse
          utilisateur={props.utilisateur}
          onAnnuler={() => setModification(false)}
          onReussi={reussir}
        />
      ) : (
        <>
          <Ligne label="Mot de passe">
            <div className="profil_value_ligne">
              <span>••••••••</span>
              <button type="button" className="profil_lien" onClick={ouvrir}>Changer</button>
            </div>
          </Ligne>
          {message && <p className="profil_succes">{message}</p>}
        </>
      )}
    </Card>
  );
}

export default Compte;
