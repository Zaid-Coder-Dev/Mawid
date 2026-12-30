import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { modifierUtilisateur } from '../../../store/slices/auth_slice';
import { Card } from '../../../components/cards';
import { TextInput, EmailInput, DateInput } from '../../../components/inputs';
import { PrimaryButton, SecondaryButton } from '../../../components/buttons';
import Ligne from './Ligne';

function CarteInfos() {
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const dispatch = useDispatch();
  const [modification, setModification] = useState(false);
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [naissance, setNaissance] = useState('');
  const [ville, setVille] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [erreur, setErreur] = useState('');

  function ouvrir() {
    setPrenom(utilisateur.prenom || '');
    setNom(utilisateur.nom || '');
    setNaissance(utilisateur.dateNaissance || '');
    setVille(utilisateur.ville || '');
    setEmail(utilisateur.email || '');
    setTelephone(utilisateur.telephone || '');
    setErreur('');
    setModification(true);
  }

  function enregistrer() {
    const emailPropre = email.trim().toLowerCase();

    if (prenom.trim() === '' || nom.trim() === '' || emailPropre === '') {
      setErreur('Le prénom, le nom et l’e-mail sont obligatoires.');
      return;
    }

    const autre = utilisateurs.find((x) => x.email === emailPropre && x.id !== utilisateur.id);
    if (autre) {
      setErreur('Cet e-mail est déjà utilisé.');
      return;
    }

    dispatch(
      modifierUtilisateur(Object.assign({}, utilisateur, {
        prenom: prenom.trim(),
        nom: nom.trim(),
        dateNaissance: naissance,
        ville: ville.trim(),
        email: emailPropre,
        telephone: telephone.trim()
      }))
    );
    setModification(false);
  }

  return (
    <Card title="Informations personnelles">
      {modification ? (
        <div className="profil_form">
          <div className="profil_grid">
            <TextInput label="Prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
            <TextInput label="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
            <DateInput label="Date de naissance" value={naissance} onChange={(e) => setNaissance(e.target.value)} />
            <TextInput label="Ville" value={ville} onChange={(e) => setVille(e.target.value)} />
            <EmailInput label="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
            <TextInput label="Téléphone" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
          </div>
          {erreur ? <p className="profil_erreur">{erreur}</p> : null}
          <div className="profil_actions">
            <SecondaryButton text="Annuler" onClick={() => setModification(false)} />
            <PrimaryButton text="Enregistrer" onClick={enregistrer} />
          </div>
        </div>
      ) : (
        <div>
          <Ligne label="Prénom">{utilisateur.prenom}</Ligne>
          <Ligne label="Nom">{utilisateur.nom}</Ligne>
          <Ligne label="Date de naissance">{utilisateur.dateNaissance ? utilisateur.dateNaissance.split('-').reverse().join('/') : 'Non renseigné'}</Ligne>
          <Ligne label="Ville">{utilisateur.ville ? utilisateur.ville : 'Non renseigné'}</Ligne>
          <Ligne label="E-mail">{utilisateur.email}</Ligne>
          <Ligne label="Téléphone">{utilisateur.telephone ? utilisateur.telephone : 'Non renseigné'}</Ligne>
          <SecondaryButton text="Modifier" onClick={ouvrir} />
        </div>
      )}
    </Card>
  );
}

export default CarteInfos;
