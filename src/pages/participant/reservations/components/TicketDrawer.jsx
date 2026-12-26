import { Drawer } from '../../../../components/popups';
import { StatusTag } from '../../../../components/tags';
import { PrimaryButton, DangerButton } from '../../../../components/buttons';
import './TicketDrawer.css';

export default function TicketDrawer(props) {
  return (
    <Drawer title="Billet électronique" onClose={props.onClose}>
      <div className="ticket">
        <div className="ticket_tete">
          <small>{props.evenement.categorie}</small>
          <h3>{props.evenement.titre}</h3>
          <p>{new Date(props.evenement.dateDebut).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })} · {props.evenement.adresse}</p>
        </div>
        <div className="ticket_corps">
          <span>Participant</span>
          <b>{props.nom}</b>
          <span>Réservation</span>
          <b>{props.inscription.numeroReservation}</b>
        </div>
      </div>
      <div className="ticket_ligne">
        <span>Inscription</span>
        <StatusTag status={props.inscription.statut} />
      </div>
      {props.paiement && (
        <div className="ticket_ligne">
          <span>Paiement</span>
          <StatusTag status={props.paiement.statut} />
        </div>
      )}
      <div className="ticket_ligne">
        <span>Montant</span>
        <b>{props.evenement.prix === 0 ? "Gratuit" : props.evenement.prix + " MAD"}</b>
      </div>
      <div className="ticket_actions">
        <PrimaryButton text="Imprimer le billet" onClick={() => window.print()} />
        <DangerButton text="Annuler mon inscription" onClick={props.onCancel} />
      </div>
    </Drawer>
  );
}
