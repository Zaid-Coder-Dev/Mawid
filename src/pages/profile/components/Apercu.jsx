import { Chip } from '../../../components/tags';
import Section from './Section';
import Ligne from './Ligne';

function Vide() {
  return <span className="profil_vide">Non renseigné</span>;
}

function Apercu(props) {
  const utilisateur = props.utilisateur;
  const loisirs = utilisateur.loisirs || [];
  const categories = utilisateur.categoriesPreferees || [];
  const naissance = utilisateur.dateNaissance
    ? utilisateur.dateNaissance.split('-').reverse().join('/')
    : '';

  return (
    <>
      <Section titre="À propos">
        <Ligne label="Bio">{utilisateur.bio ? utilisateur.bio : <Vide />}</Ligne>
      </Section>

      <Section titre="Intérêts">
        <Ligne label="Catégories préférées">
          {categories.length > 0 ? (
            <div className="profil_tags">
              {categories.map((c) => <Chip key={c} text={c} tone="indigo" />)}
            </div>
          ) : <Vide />}
        </Ligne>
        <Ligne label="Loisirs">
          {loisirs.length > 0 ? (
            <div className="profil_tags">
              {loisirs.map((l) => <Chip key={l} text={l} />)}
            </div>
          ) : <Vide />}
        </Ligne>
      </Section>

      <Section titre="Personnel">
        <Ligne label="Prénom">{utilisateur.prenom}</Ligne>
        <Ligne label="Nom">{utilisateur.nom}</Ligne>
        <Ligne label="Date de naissance">{naissance ? naissance : <Vide />}</Ligne>
        <Ligne label="Ville">{utilisateur.ville ? utilisateur.ville : <Vide />}</Ligne>
      </Section>

      <Section titre="Contact">
        <Ligne label="Email">{utilisateur.email}</Ligne>
        <Ligne label="Téléphone">{utilisateur.telephone ? utilisateur.telephone : <Vide />}</Ligne>
      </Section>
    </>
  );
}

export default Apercu;
