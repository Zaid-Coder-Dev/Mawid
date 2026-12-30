import { useNavigate } from "react-router-dom";
import { Card } from "../../../components/cards";
import { DateBadge } from "../../../components/tags";
import "./CarteSession.css";

function CarteSession(props) {
  const navigate = useNavigate();

  return (
    <div className="session_card_wrapper" onClick={() => navigate("/organisateur/evenements/" + props.id)}>
      <Card>
        <div className="session_ligne">
          <DateBadge day={props.day} month={props.month} />
          <div className="session_infos">
            <p className="session_titre">{props.titre}</p>
            <p className="session_lieu">{props.heure}</p>
            <p className="session_lieu">{props.salle}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default CarteSession;
