import { Card } from "../../../components/cards";
import { Chip } from "../../../components/tags";
import { categories } from "../../../data/lists";

function PreviewCard(props) {
  const f = props.formData;
  const categorie = categories.find((c) => c.value === f.categorie);

  const dateFormatted = f.dateDebut
    ? new Date(f.dateDebut).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date à choisir";

  const sessions = f.sessions || [];
  const hasImage = Boolean(f.imageUrl);

  return (
    <Card title="APERÇU EN DIRECT">
      <div
        className={
          "creer_apercu_cover" + (hasImage ? " creer_apercu_cover_image" : "")
        }
        style={
          hasImage
            ? {
                // ✅ L'image remplace le dégradé
                backgroundImage: `url(${f.imageUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }
            : {
                // ✅ Sinon : dégradé coloré par catégorie (comportement actuel)
                background:
                  "linear-gradient(135deg, " +
                  (categorie ? categorie.couleur : "var(--indigo-light)") +
                  " 0%, var(--white) 100%)",
              }
        }
      >
        <Chip text={f.categorie || "Catégorie"} />
        <div className="creer_apercu_date">{dateFormatted}</div>
      </div>

      <h3 className="creer_apercu_titre">
        {f.titre || "Titre de l'événement"}
      </h3>
      <p className="creer_apercu_lieu">{f.lieu || "Lieu à renseigner"}</p>

      {f.titre && (
        <p className="creer_apercu_prix">
          {f.estGratuit
            ? "Gratuit"
            : f.prix
            ? f.prix + " MAD"
            : "Prix à définir"}
        </p>
      )}

      {sessions.length > 0 && (
        <p className="creer_apercu_sessions">
          {sessions.length} session{sessions.length > 1 ? "s" : ""} au
          programme
        </p>
      )}

      <p className="creer_apercu_note">
        Les champs marqués * sont obligatoires.
        <br />
        Votre brouillon est enregistré automatiquement.
      </p>
    </Card>
  );
}

export default PreviewCard;