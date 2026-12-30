import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { modifierUtilisateur } from '../../../store/slices/auth_slice';
import { TextInput, EmailInput } from '../../../components/inputs';
import { PrimaryButton, SecondaryButton } from '../../../components/buttons';

function FormulaireInfos(props) {
  const [prenom, setPrenom] = useState(props.utilisateur.prenom);
  const [nom, setNom] = useState(props.utilisateur.nom);
  const [email, setEmail] = useState(props.utilisateur.email);
  const [telephone, setTelephone] = useState(props.utilisateur.telephone);
  const [ville, setVille] = useState(props.utilisateur.ville);

  const [erreur, setErreur] = useState('');
  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const dispatch = useDispatch();

  function enregistrer() {
    const emailPropre = email.trim().toLowerCase();

    if (prenom.trim() === '' || nom.trim() === '' || emailPropre === '') {
      setErreur('Le prénom, le nom et l’e-mail sont obligatoires.');
      return;
    }

    const autre = utilisateurs.find(
      (u) => u.email === emailPropre && u.id !== props.utilisateur.id
    );
    if (autre) {
      setErreur('Cet e-mail est déjà utilisé.');
      return;
    }

    dispatch(
      modifierUtilisateur(Object.assign({}, props.utilisateur, {
        prenom: prenom.trim(),
        nom: nom.trim(),
        email: emailPropre,
        telephone: telephone.trim(),
        ville: ville.trim()
      }))
    );
    props.onFermer();
  }

  return (
    <div className="profil_form">
      <TextInput label="Prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
      <TextInput label="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
      <EmailInput label="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextInput label="Téléphone" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
      <TextInput label="Ville" value={ville} onChange={(e) => setVille(e.target.value)} />

      {erreur && <p className="profil_erreur">{erreur}</p>}

      <div className="profil_actions">
        <SecondaryButton text="Annuler" onClick={props.onFermer} />
        <PrimaryButton text="Enregistrer" onClick={enregistrer} />
      </div>
    </div>
  );
}

export default FormulaireInfos;
