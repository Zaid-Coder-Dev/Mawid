import { PrimaryButton, SecondaryButton } from './buttons';
import { StatusTag, Chip } from './tags';
import { ProgressBar } from './Diagram';
import './inscription.css';

export function RegistrationBar(props) {
  return (
    <div className="registration_bar">
      {props.proprietaire && <Chip text="Votre événement" tone="indigo" />}
      <div><span>Date</span><b>{props.date}</b></div>
      <div><span>Lieu</span><b>{props.lieu}</b></div>
      <div className="registration_places">
        <span>Places</span>
        <ProgressBar value={(props.prises / props.capacite) * 100} />
        <span>{props.prises} / {props.capacite} places prises</span>
      </div>
      <b className="registration_prix">{props.prix === 0 ? "Gratuit" : props.prix + " MAD"}</b>
      {props.state === "defaut" && <PrimaryButton text="S’inscrire" onClick={props.onClick} />}
      {props.state === "inscrit" && <><StatusTag status={props.statut} /><SecondaryButton text={props.statut === "confirmee" ? "Voir mon billet" : "Voir mes réservations"} onClick={props.onClick} /></>}
      {props.state === "complet" && <><StatusTag status="complet" /><PrimaryButton text="Rejoindre la liste d’attente" onClick={props.onClick} /></>}
      {props.state === "encours" && <><StatusTag status="encours" /><span>Inscriptions closes</span></>}
      {props.state === "ferme" && <span>Inscriptions closes</span>}
      {props.state === "annule" && <><StatusTag status="annule" /><span>Événement annulé</span></>}
      {props.state === "visiteur" && <SecondaryButton text="Se connecter pour s’inscrire" onClick={props.onClick} />}
    </div>
  );
}

export function TicketCard(props) {
  return (
    <div className="ticket">
      <div className="ticket_tete">
        <small>{props.ticket.categorie}</small>
        <h3>{props.ticket.titre}</h3>
        <p>{props.ticket.date} · {props.ticket.lieu}</p>
      </div>
      <div className="ticket_corps">
        <StatusTag status={props.state} />
        <span>Participant</span>
        <b>{props.ticket.participant}</b>
        <span>Réservation</span>
        <b>{props.ticket.numero}</b>
      </div>
    </div>
  );
}
