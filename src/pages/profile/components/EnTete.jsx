import { Avatar } from '../../../components/tags';
import { SecondaryButton } from '../../../components/buttons';

const roles = {
  participant: 'Participant',
  organisateur: 'Organisateur',
  administrateur: 'Administrateur',
};

function EnTete(props) {
  const utilisateur = props.utilisateur;
  const initiales = utilisateur.prenom[0] + utilisateur.nom[0];
  const membreDepuis = utilisateur.dateInscription.split('-').reverse().join('/');

  return (
    <section className="profil_banner">
      <i className="profil_blob profil_blob_1"></i>
      <i className="profil_blob profil_blob_2"></i>
      <i className="profil_blob profil_blob_3"></i>

      <div className="profil_head">
        <Avatar initials={initiales} image={utilisateur.photo} size={72} />
        <div className="profil_who">
          <h1 className="profil_name">{utilisateur.prenom} {utilisateur.nom}</h1>
          <span>{roles[utilisateur.role]} · membre depuis {membreDepuis}</span>
        </div>
        {!props.modification && <SecondaryButton text="Modifier le profil" onClick={props.onModifier} />}
      </div>
    </section>
  );
}

export default EnTete;
