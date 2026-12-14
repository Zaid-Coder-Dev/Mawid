import { Card } from "../../../components/cards";
import "./SessionCard.css";

function SessionCard(props) {
  return (
    <Card>
      <p className="session_date">{props.dateDebut}</p>
      <p className="session_titre">{props.titre}</p>
      <p className="session_lieu">{props.adresse}</p>
    </Card>
  );
}

export default SessionCard;