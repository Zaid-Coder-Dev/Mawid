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

const Wrap = props => (<div
  className="org_dialog_overlay"
  onClick={(e) => {
    if (e.target === e.currentTarget) props.onCancel();
  }}
>
  <div className="org_dialog" onClick={(e) => e.stopPropagation()}>
    <h2 className="org_dialog_title">{props.title}</h2>

    {props.user && (
      <div className="dialog_user">
        <span className="dialog_user_name">
          {props.user.nom || props.user.name}
        </span>
        <span className="dialog_user_email">{props.user.email}</span>
      </div>
    )}

    <div className="detail_popup_form">{props.children}</div>

    <div className="org_dialog_actions">
      <SecondaryButton text="Annuler" onClick={props.onCancel} />
      <PrimaryButton text="Enregistrer" onClick={props.onConfirm} />
    </div>
  </div>
</div>);

export default function EvenementPopups(props) {
  const handleSaveImage = () => {
    if (props.onSaveImage) return props.onSaveImage();
    return props.onSave();
  };

  return (
    <>
      {props.popupAnnuler && (
        <Popup
          title={`Annuler « ${props.evenement.titre} » ?`}
          body="Les participants et la liste d'attente seront prévenus par e-mail, et les paiements seront remboursés. Cette action est définitive."
          textArea
          textAreaLabel="Motif (envoyé aux participants) *"
          textAreaValue={props.motif}
          onTextAreaChange={(e) => props.setMotif(e.target.value)}
          confirmLabel="Annuler l'événement"
          tone="danger"
          onConfirm={props.onConfirmAnnulation}
          onCancel={props.onCloseAnnulation}
        />
      )}

      {props.popup === "image" && (
        <Wrap
          title="Changer l'image de l'événement"
          onCancel={props.onClose}
          onConfirm={handleSaveImage}
          user={props.user}
        >
          <div className="detail_image_popup">
            <label className="org_filedrop detail_image_drop">
              <input
                className="org_filedrop_input"
                type="file"
                accept="image/png,image/jpeg"
                onChange={props.choisirFichier}
              />
              {props.apercuImage ? (
                <img className="detail_image_preview" src={props.apercuImage} alt="Aperçu" />
              ) : (
                <span className="filedrop_text">
                  Glissez une image ou <b>parcourez</b>
                </span>
              )}
            </label>
          </div>
        </Wrap>
      )}

      {props.popup === "base" && (
        <Wrap
          title="Informations de base"
          onCancel={props.onClose}
          onConfirm={props.onSave}
          user={props.user}
        >
          <TextInput
            label="Titre"
            value={props.form.titre}
            onChange={(e) => props.setChamp("titre", e.target.value)}
          />
          <Select
            label="Catégorie"
            value={props.form.categorie}
            onChange={(e) => props.setChamp("categorie", e.target.value)}
            options={categories.map((c) => ({
              value: c.value,
              label: c.label || c.value,
            }))}
          />
          <Select
            label="Statut"
            value={props.form.statut}
            onChange={(e) => props.setChamp("statut", e.target.value)}
            options={[
              "brouillon",
              "publie",
              "complet",
              "termine",
            ].map((v) => ({
              value: v,
              label: v[0].toUpperCase() + v.slice(1),
            }))}
          />
          <TextArea
            label="Description"
            value={props.form.description}
            onChange={(e) => props.setChamp("description", e.target.value)}
          />
        </Wrap>
      )}

      {props.popup === "date" && (
        <Wrap
          title="Date et lieu"
          onCancel={props.onClose}
          onConfirm={props.onSave}
          user={props.user}
        >
          <div className="detail_row_2">
            <DateInput
              label="Début"
              value={props.form.dateDebut}
              onChange={(e) => props.setChamp("dateDebut", e.target.value)}
            />
            <DateInput
              label="Fin"
              value={props.form.dateFin}
              onChange={(e) => props.setChamp("dateFin", e.target.value)}
            />
          </div>
          <TextInput
            label="Lieu ou adresse"
            value={props.form.adresse}
            onChange={(e) => props.setChamp("adresse", e.target.value)}
          />
          <TextInput
            label="Ville"
            value={props.form.ville}
            onChange={(e) => props.setChamp("ville", e.target.value)}
          />
          <div className="detail_row_2">
            <TextInput
              label="Latitude"
              value={props.form.latitude}
              onChange={(e) => props.setChamp("latitude", e.target.value)}
            />
            <TextInput
              label="Longitude"
              value={props.form.longitude}
              onChange={(e) => props.setChamp("longitude", e.target.value)}
            />
          </div>
        </Wrap>
      )}

      {props.popup === "prix" && (
        <Wrap
          title="Prix et capacité"
          onCancel={props.onClose}
          onConfirm={props.onSave}
          user={props.user}
        >
          <div className="detail_row_2">
            <NumberInput
              label="Prix (MAD)"
              value={props.form.prix}
              onChange={(e) => props.setChamp("prix", e.target.value)}
            />
            <NumberInput
              label="Capacité"
              value={props.form.capaciteMax}
              onChange={(e) => props.setChamp("capaciteMax", e.target.value)}
            />
          </div>
          <Checkbox
            label="Validation manuelle des inscriptions"
            checked={props.form.validationManuelle}
            onChange={(e) =>
              props.setChamp("validationManuelle", e.target.checked)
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