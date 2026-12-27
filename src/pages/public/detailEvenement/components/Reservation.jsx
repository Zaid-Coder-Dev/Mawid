import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { Card } from "../../../../components/cards";
import { Chip } from "../../../../components/tags";
import { PrimaryButton } from "../../../../components/buttons";
import RegistrationDrawer from "../../../participant/reservations/components/RegistrationDrawer";
import { StatusTag } from "../../../../components/tags";
import "./Reservation.css";

function Reservation(props) {
  const user = useSelector((state) => state.auth.utilisateur);
  const navigate = useNavigate();
  const inscriptions = useSelector((state) => state.inscriptions);
  const [ouvert, setOuvert] = useState(false);
  const inscription = inscriptions.find((i) => user && i.participantId === user.id && i.evenementId === props.event.id && i.statut !== "annule" && i.statut !== "refuse");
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
    action = <PrimaryButton text={places > 0 ? "S’inscrire" : "Rejoindre la liste d’attente"} onClick={() => setOuvert(true)} />
    if (inscription) {
      action = (
        <>
          <StatusTag status={inscription.statut} />
          <div className="reservation_account">
            <Link to={"/participant/reservations?onglet=" + (inscription.statut === "listeattente" || inscription.statut === "placeproposee" ? "attente" : props.event.statut === "termine" ? "termines" : "avenir")}>Voir mes réservations</Link>
          </div>
        </>
      );
    } else if (props.event.statut !== "publie" && props.event.statut !== "complet") {
      action = <p>Inscriptions closes</p>;
    };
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
      {ouvert && <RegistrationDrawer evenement={props.event} onClose={() => setOuvert(false)} />}
    </Card>
  );
}

export default Reservation;
