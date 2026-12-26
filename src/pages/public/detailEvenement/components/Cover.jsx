import { Chip, StatusTag, DateBadge } from "../../../../components/tags";
import { categories } from "../../../../data/lists";
import "./Cover.css";

function Cover(props) {
  const categorie = categories.find((item) => item.value === props.event.categorie);
  const debut = new Date(props.event.dateDebut);

  return (
    <div
      className="cover"
      style={{ "--glass": categorie.couleur, backgroundImage: "url(" + process.env.PUBLIC_URL + props.event.image + ")" }}
    >
      <div className="cover_tags">
        <Chip text={props.event.categorie} tone="category" />
        <StatusTag status={props.event.statut} />
      </div>
      <DateBadge day={debut.getDate()} month={debut.toLocaleDateString("fr-FR", { month: "short" })} />
    </div>
  );
}

export default Cover;
