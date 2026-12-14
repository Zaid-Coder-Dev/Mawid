import { Card } from "../../../components/cards";
import { PrimaryButton, SecondaryButton } from "../../../components/buttons";
import { Chip } from "../../../components/tags";
import { categories } from "../../../data/lists";

function ModifierApercu(props) {
  const f = props.formData;
  const categorie = categories.find((c) => c.value === f.categorie);

  const dateFormatted = f.dateDebut
    ? new Date(f.dateDebut).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date non définie";

  return (
    <div className="modifier_side">
      <Card title="Aperçu rapide">
        <div
          className="modifier_apercu_cover"
          style={{
            background:
              "linear-gradient(135deg, " +
              (categorie ? categorie.couleur : "var(--indigo-light)") +
              " 0%, var(--white) 100%)",
          }}
        >
          <Chip text={f.categorie || "Catégorie"} />
          <div className="modifier_apercu_date">{dateFormatted}</div>
        </div>

        <h3 className="modifier_apercu_titre">{f.titre || "Titre de l'événement"}</h3>
        <p className="modifier_apercu_lieu">{f.lieu || "Lieu non défini"}</p>
        <p className="modifier_apercu_meta">{f.capaciteMax} places</p>
        <p className="modifier_apercu_prix">
          {Number(f.prix) === 0 ? "Gratuit" : f.prix + " MAD"}
        </p>

        <div className="modifier_apercu_actions">
          <PrimaryButton text="Enregistrer" onClick={props.onSave} />
          <SecondaryButton text="Annuler" onClick={props.onCancel} />
        </div>
      </Card>
    </div>
  );
}

export default ModifierApercu;