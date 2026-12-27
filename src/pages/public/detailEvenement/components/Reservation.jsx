import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { Chip } from "../../../../components/tags";
import RegistrationDrawer from "../../../participant/reservations/components/RegistrationDrawer";
import { RegistrationBar } from "../../../../components/inscription";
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

  const statut = props.event.statut;
  let etat = "";
  if (statut === "annule") {
    etat = "annule";
  } else if (!user) {
    etat = "visiteur";
  } else if (user.role === "participant") {
    if (inscription) {
      etat = "inscrit";
    } else if (statut === "encours") {
      etat = "encours";
    } else if (statut !== "publie" && statut !== "complet") {
      etat = "ferme";
    } else {
      etat = places > 0 ? "defaut" : "complet";
    }
  }

  function cliquer() {
    if (etat === "visiteur") {
      navigate("/connexion");
    } else if (etat === "inscrit") {
      const attente = inscription.statut === "listeattente" || inscription.statut === "placeproposee" || inscription.statut === "enattente";
      navigate("/participant/reservations?onglet=" + (statut === "termine" ? "termines" : attente ? "attente" : "avenir"));
    } else {
      setOuvert(true);
    }
  }

  return (
    <>
      {estProprietaire && (
        <div className="reservation_owner">
          <Chip text="Votre événement" tone="indigo" />
        </div>
      )}
      <RegistrationBar
        state={etat}
        statut={inscription ? inscription.statut : ""}
        date={new Date(props.event.dateDebut).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
        lieu={props.event.adresse}
        prises={props.event.inscrits}
        capacite={props.event.capaciteMax}
        prix={props.event.prix}
        onClick={cliquer}
      />
      {etat === "visiteur" && (
        <div className="reservation_account">
          Pas de compte ? <Link to="/creer-un-compte">Créer un compte</Link>
        </div>
      )}
      {ouvert && <RegistrationDrawer evenement={props.event} onClose={() => setOuvert(false)} />}
    </>
  );
}

export default Reservation;
