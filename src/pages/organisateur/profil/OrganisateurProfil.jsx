import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Mail, Phone, MapPin, Briefcase } from "lucide-react";
import PageTitle from "../../../components/titles";
import { PrimaryButton, SecondaryButton } from "../../../components/buttons";
import { TextInput, TextArea } from "../../../components/inputs";
import { updateUser, selectCurrentUser } from "../../../store/slices/evenements_slice";
import "./OrganisateurProfil.css";

function OrganisateurProfil() {
  const dispatch = useDispatch();
  const utilisateur = useSelector(selectCurrentUser);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    email: "",
    telephone: "",
    ville: "",
    bio: "",
  });

  useEffect(() => {
    if (utilisateur) {
      setFormData({
        prenom: utilisateur.prenom || "",
        nom: utilisateur.nom || "",
        email: utilisateur.email || "",
        telephone: utilisateur.telephone || "",
        ville: utilisateur.ville || "",
        bio: utilisateur.bio || "",
      });
    }
  }, [utilisateur]);

  if (!utilisateur) {
    return (
      <PageTitle
        title="Profil"
        subtitle="Chargement du profil..."
        backTo={{ text: "Tableau de bord", to: "/organisateur/dashboard" }}
      />
    );
  }

  function handleChange(field, value) {
    setFormData({ ...formData, [field]: value });
  }

  function handleSave() {
    dispatch(updateUser({ userId: utilisateur.id, updates: formData }));
    setIsEditing(false);
  }

  const initiales =
    (utilisateur.prenom ? utilisateur.prenom[0] : "") +
    (utilisateur.nom ? utilisateur.nom[0] : "");

  return (
    <div className="profil_page">
      <div className="profil_header">
        <PageTitle
          title="Mon Profil"
          subtitle="Gérez vos informations personnelles."
        />
        {!isEditing && (
          <PrimaryButton
            text="Modifier le profil"
            onClick={() => setIsEditing(true)}
          />
        )}
      </div>

      <div className="profil_card">
        <div className="profil_banner">
          <div className="profil_avatar">{initiales}</div>
        </div>

        <div className="profil_body">
          {!isEditing ? (
            <div className="profil_view">
              <div>
                <h2 className="profil_nom">
                  {utilisateur.prenom} {utilisateur.nom}
                </h2>
                <div className="profil_role">
                  <Briefcase size={14} />
                  Organisateur d'événements
                </div>
              </div>

              <div className="profil_infos">
                <div className="profil_info">
                  <div className="profil_info_icon">
                    <Mail size={18} color="#4f46e5" />
                  </div>
                  <div>
                    <div className="profil_info_label">Email</div>
                    <div className="profil_info_value">{utilisateur.email}</div>
                  </div>
                </div>

                <div className="profil_info">
                  <div className="profil_info_icon">
                    <Phone size={18} color="#4f46e5" />
                  </div>
                  <div>
                    <div className="profil_info_label">Téléphone</div>
                    <div className="profil_info_value">
                      {utilisateur.telephone || "Non renseigné"}
                    </div>
                  </div>
                </div>

                <div className="profil_info">
                  <div className="profil_info_icon">
                    <MapPin size={18} color="#4f46e5" />
                  </div>
                  <div>
                    <div className="profil_info_label">Ville</div>
                    <div className="profil_info_value">
                      {utilisateur.ville || "Non renseignée"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="profil_bio">
                <div className="profil_bio_titre">À propos</div>
                <p className="profil_bio_texte">
                  {utilisateur.bio || "Aucune biographie ajoutée."}
                </p>
              </div>
            </div>
          ) : (
            <div className="profil_form">
              <div className="profil_row_2">
                <TextInput
                  label="Prénom"
                  value={formData.prenom}
                  onChange={(e) => handleChange("prenom", e.target.value)}
                />
                <TextInput
                  label="Nom"
                  value={formData.nom}
                  onChange={(e) => handleChange("nom", e.target.value)}
                />
              </div>

              <TextInput
                label="Email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />

              <div className="profil_row_2">
                <TextInput
                  label="Téléphone"
                  value={formData.telephone}
                  onChange={(e) => handleChange("telephone", e.target.value)}
                />
                <TextInput
                  label="Ville"
                  value={formData.ville}
                  onChange={(e) => handleChange("ville", e.target.value)}
                />
              </div>

              <TextArea
                label="Biographie"
                placeholder="Parlez-nous de vous..."
                value={formData.bio}
                onChange={(e) => handleChange("bio", e.target.value)}
              />

              <div className="profil_actions">
                <SecondaryButton
                  text="Annuler"
                  onClick={() => setIsEditing(false)}
                />
                <PrimaryButton
                  text="Enregistrer les modifications"
                  onClick={handleSave}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrganisateurProfil;