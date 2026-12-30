import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { modifierUtilisateur } from '../../../store/slices/auth_slice';
import { categories } from '../../../data/lists';
import { TextInput, EmailInput, DateInput, TextArea } from '../../../components/inputs';
import { PrimaryButton, SecondaryButton } from '../../../components/buttons';
import Section from './Section';

function FormulaireProfil(props) {
  const u = props.utilisateur;
  const [bio, setBio] = useState(u.bio || '');
  const [choisies, setChoisies] = useState(u.categoriesPreferees || []);
  const [loisirs, setLoisirs] = useState((u.loisirs || []).join(', '));
  const [prenom, setPrenom] = useState(u.prenom);
  const [nom, setNom] = useState(u.nom);
  const [naissance, setNaissance] = useState(u.dateNaissance || '');
  const [ville, setVille] = useState(u.ville);
  const [email, setEmail] = useState(u.email);
  const [telephone, setTelephone] = useState(u.telephone);
  const [erreur, setErreur] = useState('');

  const utilisateurs = useSelector((state) => state.auth.utilisateurs);
  const dispatch = useDispatch();

  function basculer(valeur) {
    if (choisies.includes(valeur)) {
      setChoisies(choisies.filter((c) => c !== valeur));
    } else {
      setChoisies(choisies.concat(valeur));
    }
  }

  function enregistrer() {
    const emailPropre = email.trim().toLowerCase();

    if (prenom.trim() === '' || nom.trim() === '' || emailPropre === '') {
      setErreur('Le prénom, le nom et l’e-mail sont obligatoires.');
      return;
    }

    const autre = utilisateurs.find((x) => x.email === emailPropre && x.id !== u.id);
    if (autre) {
      setErreur('Cet e-mail est déjà utilisé.');
      return;
    }

    dispatch(
      modifierUtilisateur(Object.assign({}, u, {
        bio: bio.trim(),
        categoriesPreferees: choisies,
        loisirs: loisirs.split(',').map((l) => l.trim()).filter((l) => l !== ''),
        prenom: prenom.trim(),
        nom: nom.trim(),
        dateNaissance: naissance,
        ville: ville.trim(),
        email: emailPropre,
        telephone: telephone.trim()
      }))
    );
    props.onFermer();
  }

  return (
    <>
      <Section titre="À propos">
        <TextArea label="Bio" placeholder="Présentez-vous en quelques mots" value={bio} onChange={(e) => setBio(e.target.value)} />
      </Section>

      <Section titre="Intérêts">
        <div className="profil_form">
          <div className="profil_choix_groupe">
            <span className="profil_label">Catégories préférées</span>
            <div className="profil_tags">
              {categories.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  className={'profil_choix' + (choisies.includes(c.value) ? ' profil_choix_on' : '')}
                  onClick={() => basculer(c.value)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <TextInput label="Loisirs (séparés par des virgules)" placeholder="Photographie, Lecture, Football" value={loisirs} onChange={(e) => setLoisirs(e.target.value)} />
        </div>
      </Section>

      <Section titre="Personnel">
        <div className="profil_grid">
          <TextInput label="Prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
          <TextInput label="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
          <DateInput label="Date de naissance" value={naissance} onChange={(e) => setNaissance(e.target.value)} />
          <TextInput label="Ville" value={ville} onChange={(e) => setVille(e.target.value)} />
        </div>
      </Section>

      <Section titre="Contact">
        <div className="profil_grid">
          <EmailInput label="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextInput label="Téléphone" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
        </div>
      </Section>

      <div className="profil_actions_barre">
        {erreur && <p className="profil_erreur">{erreur}</p>}
        <div className="profil_actions">
          <SecondaryButton text="Annuler" onClick={props.onFermer} />
          <PrimaryButton text="Enregistrer" onClick={enregistrer} />
        </div>
      </div>
    </>
  );
}

export default FormulaireProfil;
