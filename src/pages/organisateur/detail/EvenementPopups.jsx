import { SecondaryButton, PrimaryButton } from "../../../components/buttons";
import {
  TextInput,
  TextArea,
  NumberInput,
  DateInput,
  Select,
  Checkbox,
} from "../../../components/inputs";
import { Popup } from "../../../components/popups";
import { categories } from "../../../data/lists";

const Wrap = ({ title, onCancel, onConfirm, children, user }) => (
  <div
    className="dialog_overlay"
    onClick={(e) => {
      if (e.target === e.currentTarget) onCancel();
    }}
  >
    <div className="dialog" onClick={(e) => e.stopPropagation()}>
      <h2 className="dialog_title">{title}</h2>

      {user && (
        <div className="dialog_user">
          <span className="dialog_user_name">
            {user.nom || user.name}
          </span>
          <span className="dialog_user_email">{user.email}</span>
        </div>
      )}

      <div className="detail_popup_form">{children}</div>

      <div className="dialog_actions">
        <SecondaryButton text="Annuler" onClick={onCancel} />
        <PrimaryButton text="Enregistrer" onClick={onConfirm} />
      </div>
    </div>
  </div>
);

export default function EvenementPopups(props) {
  const {
    evenement,
    popup,
    form,
    setChamp,
    apercuImage,
    choisirFichier,
    onClose,
    onSave,
    onSaveImage,
    popupAnnuler,
    motif,
    setMotif,
    onConfirmAnnulation,
    onCloseAnnulation,
    user,
  } = props;

  const handleSaveImage = () => {
    if (onSaveImage) return onSaveImage();
    return onSave();
  };

  return (
    <>
      {popupAnnuler && (
        <Popup
          title={`Annuler « ${evenement.titre} » ?`}
          body="Les participants et la liste d'attente seront prévenus par e-mail, et les paiements seront remboursés. Cette action est définitive."
          textArea
          textAreaLabel="Motif (envoyé aux participants) *"
          textAreaValue={motif}
          onTextAreaChange={(e) => setMotif(e.target.value)}
          confirmLabel="Annuler l'événement"
          tone="danger"
          onConfirm={onConfirmAnnulation}
          onCancel={onCloseAnnulation}
        />
      )}

      {popup === "image" && (
        <Wrap
          title="Changer l'image de l'événement"
          onCancel={onClose}
          onConfirm={handleSaveImage}
          user={user}
        >
          <div className="detail_image_popup">
            <div className="detail_image_preview_wrap">
              {apercuImage ? (
                <img
                  className="detail_image_preview"
                  src={apercuImage}
                  alt="Aperçu"
                />
              ) : (
                <div className="detail_image_preview detail_image_placeholder">
                  Aucune image sélectionnée
                </div>
              )}
            </div>

            <label className="filedrop">
              <input
                className="filedrop_input"
                type="file"
                accept="image/png,image/jpeg"
                onChange={choisirFichier}
              />
              <span className="filedrop_text">
                Glissez une image ou <b>parcourez</b>
              </span>
            </label>
          </div>
        </Wrap>
      )}

      {popup === "base" && (
        <Wrap
          title="Informations de base"
          onCancel={onClose}
          onConfirm={onSave}
          user={user}
        >
          <TextInput
            label="Titre"
            value={form.titre}
            onChange={(e) => setChamp("titre", e.target.value)}
          />
          <Select
            label="Catégorie"
            value={form.categorie}
            onChange={(e) => setChamp("categorie", e.target.value)}
            options={categories.map((c) => ({
              value: c.value,
              label: c.label || c.value,
            }))}
          />
          <Select
            label="Statut"
            value={form.statut}
            onChange={(e) => setChamp("statut", e.target.value)}
            options={[
              "brouillon",
              "publie",
              "complet",
              "termine",
              "annule",
            ].map((v) => ({
              value: v,
              label: v[0].toUpperCase() + v.slice(1),
            }))}
          />
          <TextArea
            label="Description"
            value={form.description}
            onChange={(e) => setChamp("description", e.target.value)}
          />
        </Wrap>
      )}

      {popup === "date" && (
        <Wrap
          title="Date et lieu"
          onCancel={onClose}
          onConfirm={onSave}
          user={user}
        >
          <div className="detail_row_2">
            <DateInput
              label="Début"
              value={form.dateDebut}
              onChange={(e) => setChamp("dateDebut", e.target.value)}
            />
            <DateInput
              label="Fin"
              value={form.dateFin}
              onChange={(e) => setChamp("dateFin", e.target.value)}
            />
          </div>
          <TextInput
            label="Lieu ou adresse"
            value={form.adresse}
            onChange={(e) => setChamp("adresse", e.target.value)}
          />
          <TextInput
            label="Ville"
            value={form.ville}
            onChange={(e) => setChamp("ville", e.target.value)}
          />
          <div className="detail_row_2">
            <TextInput
              label="Latitude"
              value={form.latitude}
              onChange={(e) => setChamp("latitude", e.target.value)}
            />
            <TextInput
              label="Longitude"
              value={form.longitude}
              onChange={(e) => setChamp("longitude", e.target.value)}
            />
          </div>
        </Wrap>
      )}

      {popup === "prix" && (
        <Wrap
          title="Prix et capacité"
          onCancel={onClose}
          onConfirm={onSave}
          user={user}
        >
          <div className="detail_row_2">
            <NumberInput
              label="Prix (MAD)"
              value={form.prix}
              onChange={(e) => setChamp("prix", e.target.value)}
            />
            <NumberInput
              label="Capacité"
              value={form.capaciteMax}
              onChange={(e) => setChamp("capaciteMax", e.target.value)}
            />
          </div>
          <Checkbox
            label="Validation manuelle des inscriptions"
            checked={form.validationManuelle}
            onChange={(e) =>
              setChamp("validationManuelle", e.target.checked)
            }
          />
          <p className="detail_field_hint">
            Vous acceptez ou refusez chaque demande avant qu'elle soit
            confirmée.
          </p>
        </Wrap>
      )}
    </>
  );
}