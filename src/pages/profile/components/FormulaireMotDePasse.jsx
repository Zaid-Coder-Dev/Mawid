import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { modifierUtilisateur } from '../../../store/slices/auth_slice';
import { PasswordInput } from '../../../components/inputs';
import { PrimaryButton, SecondaryButton } from '../../../components/buttons';

function FormulaireMotDePasse(props) {
  const [ancien, setAncien] = useState('');
  const [nouveau, setNouveau] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();

  function enregistrer() {
    if (ancien !== props.utilisateur.motDePasse) {
      setErreur('Le mot de passe actuel est incorrect.');
      return;
    }
    if (nouveau.length < 8) {
      setErreur('Le nouveau mot de passe doit avoir au moins 8 caractères.');
      return;
    }
    if (nouveau !== confirmation) {
      setErreur('Les mots de passe ne sont pas identiques.');
      return;
    }

    dispatch(modifierUtilisateur(Object.assign({}, props.utilisateur, {
      motDePasse: nouveau
    })));
    props.onReussi();
  }

  return (
    <div className="profil_form">
      <PasswordInput label="Mot de passe actuel" value={ancien} onChange={(e) => setAncien(e.target.value)} />
      <PasswordInput label="Nouveau mot de passe" value={nouveau} onChange={(e) => setNouveau(e.target.value)} />
      <PasswordInput label="Confirmer le nouveau" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} />

      {erreur && <p className="profil_erreur">{erreur}</p>}

      <div className="profil_actions">
        <SecondaryButton text="Annuler" onClick={props.onAnnuler} />
        <PrimaryButton text="Enregistrer" onClick={enregistrer} />
      </div>
    </div>
  );
}

export default FormulaireMotDePasse;
