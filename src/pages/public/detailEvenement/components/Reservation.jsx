import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { Card } from "../../../../components/cards";
import { Chip } from "../../../../components/tags";
import { PrimaryButton } from "../../../../components/buttons";
import "./Reservation.css";

function Reservation(props) {
  const user = useSelector((state) => state.auth.utilisateur);
  const navigate = useNavigate();
  const places = props.event.capaciteMax - props.event.inscrits;
  const estProprietaire =
    user && user.role === "organisateur" && user.id === props.event.organisateurId;

  let action = null;
  if (props.event.statut !== "annule" && !user) {
    action = (
      <>
        <PrimaryButton text="Se connecter pour s’inscrire" onClick={() => navigate("/connexion")} />
        <div className="reservation_account">
          Pas de compte ? <Link to="/creer-un-compte">Créer un compte</Link>
        </div>
      </>
    );
  } else if (props.event.statut !== "annule" && user && user.role === "participant") {
    action = <PrimaryButton text={places > 0 ? "S’inscrire" : "Rejoindre la liste d’attente"} />;
  }

  return (
    <Card>
      {estProprietaire && (
        <div className="reservation_owner">
          <Chip text="Votre événement" tone="indigo" />
        </div>
      )}
      <div className="reservation_price">{props.event.prix === 0 ? "Gratuit" : props.event.prix + " MAD"}</div>
      {action}
    </Card>
  );
}

export default Reservation;
