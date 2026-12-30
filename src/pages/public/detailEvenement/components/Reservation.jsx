import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import TicketDrawer from "../../../participant/reservations/components/TicketDrawer";
import { Popup } from "../../../../components/popups";
import { annulerInscription } from "../../../../store/slices/inscriptions_slice";
import { rembourserPaiement } from "../../../../store/slices/paiements_slice";
import { changerInscrits } from "../../../../store/slices/evenements_slice";
import { useNavigate, Link } from "react-router-dom";
import RegistrationDrawer from "../../../participant/reservations/components/RegistrationDrawer";
import { RegistrationBar } from "../../../../components/inscription";
import "./Reservation.css";

function Reservation(props) {
  const user = useSelector((state) => state.auth.utilisateur);
  const navigate = useNavigate();
  const inscriptions = useSelector((state) => state.inscriptions);
  const [ouvert, setOuvert] = useState(false);
  const [billet, setBillet] = useState(false);
  const [aAnnuler, setAAnnuler] = useState(false);
  const paiements = useSelector((state) => state.paiements);
  const dispatch = useDispatch();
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
    } else if (etat === "inscrit" && inscription.statut === "confirmee") {
      setBillet(true);
    } else if (etat === "inscrit") {
      const attente = inscription.statut === "listeattente" || inscription.statut === "placeproposee" || inscription.statut === "enattente";
      navigate("/participant/reservations?onglet=" + (statut === "termine" ? "termines" : attente ? "attente" : "avenir"));
    } else {
      setOuvert(true);
    }
  }

  function annuler() {
    dispatch(annulerInscription(inscription.id));
    dispatch(changerInscrits({ id: props.event.id, nombre: -1 }));
    if (new Date(props.event.dateDebut) > new Date()) {
      dispatch(rembourserPaiement(inscription.id));
    }
    setAAnnuler(false);
  }

  return (
    <div className="reservation">
      <RegistrationBar
        state={etat}
        statut={inscription ? inscription.statut : ""}
        date={new Date(props.event.dateDebut).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
        lieu={props.event.adresse}
        prises={props.event.inscrits}
        capacite={props.event.capaciteMax}
        prix={props.event.prix}
        proprietaire={estProprietaire}
        onClick={cliquer}
      />
      {etat === "visiteur" && (
        <div className="reservation_account">
          Pas de compte ? <Link to="/creer-un-compte">Créer un compte</Link>
        </div>
      )}
      {ouvert && <RegistrationDrawer evenement={props.event} onClose={() => setOuvert(false)} />}
      {billet && inscription && (
        <TicketDrawer
          evenement={props.event}
          inscription={inscription}
          paiement={paiements.find((p) => p.inscriptionId === inscription.id)}
          nom={user.prenom + " " + user.nom}
          onClose={() => setBillet(false)}
          onCancel={statut === "publie" || statut === "complet" ? () => { setBillet(false); setAAnnuler(true); } : null}
        />
      )}
      {aAnnuler && inscription && (
        <Popup
          title="Annuler votre inscription ?"
          body="Votre réservation sera annulée."
          confirmLabel="Annuler l’inscription"
          tone="danger"
          onCancel={() => setAAnnuler(false)}
          onConfirm={annuler}
        />
      )}
    </div>
  );
}

export default Reservation;
