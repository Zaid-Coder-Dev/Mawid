import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { modifierUtilisateur } from '../../../store/slices/auth_slice';
import { categories } from '../../../data/lists';
import { Card } from '../../../components/cards';
import { Avatar, Chip } from '../../../components/tags';
import { TextInput, TextArea } from '../../../components/inputs';
import { PrimaryButton, SecondaryButton } from '../../../components/buttons';
import './CarteProfil.css';

const roles = {
  participant: 'Participant',
  organisateur: 'Organisateur',
  administrateur: 'Administrateur',
};

const avatars = [
  'images/avatars/forme_1.svg',
  'images/avatars/forme_2.svg',
  'images/avatars/forme_3.svg',
  'images/avatars/forme_4.svg',
  'images/avatars/forme_5.svg',
  'images/avatars/forme_6.svg',
  'images/avatars/forme_7.svg',
  'images/avatars/forme_8.svg',
];

function CarteProfil() {
  const utilisateur = useSelector((state) => state.auth.utilisateur);
  const dispatch = useDispatch();
  const [modification, setModification] = useState(false);
  const [bio, setBio] = useState('');
  const [loisirs, setLoisirs] = useState('');
  const [choisies, setChoisies] = useState([]);

  const [photo, setPhoto] = useState('');

  const mesLoisirs = utilisateur.loisirs || [];
  const mesCategories = utilisateur.categoriesPreferees || [];

  function ouvrir() {
    setPhoto(utilisateur.photo);
    setBio(utilisateur.bio || '');
    setLoisirs(mesLoisirs.join(', '));
    setChoisies(mesCategories);
    setModification(true);
  }

  function basculer(valeur) {
    if (choisies.includes(valeur)) {
      setChoisies(choisies.filter((c) => c !== valeur));
    } else {
      setChoisies(choisies.concat(valeur));
    }
  }

  function enregistrer() {
    dispatch(
      modifierUtilisateur(Object.assign({}, utilisateur, {
        photo: photo,
        bio: bio.trim(),
        loisirs: loisirs.split(',').map((l) => l.trim()).filter((l) => l !== ''),
        categoriesPreferees: choisies
      }))
    );
    setModification(false);
  }

  return (
    <Card title="Mon profil">
      <div className="carte_profil_tete">
        <Avatar initials={utilisateur.prenom[0] + utilisateur.nom[0]} image={utilisateur.photo} size={72} />
        <div className="carte_profil_qui">
          <strong>{utilisateur.prenom} {utilisateur.nom}</strong>
          <span>{roles[utilisateur.role]}</span>
        </div>
        {modification ? null : <SecondaryButton text="Modifier" onClick={ouvrir} />}
      </div>

      {modification ? (
        <div className="carte_profil_form">
          <div className="carte_profil_photos">
            {avatars.map((a) => (
              <button
                key={a}
                type="button"
                className={a === photo ? 'carte_profil_photo carte_profil_photo_on' : 'carte_profil_photo'}
                onClick={() => setPhoto(a)}
              >
                <img src={a} alt="" />
              </button>
            ))}
          </div>
          <TextArea label="Bio" value={bio} onChange={(e) => setBio(e.target.value)} />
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
          <TextInput label="Loisirs (séparés par des virgules)" value={loisirs} onChange={(e) => setLoisirs(e.target.value)} />
          <div className="profil_actions">
            <SecondaryButton text="Annuler" onClick={() => setModification(false)} />
            <PrimaryButton text="Enregistrer" onClick={enregistrer} />
          </div>
        </div>
      ) : (
        <div>
          <p className="carte_profil_bio">{utilisateur.bio ? utilisateur.bio : 'Aucune bio pour le moment.'}</p>
          <div className="profil_tags">
            {mesCategories.map((c) => <Chip key={c} text={c} tone="indigo" />)}
            {mesLoisirs.map((l) => <Chip key={l} text={l} />)}
          </div>
        </div>
      )}
    </Card>
  );
}

export default CarteProfil;
