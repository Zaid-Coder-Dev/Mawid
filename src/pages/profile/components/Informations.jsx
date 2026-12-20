import { useState } from 'react';
import { User, Mail, Phone, MapPin } from 'lucide-react';
import { Card } from '../../../components/cards';
import { PrimaryButton } from '../../../components/buttons';
import InfoLine from './InfoLine';
import FormulaireInfos from './FormulaireInfos';

function Informations(props) {
  const utilisateur = props.utilisateur;
  const [modification, setModification] = useState(false);

  return (
    <Card>
      <div className="profil_title">
        <h2>Informations personnelles</h2>
        {!modification && <PrimaryButton text="Modifier" onClick={() => setModification(true)} />}
      </div>

      {modification ? (
        <FormulaireInfos utilisateur={utilisateur} onFermer={() => setModification(false)} />
      ) : (
        <div>
          <InfoLine Icon={User} label="Nom complet" value={utilisateur.prenom + ' ' + utilisateur.nom} />
          <InfoLine Icon={Mail} label="Email" value={utilisateur.email} />
          <InfoLine Icon={Phone} label="Téléphone" value={utilisateur.telephone || 'Non renseigné'} />
          <InfoLine Icon={MapPin} label="Ville" value={utilisateur.ville || 'Non renseigné'} />
        </div>
      )}
    </Card>
  );
}

export default Informations;
