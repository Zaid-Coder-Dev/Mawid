import './drawers.css';
import { categories } from '../../../../data/lists';

export default function EventResume(props) {
  const categorie = categories.find((c) => c.value === props.evenement.categorie);

  return (
    <div className="event_resume">
      <img src={process.env.PUBLIC_URL + categorie.image} alt="" />
      <div>
        <h3>{props.evenement.titre}</h3>
        <p>{props.date} · {props.evenement.ville}</p>
        {props.detail && <p>{props.detail}</p>}
      </div>
    </div>
  );
}
