import { categories } from '../../../../data/lists';
import './drawers.css';

export default function ResumeEvenement(props) {
  const categorie = categories.find((c) => c.value === props.evenement.categorie);

  return (
    <div className="resume_evenement">
      <img src={process.env.PUBLIC_URL + categorie.image} alt="" />
      <div>
        <small>{props.evenement.categorie}</small>
        <b>{props.evenement.titre}</b>
        <span>{new Date(props.evenement.dateDebut).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })} · {props.evenement.ville}</span>
        {props.detail && <span>{props.detail}</span>}
      </div>
    </div>
  );
}
