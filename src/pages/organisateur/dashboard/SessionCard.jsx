import { useNavigate } from "react-router-dom";
import { Card } from "../../../components/cards";
import "./SessionCard.css";

function SessionCard(props) {
  const navigate = useNavigate();

  function ouvrirDetail() {
    // Adapte la route selon ton routing réel
    navigate("/organisateur/evenements/" + props.id);
  }

  return (
    <div
      className="session_card_wrapper"
      onClick={ouvrirDetail}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          ouvrirDetail();
        }
      }}
    >
      <Card>
        <p className="session_date">{props.dateDebut}</p>
        <p className="session_titre">{props.titre}</p>
        <p className="session_lieu">{props.adresse}</p>
      </Card>
    </div>
  );
}

export default SessionCard;