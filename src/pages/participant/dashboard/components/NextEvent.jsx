import { Link } from 'react-router-dom';
import { StatusTag } from '../../../../components/tags';
import './NextEvent.css';

export default function NextEvent(props) {
  const date = new Date(props.evenement.dateDebut);

  return (
    <div className="next_event">
      <div className="next_event_date">
        <small>PROCHAIN ÉVÉNEMENT</small>
        <div>
          <b>{date.getDate()}</b>
          <span>{date.toLocaleDateString("fr-FR", { month: "short" })}</span>
        </div>
      </div>
      <div className="next_event_infos">
        <StatusTag status={props.inscription.statut} />
        <h3>{props.evenement.titre}</h3>
        <p>{date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })} · {props.evenement.adresse}</p>
        <p>Réservation {props.inscription.numeroReservation} · {props.detail}</p>
      </div>
      <div className="next_event_billet">
        <small>PARTICIPANT</small>
        <b>{props.nom}</b>
        <Link to="/participant/reservations">Voir le billet →</Link>
      </div>
    </div>
  );
}
